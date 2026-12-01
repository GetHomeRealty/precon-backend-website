// Forwards each website enquiry to the brokerage CRM (gethomehub.ca → Leads → Brokerage Leads,
// tagged "GHR India"). Off unless CRM_LEADS_SECRET is set. Runs after the visitor has had their
// reply, so a slow or down CRM never blocks or loses an enquiry: the lead is always saved here
// first, and the outcome is recorded on it (crm_lead_id / crm_sent_at, or crm_error).
//
// Auth: X-Signature: sha256=<HMAC-SHA256 of the raw body, keyed with the shared secret>.
// Retries are safe: every delivery carries the same submission_id ("ghrin-<lead id>").
import { createHmac } from 'node:crypto';
import { one, q } from './db';

const URL_ = process.env.CRM_LEADS_URL || 'https://gethomehub.ca/api/inbound/leads';
const SITE = (process.env.SITE_URL || 'https://gethomerealty.in').replace(/\/+$/, '');

export const crmEnabled = () => !!process.env.CRM_LEADS_SECRET;

async function payload(id: number) {
  const l = await one(
    `select l.*, p.title as property_title, pr.name as project_name
       from leads l left join properties p on p.id = l.property_id left join projects pr on pr.id = l.project_id
      where l.id = $1`, [id]);
  if (!l) return null;
  const details: Record<string, string> = l.details || {};
  const visitKey = Object.keys(details).find((k) => /visit|preferred.*date/i.test(k));
  const extra = Object.entries(details).filter(([k]) => k !== visitKey).map(([k, v]) => `${k}: ${v}`);
  const viewed = (l.viewed_projects || []) as { name: string; views: number }[];
  const message = [
    l.message,
    extra.length ? extra.join('\n') : '',
    viewed.length ? `Projects viewed on the site: ${viewed.map((v) => `${v.name} (${v.views}x)`).join(', ')}` : '',
  ].filter(Boolean).join('\n\n');
  const body: Record<string, unknown> = {
    submission_id: `ghrin-${l.id}`,
    name: l.name,
    email: l.email || undefined,
    phone: l.phone || undefined,
    project: l.project_name || l.property_title || undefined,
    message: message || undefined,
    preferred_visit_date: visitKey ? details[visitKey] : undefined,
    form: l.inquiry_type || l.source || 'Website enquiry',
    page: l.source ? `${SITE} — ${l.source}` : SITE,
  };
  return JSON.stringify(body);
}

/** Send one saved lead to the CRM, retrying network errors and 5xx. Never throws. */
export async function forwardLeadToCrm(id: number) {
  const secret = process.env.CRM_LEADS_SECRET;
  if (!secret) return;
  let err = '';
  try {
    const raw = await payload(id);
    if (!raw) return;
    const sig = 'sha256=' + createHmac('sha256', secret).update(raw).digest('hex');
    for (const wait of [0, 3000, 15000]) {
      if (wait) await new Promise((r) => setTimeout(r, wait));
      try {
        const res = await fetch(URL_, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Signature': sig, 'Idempotency-Key': `ghrin-${id}` },
          body: raw,
          signal: AbortSignal.timeout(15000),
        });
        const d = await res.json().catch(() => ({} as Record<string, unknown>));
        if (res.ok && d.ok) {
          await q('update leads set crm_lead_id = $2, crm_sent_at = now(), crm_error = null where id = $1', [id, Number(d.lead_id) || null]);
          return;
        }
        err = `HTTP ${res.status}${d.error ? `: ${String(d.error).slice(0, 200)}` : ''}`;
        if (res.status < 500 && res.status !== 429) break; // 400/401: retrying won't help
      } catch (e) {
        err = (e as Error).message || 'network error';
      }
    }
  } catch (e) {
    err = (e as Error).message || 'error';
  }
  console.error(`CRM forward failed for lead ${id}: ${err}`);
  await q('update leads set crm_error = $2 where id = $1', [id, err.slice(0, 300)]).catch(() => {});
}

// Smaller copies of the site's own project photos, used by assets/js/maps.js and main.js:
//   <name>.th.webp  400px wide  thumbnails in the project popup (every photo)
//   <name>.sm.webp  900px wide  directory cards, map popups, hero tour and popup on phones
//                               (each project's first gallery photo in data.js)
// Only missing copies are made, so a normal deploy takes a moment; a new project's photos
// get their copies on the next deploy. Usage: node scripts/image-variants.mjs [assetsDir]
//   default assetsDir = public/assets (run after sync-site.mjs)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import sharp from 'sharp';

const assets = path.resolve(process.argv[2] || path.join(process.cwd(), 'public', 'assets'));
const projects = path.join(assets, 'img', 'projects');
if (!fs.existsSync(projects)) { console.log('image-variants: no project photos found'); process.exit(0); }

const isVariant = (f) => /\.(sm|th)\.webp$/i.test(f);
const photos = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.webp$/i.test(f) && !isVariant(f)) photos.push(p);
  }
})(projects);

// each project's first gallery photo (data.js GHR_IMAGES)
const firsts = new Set();
try {
  const box = { window: {} }; box.window.window = box.window;
  vm.runInNewContext(fs.readFileSync(path.join(assets, 'js', 'data.js'), 'utf8'), box, { timeout: 5000 });
  const gal = (box.window.GHR || box.window).GHR_IMAGES || {};
  for (const list of Object.values(gal)) {
    const u = (list || [])[0];
    if (u && /^assets\/img\/projects\/.+\.webp$/.test(u)) firsts.add(path.join(assets, '..', u));
  }
} catch (e) { console.warn('image-variants: could not read data.js —', e.message); }

let made = 0, failed = 0;
async function make(src, suffix, width, quality) {
  const out = src.replace(/\.webp$/i, `.${suffix}.webp`);
  if (fs.existsSync(out)) return;
  try {
    const buf = await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5, smartSubsample: true }).toBuffer();
    fs.writeFileSync(out, buf); made++;
  } catch (e) { failed++; console.warn(`image-variants: ${path.relative(assets, src)} — ${e.message}`); }
}
for (const p of photos) {
  await make(p, 'th', 400, 68);
  if (firsts.has(p)) await make(p, 'sm', 900, 74);
}
console.log(`image-variants: ${photos.length} photos, ${made} new copies${failed ? `, ${failed} failed` : ''}`);

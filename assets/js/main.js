/* =========================================================
   Get Home Realty — main.js
   ========================================================= */
(function(){
  'use strict';
  const ICON = window.GHR.ICON, SOCIAL = window.GHR.SOCIAL;

  /* ---- editable contact config (single source of truth) ---- */
  const CONFIG = {
    phone:'+91 99632 06933',
    phoneHref:'tel:+919963206933',
    phone2:'+91 90328 27722',          // second office number, shown with the address
    email:'india@gethomerealty.ca',
    whatsapp:'https://wa.me/919963206933',
    addr:'4th Floor, Plot no 49, Doyens Lakeside Township, Lingampalli, Serilingampally, K.V.Rangareddy- 500019, Telangana, India',
    hours:'Open 24/7',
    // Where enquiry forms are saved (the admin app). Normally the site is served BY the
    // admin app, so the same-origin '/api/public/leads' is used. If these pages are ever
    // hosted elsewhere, put the admin app's address here, e.g. 'https://gethomerealty.ca'
    // (and add this site's address to PUBLIC_FORM_ORIGINS in the admin app).
    leadsApi:'',
    // social profiles — add a URL here and the icon appears in the footer
    social:{
      yt:'https://www.youtube.com/@gethomerealty-india',
      ig:'https://www.instagram.com/get_home_realty_india/',
      fb:'https://www.facebook.com/profile.php?id=61596350708605',
      in:'',
      x:'',
    },
  };
  const NAV = [
    {label:'Home', href:'index.html'},
    {label:'About Us', href:'about.html'},
    {label:'Services', href:'services.html', sub:[
      {label:'Hyderabad', href:'hyderabad.html'},
      {label:'Visakhapatnam', href:'visakhapatnam.html'},
    ]},
    {label:'Buyers', href:'buyers.html'},
    {label:'Sellers', href:'sellers.html'},
    {label:'Investors', href:'investors.html'},
    {label:'Join Our Brokerage', href:'join.html'},
    {label:'Contact', href:'contact.html'},
  ];

  /* ---- admin-managed overrides (assets/js/cms.js); absent → built-in values above ---- */
  const CMS = window.GHR.cmsConfig;
  if(CMS){
    Object.keys(CMS).forEach(k=>{ if(k!=='nav'&&k!=='social') CONFIG[k]=CMS[k]; });
    if(CMS.social) CONFIG.social=CMS.social;
    if(CMS.nav&&CMS.nav.length){
      const builtIn=NAV.splice(0,NAV.length);
      CMS.nav.forEach(n=>{ const o=builtIn.find(x=>x.href===n.href); NAV.push(o&&o.sub?{label:n.label,href:n.href,sub:o.sub}:n); });
    }
  }
  window.GHR_CONFIG = CONFIG;

  const BRAND = `
    <a class="brand" href="index.html" aria-label="Get Home Realty — A Tradition of Trust">
      <img class="brand-logo brand-logo--header" src="assets/img/ghr-logo-header.webp" alt="Get Home Realty — A Tradition of Trust" width="1000" height="307">
      <img class="brand-logo brand-logo--footer" src="assets/img/ghr-logo-footer.webp" alt="Get Home Realty — A Tradition of Trust" width="800" height="259" loading="lazy" decoding="async">
    </a>`;

  /* Footer social icons: one <a> per configured profile, in this order. */
  const SOCIAL_ORDER=[['fb','Facebook'],['ig','Instagram'],['in','LinkedIn'],['yt','YouTube'],['x','X']];
  function socialLinks(){
    const urls=CONFIG.social||{};
    return SOCIAL_ORDER.filter(s=>urls[s[0]]).map(s=>
      `<a href="${urls[s[0]]}" target="_blank" rel="noopener" aria-label="${s[1]}">${SOCIAL[s[0]]}</a>`).join('');
  }

  /* ---------------- HEADER ---------------- */
  function buildHeader(active){
    const navItems = NAV.map(n=>{
      const isActive = n.href===active || (n.sub && n.sub.some(s=>s.href===active));
      if(n.sub){
        const subs = n.sub.map(s=>`<li><a href="${s.href}"><span class="pin"></span>${s.label}</a></li>`).join('');
        return `<li class="has-sub"><a href="${n.href}" class="${isActive?'active':''}">${n.label}
          <svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></a>
          <ul class="submenu">${subs}</ul></li>`;
      }
      return `<li><a href="${n.href}" class="${isActive?'active':''}">${n.label}</a></li>`;
    }).join('');

    return `
    <div class="topbar"><div class="wrap">
      <div class="topbar-tag">${CONFIG.tag||'Canadian Brokerage · Hyderabad · Visakhapatnam'}</div>
      <div class="topbar-right">
        <a href="${CONFIG.tbPhoneHref||CONFIG.phoneHref}" aria-label="Call us">${ICON.phone}<span class="tb-text">${CONFIG.tbPhone||CONFIG.phone}</span></a>
        ${CONFIG.phone2?`<a class="tb-phone2" href="tel:${CONFIG.phone2.replace(/\s/g,'')}" aria-label="Call us (second number)">${ICON.phone}<span class="tb-text">${CONFIG.phone2}</span></a>`:''}
        <a href="${CONFIG.tbWhatsapp||CONFIG.whatsapp}" target="_blank" rel="noopener" aria-label="Message us on WhatsApp">${ICON.whatsapp}<span class="tb-text">WhatsApp</span></a>
        <a href="mailto:${CONFIG.tbEmail||CONFIG.email}" aria-label="Email us">${ICON.mail}<span class="tb-text">${CONFIG.tbEmail||CONFIG.email}</span></a>
      </div>
    </div></div>
    <header class="site-header" id="siteHeader"><div class="wrap"><nav class="nav" aria-label="Primary">
      ${BRAND}
      <div class="nav-main">
        <div class="nav-util">
          <div class="nav-social" aria-label="Social media">${socialLinks()}</div>
          <a class="nav-util-link" href="${CONFIG.tbPhoneHref||CONFIG.phoneHref}">${ICON.phone}<span>${CONFIG.tbPhone||CONFIG.phone}</span></a>
          ${CONFIG.phone2?`<a class="nav-util-link nav-util-phone2" href="tel:${CONFIG.phone2.replace(/\s/g,'')}"><span>${CONFIG.phone2}</span></a>`:''}
          <a class="nav-util-link" href="mailto:${CONFIG.tbEmail||CONFIG.email}">${ICON.mail}<span>${CONFIG.tbEmail||CONFIG.email}</span></a>
          ${savedBtn('nav-saved--desk')}
          <a class="btn btn--sm nav-util-btn" href="contact.html">Get Started</a>
        </div>
        <ul class="nav-list">${navItems}</ul>
      </div>
      <div class="nav-cta">
        <a class="btn btn--sm" href="contact.html">Get Started</a>
        ${savedBtn('nav-saved--mob')}
        <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav"><span></span></button>
      </div>
    </nav></div></header>
    <div class="scrim" id="scrim"></div>
    <aside class="mobile-nav" id="mobileNav" aria-label="Mobile menu" aria-hidden="true">
      <div class="m-head">${BRAND}<button class="close-x" id="closeNav" aria-label="Close menu">
        <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <nav class="m-links" aria-label="Mobile primary">${buildMobileLinks(active)}</nav>
      <a class="btn btn--block m-cta" href="contact.html">Get Started ${ICON.arrow}</a>
    </aside>`;
  }

  function buildMobileLinks(active){
    // The primary links; a sub-menu (Services → Hyderabad, Visakhapatnam) is listed right under its
    // parent, indented — phones have no hover, so a hidden dropdown would leave those pages unreachable.
    return NAV.map(n=>`<a href="${n.href}" class="m-link${n.href===active?' active':''}">${n.label}</a>`+
      (n.sub||[]).map(s=>`<a href="${s.href}" class="m-link m-sub${s.href===active?' active':''}">${s.label}</a>`).join('')).join('');
  }

  /* ---------------- FOOTER ---------------- */
  function buildFooter(){
    const quick = ['index.html|Home','about.html|About Us','services.html|Services','buyers.html|Buyers',
      'sellers.html|Sellers','investors.html|Investors','join.html|Join Our Brokerage',
      'contact.html|Contact']
      .map(x=>{const[h,l]=x.split('|');return `<li><a href="${h}">${l}</a></li>`}).join('');
    return `
    <footer class="site-footer"><div class="wrap">
      <div class="footer-top">
        <div class="footer-about">
          ${BRAND}
          <p>A Canadian real estate brokerage from Mississauga, Ontario, helping buyers, sellers, investors, landlords and tenants in Hyderabad and Visakhapatnam.</p>
          <div class="footer-social" aria-label="Social media">
            ${socialLinks()}
          </div>
        </div>
        <div class="footer-col"><h4>Quick Links</h4><ul>${quick}</ul></div>
        <div class="footer-col"><h4>Service Areas</h4><ul>
          <li><a href="hyderabad.html">Hyderabad</a></li>
          <li><a href="visakhapatnam.html">Visakhapatnam</a></li>
          <li><a href="investors.html">Investors</a></li>
          <li><a href="join.html">Careers / Agents</a></li>
        </ul></div>
        <div class="footer-col"><h4>Get in Touch</h4><ul class="footer-contact">
          <li>${ICON.pin}<span>${CONFIG.addr}</span></li>
          <li>${ICON.phone}<a href="${CONFIG.phoneHref}">${CONFIG.phone}</a></li>
          ${CONFIG.phone2?`<li>${ICON.phone}<a href="tel:${CONFIG.phone2.replace(/\s/g,'')}">${CONFIG.phone2}</a></li>`:''}
          <li>${ICON.mail}<a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
          <li>${ICON.clock}<span>${CONFIG.hours}</span></li>
        </ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Get Home Realty. All rights reserved.</span>
        <div class="legal">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms &amp; Conditions</a>
          <a href="#disclaimer">Disclaimer</a>
          <a href="/admin/login?reauth=1" rel="nofollow">Manage Website</a>
        </div>
      </div>
    </div>
    <div class="disclaimer" id="disclaimer">Information displayed on this website is for general information purposes only and should be verified independently. Property availability, pricing, and details are subject to change without notice.</div>
    </footer>
    <div class="wa-widget" id="waWidget">
      <div class="wa-card" id="waCard" role="dialog" aria-label="Chat with Get Home Realty on WhatsApp">
        <div class="wa-head">
          <span class="wa-logo"><svg viewBox="0 0 24 24" fill="none" stroke="#1F5E46" stroke-width="2"><path d="M3 11l9-7 9 7M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/></svg></span>
          <div class="wa-id"><b>Get Home Realty</b><span>Typically replies within minutes</span></div>
          <button class="wa-x" id="waClose" type="button" aria-label="Close chat">&times;</button>
        </div>
        <div class="wa-body">
          <div class="wa-bubble">
            <b>Get Home Realty</b>
            <p>Hi, there! 👋</p>
            <p>How can I help you?</p>
            <span class="wa-time">Online now</span>
          </div>
        </div>
        <div class="wa-foot">
          <a class="wa-start" href="${CONFIG.whatsapp}?text=${encodeURIComponent("Hi Get Home Realty, I'm interested in your properties.")}" target="_blank" rel="noopener">${ICON.whatsapp}<span>Start Chat</span></a>
        </div>
      </div>
      <button class="wa-launch" id="waLaunch" type="button" aria-label="Open WhatsApp chat">${ICON.whatsapp}</button>
    </div>`;
  }

  /* ---------------- behaviours ---------------- */
  function wireNav(){
    const header=document.getElementById('siteHeader');
    const onScroll=()=>header&&header.classList.toggle('is-stuck',window.scrollY>8);
    onScroll();window.addEventListener('scroll',onScroll,{passive:true});

    const burger=document.getElementById('burger'),drawer=document.getElementById('mobileNav'),
      scrim=document.getElementById('scrim'),closeBtn=document.getElementById('closeNav');
    // Relocate overlay to <body> so position:fixed is always viewport-relative (never trapped in a stacking context)
    if(drawer&&drawer.parentElement!==document.body) document.body.appendChild(drawer);
    if(scrim&&scrim.parentElement!==document.body) document.body.appendChild(scrim);
    let _sy=0;
    const open=()=>{
      _sy=window.scrollY||document.documentElement.scrollTop||0;
      drawer.classList.add('open');scrim.classList.add('open');
      burger.setAttribute('aria-expanded','true');drawer.setAttribute('aria-hidden','false');
      document.body.classList.add('nav-open');document.body.style.top='-'+_sy+'px'; // freeze page (iOS-safe)
    };
    const close=()=>{
      drawer.classList.remove('open');scrim.classList.remove('open');
      burger.setAttribute('aria-expanded','false');drawer.setAttribute('aria-hidden','true');
      document.body.classList.remove('nav-open');document.body.style.top='';
      window.scrollTo(0,_sy);
    };
    burger&&burger.addEventListener('click',()=>drawer.classList.contains('open')?close():open());
    closeBtn&&closeBtn.addEventListener('click',close);scrim&&scrim.addEventListener('click',close);
    drawer&&drawer.querySelectorAll('a.m-link, a.m-cta').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
    document.querySelectorAll('[data-msub]').forEach(btn=>{
      btn.addEventListener('click',()=>{btn.nextElementSibling.classList.toggle('open');
        btn.querySelector('.caret').style.transform=btn.nextElementSibling.classList.contains('open')?'rotate(180deg)':''});
    });
  }

  function wireReveal(){
    const els=document.querySelectorAll('.anim-up');
    if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('in'));return}
    const io=new IntersectionObserver((entries)=>{entries.forEach((e,i)=>{
      if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),i*60);io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(e=>io.observe(e));
  }

  /* ---------------- form validation + lead submission ---------------- */
  const FORM_SOURCE={'index.html':'Homepage — Quick Inquiry','contact.html':'Contact page','buyers.html':'Buyers page',
    'sellers.html':'Sellers page','investors.html':'Investors page','join.html':'Join Our Brokerage page',
    'property-detail.html':'Property detail page'};
  const FORM_TYPE={'buyers.html':'Buying','sellers.html':'Selling','investors.html':'Investment',
    'join.html':'Join Brokerage','property-detail.html':'Property enquiry'};
  const labelOf=f=>{const l=f.closest('.field')&&f.closest('.field').querySelector('label');
    return l?l.textContent.replace(/\*/g,'').trim():(f.name||f.type||'Field')};

  /* Collect a form into a lead: name/phone/email/message by field type, the
     "I am interested in" choice as the inquiry type, everything else as details. */
  function leadFrom(form,page){
    const lead={name:'',phone:'',email:'',message:'',inquiry_type:FORM_TYPE[page]||'',
      source:FORM_SOURCE[page]||page,details:{},website:''};
    form.querySelectorAll('input,select,textarea').forEach(f=>{
      if(f.name==='website'){lead.website=f.value;return}
      const label=labelOf(f);
      if(f.type==='file'){if(f.files&&f.files[0])lead.details[label]=f.files[0].name+' (file not uploaded — request by email)';return}
      const v=(f.value||'').trim();if(!v)return;
      if(f.type==='email'&&!lead.email)lead.email=v;
      else if(f.type==='tel'&&!lead.phone)lead.phone=v;
      else if(f.tagName==='TEXTAREA'&&!lead.message)lead.message=v;
      else if(f.type==='text'&&!lead.name&&/name/i.test(label))lead.name=v;
      else if(f.tagName==='SELECT'&&/interested/i.test(label))lead.inquiry_type=v;
      else lead.details[label.slice(0,80)]=v.slice(0,500);
    });
    const pid=new URLSearchParams(location.search).get('id');
    if(page==='property-detail.html'&&pid)lead.reference={type:'property',id:pid};
    // forms on /properties/… and /projects/… pages say what they're about
    const ds=form.dataset;
    if(ds.refType&&ds.refId)lead.reference={type:ds.refType,id:ds.refId};
    if(ds.source)lead.source=ds.source+(document.querySelector('h1')?': '+document.querySelector('h1').textContent.trim().slice(0,80):'');
    if(ds.inquiry&&!lead.inquiry_type)lead.inquiry_type=ds.inquiry;
    // the projects this visitor opened before enquiring
    const viewed=window.GHR.viewedForLead?window.GHR.viewedForLead():[]; if(viewed.length) lead.viewed=viewed;
    return lead;
  }

  /* Save an enquiry in the admin app. Tries this site's own /api first; if this page is
     served by something that has no API (a static host, VS Code Live Server, file://),
     falls back to the admin app's address so the enquiry is still saved. */
  function leadEndpoints(){
    const list=[];
    if(/^https?:$/.test(location.protocol)) list.push('/api/public/leads');
    if(CONFIG.leadsApi) list.push(CONFIG.leadsApi.replace(/\/+$/,'')+'/api/public/leads');
    // local preview on another port → the admin app's dev server
    if(/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)&&location.port!=='3000') list.push('http://localhost:3000/api/public/leads');
    return list.filter((u,i,a)=>a.indexOf(u)===i);
  }
  function sendLead(lead){
    const urls=leadEndpoints();
    const attempt=i=>{
      if(i>=urls.length) return Promise.reject(new Error(''));
      return fetch(urls[i],{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(lead)})
        .then(r=>{
          // no API here (404/405/HTML page) → try the next address
          const isJson=(r.headers.get('content-type')||'').indexOf('application/json')>-1;
          if(!isJson&&[404,405,501].indexOf(r.status)>-1) return attempt(i+1);
          return r.json().catch(()=>({})).then(d=>{ if(!r.ok) throw Object.assign(new Error(d.error||''),{final:true}); return d; });
        },err=>attempt(i+1));   // network error / blocked → next address
    };
    return attempt(0);
  }

  function wireForms(){
    const page=document.body.getAttribute('data-page')||'index.html';
    document.querySelectorAll('form.gh-form').forEach(form=>{
      form.setAttribute('novalidate','');
      // spam trap: invisible to people, filled in by bots
      const trap=document.createElement('input');
      trap.type='text';trap.name='website';trap.tabIndex=-1;trap.autocomplete='off';trap.setAttribute('aria-hidden','true');
      trap.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
      form.appendChild(trap);
      form.addEventListener('submit',e=>{
        e.preventDefault();let ok=true;
        form.querySelectorAll('[required]').forEach(f=>{
          const field=f.closest('.field');let valid=!!f.value.trim();
          if(f.type==='email'&&valid)valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value);
          if(f.type==='tel'&&valid)valid=f.value.replace(/\D/g,'').length>=7;
          if(f.tagName==='SELECT'&&!f.value)valid=false;
          f.classList.toggle('invalid',!valid);
          field&&field.classList.toggle('show-err',!valid);
          if(!valid&&ok){ok=false;f.focus()}
        });
        if(!ok)return;
        const btn=form.querySelector('[type=submit]'),btnText=btn&&btn.textContent;
        let err=form.querySelector('.form-error');
        if(!err){err=document.createElement('div');err.className='form-error';err.setAttribute('role','alert');
          err.style.cssText='display:none;margin:0 0 1rem;padding:.8rem 1rem;border-radius:10px;background:#fdecee;color:#8f0c1b;font-weight:500';
          form.insertBefore(err,form.firstChild)}
        err.style.display='none';
        if(btn){btn.disabled=true;btn.textContent='Sending…'}
        sendLead(leadFrom(form,page))
          .then(()=>{
            const note=form.querySelector('.form-success');
            if(note){note.classList.add('show');note.scrollIntoView({behavior:'smooth',block:'center'})}
            form.reset();
            form.querySelectorAll('.invalid').forEach(f=>f.classList.remove('invalid'));
          })
          .catch(e=>{
            err.textContent=(e&&e.message?e.message+' ':'We couldn’t send your message just now. ')+
              'You can also call '+(CONFIG.phone||'us')+' or message us on WhatsApp.';
            err.style.display='block';err.scrollIntoView({behavior:'smooth',block:'center'});
          })
          .finally(()=>{if(btn){btn.disabled=false;btn.textContent=btnText}});
      });
      form.querySelectorAll('input,select,textarea').forEach(f=>{
        f.addEventListener('input',()=>{f.classList.remove('invalid');const fl=f.closest('.field');fl&&fl.classList.remove('show-err')});
      });
    });
  }

  /* ---------------- property rendering ---------------- */
  function rupeeMeta(p){
    const bits=[];
    if(p.beds)bits.push(`<span class="sp">${ICON.bed}${p.beds} Bed</span>`);
    if(p.baths)bits.push(`<span class="sp">${ICON.bath}${p.baths} Bath</span>`);
    if(p.parking)bits.push(`<span class="sp">${ICON.car}${p.parking} Park</span>`);
    bits.push(`<span class="sp">${ICON.area}${p.size}</span>`);
    return bits.join('');
  }
  function propCard(p){
    const status = p.status==='sold'
      ? '<span class="prop-status sold">Sold</span>'
      : '<span class="prop-status">Available</span>';
    return `<article class="prop anim-up" data-deal="${p.deal}" data-city="${p.city}" data-type="${p.type}" data-status="${p.status}" data-price="${p.price}" data-beds="${p.beds}" data-baths="${p.baths}" data-parking="${p.parking}">
      <div class="prop-media">
        <div class="prop-media-bg" style="background-image:url('${imgFor(p)}')"></div>
        <span class="prop-badge">${p.deal}</span>${status}
      </div>
      <div class="prop-body">
        <div class="prop-addr">${ICON.pin}<span>${p.area}, ${p.city}</span></div>
        <div class="prop-type">${p.type}</div>
        <div class="prop-specs">${rupeeMeta(p)}</div>
        <p class="prop-desc">${p.desc}</p>
        <div class="prop-actions">
          <a class="btn btn--sm" href="property-detail.html?id=${p.id}">View Details</a>
          <a class="btn btn--ghost btn--sm" href="contact.html">Contact</a>
        </div>
      </div>
    </article>`;
  }
  // deterministic placeholder image per property (Unsplash source by keyword)
  function imgFor(p){
    if(p.image)return p.image; // uploaded in the admin
    const seeds={Apartment:'1545324418-cc1a3fa10c00',Villa:'1613490493576-7fde63acd811',
      Plot:'1500382017468-9049fed747ef',Commercial:'1486406146926-c627a92ad1ab'};
    const id=seeds[p.type]||'1564013799919-ab600027ffc6';
    return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;
  }
  window.GHR.imgFor=imgFor;window.GHR.propCard=propCard;

  function renderProperties(){
    const grid=document.getElementById('propGrid');if(!grid)return;
    grid.innerHTML=window.GHR.GHR_PROPERTIES.map(propCard).join('');
    wireFilters();wireReveal();
  }
  function wireFilters(){
    const grid=document.getElementById('propGrid');if(!grid)return;
    const get=id=>document.getElementById(id);
    const apply=()=>{
      const f={deal:get('f-deal'),city:get('f-city'),type:get('f-type'),status:get('f-status'),
        price:get('f-price'),beds:get('f-beds'),baths:get('f-baths'),parking:get('f-parking')};
      let shown=0;
      grid.querySelectorAll('.prop').forEach(c=>{
        let vis=true;
        if(f.deal&&f.deal.value&&c.dataset.deal!==f.deal.value)vis=false;
        if(f.city&&f.city.value&&c.dataset.city!==f.city.value)vis=false;
        if(f.type&&f.type.value&&c.dataset.type!==f.type.value)vis=false;
        if(f.status&&f.status.value&&c.dataset.status!==f.status.value)vis=false;
        if(f.beds&&f.beds.value&&+c.dataset.beds<+f.beds.value)vis=false;
        if(f.baths&&f.baths.value&&+c.dataset.baths<+f.baths.value)vis=false;
        if(f.parking&&f.parking.value&&+c.dataset.parking<+f.parking.value)vis=false;
        if(f.price&&f.price.value){const[mn,mx]=f.price.value.split('-').map(Number);
          const pr=+c.dataset.price;if(pr<mn||(mx&&pr>mx))vis=false}
        c.style.display=vis?'':'none';if(vis)shown++;
      });
      const empty=document.getElementById('propEmpty');if(empty)empty.style.display=shown?'none':'block';
      const count=document.getElementById('propCount');if(count)count.textContent=shown;
    };
    document.querySelectorAll('[data-filter]').forEach(s=>s.addEventListener('change',apply));
    const reset=document.getElementById('filterReset');
    reset&&reset.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(s=>s.value='');apply()});
    apply();
  }

  /* ---------------- project-view history ----------------
     Each project a visitor opens is tallied in THEIR browser (localStorage) and sent along
     only if they submit an enquiry, so the lead shows what they looked at. Each opening
     also adds one to that project's anonymous total (/api/public/view). */
  const VKEY='ghr_viewed';
  function viewedHistory(){ try{ return JSON.parse(localStorage.getItem(VKEY)||'{}')||{}; }catch(e){ return {}; } }
  const _counted=new Set();   // once per project per page load (re-renders don't count)
  function trackProjectView(id){
    if(!id||!/^[a-z0-9-]{2,100}$/.test(id)||_counted.has(id)) return;
    _counted.add(id);
    try{
      const h=viewedHistory(); const e=h[id]||{n:0}; e.n=(e.n||0)+1; e.last=Date.now(); h[id]=e;
      const keys=Object.keys(h); if(keys.length>50) keys.sort((a,b)=>(h[a].last||0)-(h[b].last||0)).slice(0,keys.length-50).forEach(k=>delete h[k]);
      localStorage.setItem(VKEY,JSON.stringify(h));
    }catch(e){}
    if(!/^https?:$/.test(location.protocol)) return;
    try{
      const body=JSON.stringify({id});
      if(navigator.sendBeacon) navigator.sendBeacon('/api/public/view',new Blob([body],{type:'application/json'}));
      else fetch('/api/public/view',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true}).catch(()=>{});
    }catch(e){}
  }
  window.GHR.trackProjectView=trackProjectView;
  window.GHR.viewedForLead=function(){
    const h=viewedHistory();
    // (timestamps exceed 32 bits — use Math.floor, never |0)
    return Object.keys(h).filter(id=>/^[a-z0-9-]{2,100}$/.test(id))
      .map(id=>({id,n:Math.max(1,Math.min(10000,Math.floor(Number(h[id].n)||1))),last:Number(h[id].last)>0?Math.floor(h[id].last):undefined}))
      .sort((a,b)=>b.n-a.n||(b.last||0)-(a.last||0)).slice(0,50);
  };

  /* ---------------- saved communities ----------------
     Visitors tap a heart on a project (directory card, featured card, project popup); the ids
     are kept in THEIR browser only (localStorage) — no account. The header heart opens the list. */
  const SKEY='ghr_saved', SID=/^[a-z0-9-]{2,100}$/;
  const HEART='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.1 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>';
  function savedIds(){ try{ const a=JSON.parse(localStorage.getItem(SKEY)||'[]'); return Array.isArray(a)?a.filter(x=>typeof x==='string'&&SID.test(x)):[]; }catch(e){ return []; } }
  function setSaved(a){ try{ localStorage.setItem(SKEY,JSON.stringify(a.slice(0,100))); }catch(e){} syncSaved(); }
  function isSaved(id){ return savedIds().indexOf(id)>-1; }
  function toggleSaved(id){
    if(!SID.test(id||'')) return;
    const a=savedIds(), i=a.indexOf(id);
    if(i>-1) a.splice(i,1); else a.unshift(id);
    setSaved(a);
  }
  function savedProject(id){ return (window.GHR.GHR_DEVELOPERS||[]).find(d=>d.id===id); }
  const cityPage=d=>/visakhapatnam|vizag/i.test(d.city||'')?'visakhapatnam.html':'hyderabad.html';
  function savedThumb(d){
    const imgs=((window.GHR.GHR_IMAGES||{})[d.id])||(((window.GHR.GHR_DETAILS||{})[d.id]||{}).images)||[];
    const u=imgs.find(x=>typeof x==='string'&&x)||'';
    if(!u) return null;
    const m=u.match(/^\/?(assets\/img\/projects\/[^?#]+?)(?:\.sm|\.th)?\.webp$/);
    return { src:m?'/'+m[1]+'.th.webp':u, full:u };
  }
  // a heart toggle for any project; drop it into a card or popup
  window.GHR.heartBtn=function(id,cls){
    const on=isSaved(id);
    return `<button type="button" class="gh-heart${cls?' '+cls:''}${on?' is-on':''}" data-save="${id}" aria-pressed="${on}" aria-label="${on?'Remove from':'Add to'} saved communities">${HEART}</button>`;
  };
  window.GHR.saved={ ids:savedIds, has:isSaved, toggle:toggleSaved };
  function savedListHtml(){
    const list=savedIds().map(savedProject).filter(Boolean);
    if(!list.length) return `<div class="sv-empty">${HEART}<p><b>No saved communities yet</b>Tap the heart on any Hyderabad or Visakhapatnam project to keep it here.</p>
      <a class="btn btn--sm" href="hyderabad.html#projects">Browse Hyderabad</a> <a class="btn btn--sm btn--ghost" href="visakhapatnam.html#projects">Browse Vizag</a></div>`;
    return `<ul class="sv-list">${list.map(d=>{ const t=savedThumb(d);
      return `<li class="sv-item"><a class="sv-link" href="${cityPage(d)}?project=${d.id}">
        <span class="sv-img${t?'':' sv-img--noimg'}">${t?`<img src="${t.src}" data-full="${t.full}" alt="" decoding="async" onerror="if(this.dataset.full&&this.src.indexOf(this.dataset.full)<0){this.src=this.dataset.full}else{this.remove()}">`:''}</span>
        <span class="sv-txt"><b>${d.name}</b><small>${[d.area,d.city].filter(Boolean).join(', ')}</small>${d.rate&&d.rate!=='—'?`<em>${d.rate}</em>`:''}</span></a>
        <button type="button" class="sv-remove" data-save="${d.id}" aria-label="Remove ${d.name} from saved">&times;</button></li>`; }).join('')}</ul>
      <a class="btn btn--block sv-cta" href="contact.html">Enquire about these ${ICON.arrow}</a>`;
  }
  function syncSaved(){
    const ids=savedIds(), n=ids.filter(savedProject).length;
    document.querySelectorAll('[data-saved-count]').forEach(b=>{ b.textContent=n; b.hidden=!n; });
    document.querySelectorAll('[data-saved-open]').forEach(b=>b.setAttribute('aria-label',`Saved communities (${n})`));
    document.querySelectorAll('[data-save].gh-heart').forEach(b=>{ const on=ids.indexOf(b.dataset.save)>-1;
      b.classList.toggle('is-on',on); b.setAttribute('aria-pressed',on); b.setAttribute('aria-label',`${on?'Remove from':'Add to'} saved communities`); });
    const body=document.getElementById('savedBody'); if(body&&document.getElementById('savedPanel').classList.contains('open')) body.innerHTML=savedListHtml();
  }
  function wireSaved(){
    const panel=document.createElement('aside');
    panel.className='sv-panel'; panel.id='savedPanel'; panel.setAttribute('aria-label','Saved communities'); panel.setAttribute('aria-hidden','true');
    panel.innerHTML=`<div class="sv-head"><h3>Saved communities</h3><button type="button" class="close-x" data-saved-close aria-label="Close saved communities">
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <p class="sv-note">Saved on this device only.</p><div class="sv-body" id="savedBody"></div>`;
    const scrim=document.createElement('div'); scrim.className='sv-scrim'; scrim.setAttribute('data-saved-close','');
    document.body.appendChild(scrim); document.body.appendChild(panel);
    let opener=null;
    const open=()=>{ document.getElementById('savedBody').innerHTML=savedListHtml(); panel.classList.add('open'); scrim.classList.add('open');
      panel.setAttribute('aria-hidden','false'); setTimeout(()=>{ const c=panel.querySelector('[data-saved-close]'); c&&c.focus(); },50); };
    const close=()=>{ panel.classList.remove('open'); scrim.classList.remove('open'); panel.setAttribute('aria-hidden','true'); opener&&opener.focus&&opener.focus(); };
    document.addEventListener('click',e=>{
      const s=e.target.closest('[data-save]');
      if(s){ e.preventDefault(); e.stopPropagation(); const id=s.dataset.save, was=isSaved(id); toggleSaved(id);
        if(!was&&s.classList.contains('gh-heart')){ s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); } return; }
      const o=e.target.closest('[data-saved-open]'); if(o){ e.preventDefault(); opener=o; open(); return; }
      if(e.target.closest('[data-saved-close]')) close();
      else if(panel.classList.contains('open')&&e.target.closest('.sv-link')) close();
    },true);
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&panel.classList.contains('open')) close(); });
    window.addEventListener('storage',e=>{ if(e.key===SKEY) syncSaved(); });   // other tabs
    // hearts added later (directory, popup) pick up their state on the next sync
    window.GHR.syncSaved=syncSaved;
    syncSaved();
  }
  const savedBtn=cls=>`<button type="button" class="nav-saved ${cls}" data-saved-open aria-label="Saved communities">${HEART}<span class="nav-saved-n" data-saved-count hidden>0</span></button>`;

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded',()=>{
    // server-rendered project pages (/projects/<slug>) mark themselves for the view tally
    const tp=document.querySelector('[data-track-project]'); if(tp) trackProjectView(tp.getAttribute('data-track-project'));
    const page=document.body.getAttribute('data-page')||'index.html';
    const h=document.querySelector('[data-gh-header]');if(h)h.innerHTML=buildHeader(page);
    const f=document.querySelector('[data-gh-footer]');if(f)f.innerHTML=buildFooter();
    wireNav();wireSaved();wireForms();renderProperties();wireWhatsApp();
    if(window.GHR_PAGE_INIT)window.GHR_PAGE_INIT();
    if(window.GHR.applyCms)window.GHR.applyCms(page); // admin-managed text/images (cms.js)
    autoReveal(); // section headings, text, cards and images fade up as they scroll into view
    wireReveal(); // run after page-specific content (e.g. What We Do / Client Stories) is injected
    fillGridGaps();
    heroSlideshow(); // before heroMotion: replaces the skyline drawing with project renders
    heroMotion();
    countUpStats();
    swipeDots();
  });

  /* Phone swipe rows: page dots under each row that follow the swipe; tap a dot to glide there. */
  function swipeDots(){
    document.querySelectorAll('.swipe-hint').forEach(hint=>{
      const row=hint.previousElementSibling; if(!row) return;
      hint.innerHTML='<span class="swipe-label">Swipe to see more</span><span class="swipe-dots"></span>';
      const dotsEl=hint.querySelector('.swipe-dots');
      const cards=()=>[...row.children].filter(c=>c.offsetParent!==null);
      let dots=[], raf=0;
      const build=()=>{ const n=cards().length; dotsEl.innerHTML=Array.from({length:n},(_,i)=>`<button type="button" aria-label="Show card ${i+1}"></button>`).join('');
        dots=[...dotsEl.children]; dots.forEach((d,i)=>d.addEventListener('click',()=>{ const c=cards()[i]; if(c) row.scrollTo({left:c.offsetLeft-row.offsetLeft-parseFloat(getComputedStyle(row).paddingLeft||0),behavior:'smooth'}); })); sync(); };
      const sync=()=>{ const cs=cards(); if(!cs.length) return; const x=row.scrollLeft, w=cs[0].offsetWidth+parseFloat(getComputedStyle(row).columnGap||14);
        let i=Math.round(x/w); if(row.scrollLeft+row.clientWidth>=row.scrollWidth-4) i=cs.length-1;
        dots.forEach((d,k)=>d.classList.toggle('on',k===i)); };
      row.addEventListener('scroll',()=>{ hint.classList.add('used'); cancelAnimationFrame(raf); raf=requestAnimationFrame(sync); },{passive:true});
      build(); let t; window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(build,150)});
    });
  }

  const calmMotion=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* Scroll reveal for content that isn't hand-tagged with .anim-up: section headings and
     text, cards, steps, split blocks and stats. Skips the heroes, the project popup and
     anything already animated (or inside something that is). */
  function autoReveal(){
    if(calmMotion()||!('IntersectionObserver'in window)) return;
    const SEL='.section-head,.section .eyebrow,.section .h2,.section .lead,.card,.story,.step,.split>*,.cta-band,.ticks li,.feature-list li,.stat-band .stat';
    document.querySelectorAll(SEL).forEach(e=>{
      if(e.closest('.hero,.hero2,.pm-scrim,.leaflet-container,[data-gh-header],[data-gh-footer],.anim-up')) return;
      if(e.offsetParent===null&&getComputedStyle(e).position!=='fixed') return;   // hidden (closed tab etc.) — leave as is
      e.classList.add('anim-up');
    });
  }

  /* Stats ("1,200+", "₹600 Cr+", "4.9/5", "150") count up from zero the first time they
     scroll into view, keeping their prefix, suffix, separators and decimals. */
  function countUpStats(){
    const bands=[...document.querySelectorAll('.stat-band')]; if(!bands.length) return;
    const run=b=>b.querySelectorAll('.stat b').forEach(el=>{
      const m=el.textContent.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/); if(!m) return;
      const [,pre,num,post]=m, target=parseFloat(num.replace(/,/g,'')), dec=(num.split('.')[1]||'').length, comma=num.includes(',');
      const fmt=v=>{ const s=v.toFixed(dec); return comma?Number(s).toLocaleString('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec}):s; };
      const t0=performance.now(), dur=1600;
      const tick=t=>{ const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3);
        el.textContent=pre+fmt(target*e)+post; if(k<1) requestAnimationFrame(tick); else el.textContent=pre+num+post; };
      el.textContent=pre+fmt(0)+post; requestAnimationFrame(tick);
    });
    if(calmMotion()||!('IntersectionObserver'in window)) return;
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ io.unobserve(e.target); run(e.target); } }),{threshold:.35});
    bands.forEach(b=>io.observe(b));
  }

  /* Home hero "story" tour: featured projects fill the whole hero behind the headline, each with
     its own first image (never shared). Bottom-right panel: name, area, price / BHK / sizes,
     "View project", progress bars with back / next / pause. Tap the photo to go on, press and hold
     to pause (hovering the panel pauses too); ←/→ keys when focused. Only when the admin hasn't
     set a hero image and at least 3 projects have images. */
  function heroSlideshow(){
    const hero=document.getElementById('home-hero'); if(!hero) return;
    const art=hero.querySelector('[data-cms="hero-art"]'); if(!art||art.querySelector('img')) return;
    const G=window.GHR, gal=G.GHR_IMAGES||{}, seen=new Set(), slides=[];
    const pool=[...(G.featuredProjects||[]),...(G.GHR_DEVELOPERS||[])];
    for(const p of pool){
      if(!p||!p.id||seen.has(p.id)) continue; seen.add(p.id);
      const im=(p.images&&p.images[0])||(gal[p.id]||[])[0]; if(!im) continue;
      const src=/^(https?:)?\/\//.test(im)||im.charAt(0)==='/'?im:'/'+im;
      // phones get the 900px copy made for each project's first gallery photo (<name>.sm.webp)
      const g0=(gal[p.id]||[])[0], sm=g0&&/^assets\/img\/projects\/.+\.webp$/.test(g0)&&src==='/'+g0?src.replace(/\.webp$/,'.sm.webp'):'';
      slides.push({p,src,sm});
      if(slides.length===8) break;
    }
    if(slides.length<3) return;
    const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const page=c=>/visakh|vizag/i.test(c||'')?'visakhapatnam.html':'hyderabad.html';
    const real=v=>{ v=String(v==null?'':v).trim(); return v&&!/^(—|-|–|n\/a|on request|price on request)$/i.test(v)?v:''; };
    const DUR=6000, calm=calmMotion();
    const box=document.createElement('div');
    box.className='hero2-show'; box.tabIndex=0;
    box.setAttribute('role','region'); box.setAttribute('aria-roledescription','carousel'); box.setAttribute('aria-label','Tour of featured projects');
    box.innerHTML=`${slides.map((s,i)=>`<div class="hs-slide${i?'':' is-on'}" aria-hidden="true"><picture>${s.sm?`<source media="(max-width: 860px)" ${i?'data-srcset':'srcset'}="${esc(s.sm)}">`:''}<img ${i?'data-src':'src'}="${esc(s.src)}" alt="" ${i?'':'fetchpriority="high"'} decoding="async"></picture></div>`).join('')}
      <div class="hs-panel">
        ${slides.map((s,i)=>{ const p=s.p, facts=[real(p.rate),real(p.config),real(p.sizes)].filter(Boolean);
          return `<div class="hs-cap${i?'':' is-on'}" aria-hidden="${i?'true':'false'}" aria-roledescription="slide" aria-label="${i+1} of ${slides.length}: ${esc(p.name)}">
            <small>Featured project · ${i+1} / ${slides.length}</small>
            <b>${esc(p.name)}</b><span class="hs-where">${esc([p.area,p.city].filter(Boolean).join(', '))}</span>
            ${facts.length?`<ul class="hs-facts">${facts.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
            <a class="hs-go" href="${page(p.city)}?project=${encodeURIComponent(p.id)}"${i?' tabindex="-1"':''}>View project <span aria-hidden="true">→</span></a></div>`; }).join('')}
        <div class="hs-ctrl">
          <button type="button" class="hs-btn" data-hs="prev" aria-label="Previous project">‹</button>
          <div class="hs-bars" aria-hidden="true">${slides.map(()=>'<span><i></i></span>').join('')}</div>
          <button type="button" class="hs-btn" data-hs="next" aria-label="Next project">›</button>
          <button type="button" class="hs-btn hs-pause" aria-label="Pause the tour"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M7 5h3v14H7zM14 5h3v14h-3z"/><path class="i-play" d="M8 5l11 7-11 7z"/></svg></button>
        </div>
      </div>
      <p class="hs-sr" aria-live="polite"></p>`;
    hero.insertBefore(box,hero.firstChild);
    hero.classList.add('hero2--full');
    const imgs=[...box.querySelectorAll('.hs-slide')], caps=[...box.querySelectorAll('.hs-cap')], bars=[...box.querySelectorAll('.hs-bars span')];
    const panel=box.querySelector('.hs-panel'), btn=box.querySelector('.hs-pause'), sr=box.querySelector('.hs-sr');
    let i=0, held=false, userPaused=calm, hover=false;
    const paused=()=>userPaused||held||hover||document.hidden;
    // the timer decides when to move on (the bar's CSS fill is only the picture of it)
    let left=DUR, startedAt=0, timer=0;
    const clock=()=>{ clearTimeout(timer);
      if(paused()){ if(startedAt){ left=Math.max(0,left-(Date.now()-startedAt)); startedAt=0; } return; }
      if(!startedAt){ startedAt=Date.now(); timer=setTimeout(()=>show(i+1),left); } };
    const sync=()=>{ clock(); box.classList.toggle('is-paused',paused()); btn.setAttribute('aria-label',userPaused?'Play the tour':'Pause the tour'); btn.classList.toggle('is-play',userPaused); };
    // slides 2… fetch their photos only once the first is in (so it gets the bandwidth), or when shown
    const wake=sl=>sl.querySelectorAll('[data-src],[data-srcset]').forEach(e=>{
      if(e.dataset.srcset){ e.srcset=e.dataset.srcset; e.removeAttribute('data-srcset'); }
      if(e.dataset.src){ e.src=e.dataset.src; e.removeAttribute('data-src'); } });
    const first=imgs[0].querySelector('img'), wakeAll=()=>imgs.forEach(wake);
    if(first.complete) setTimeout(wakeAll,300); else { first.addEventListener('load',wakeAll,{once:true}); first.addEventListener('error',wakeAll,{once:true}); setTimeout(wakeAll,4000); }
    const show=(k,announce)=>{ i=(k+imgs.length)%imgs.length; wake(imgs[i]);
      imgs.forEach((e,j)=>e.classList.toggle('is-on',j===i));
      caps.forEach((c,j)=>{ c.classList.toggle('is-on',j===i); c.setAttribute('aria-hidden',j===i?'false':'true'); c.querySelector('.hs-go').tabIndex=j===i?0:-1; });
      bars.forEach((b,j)=>{ b.classList.toggle('done',j<i); b.classList.remove('on'); });
      void bars[i].offsetWidth; bars[i].classList.add('on');               // restart this bar's fill
      left=DUR; startedAt=0;
      if(announce) sr.textContent=`${i+1} of ${imgs.length}: ${slides[i].p.name}`;
      sync(); };
    box.style.setProperty('--hs-dur',DUR+'ms');
    box.querySelector('[data-hs="prev"]').addEventListener('click',()=>show(i-1,true));
    box.querySelector('[data-hs="next"]').addEventListener('click',()=>show(i+1,true));
    btn.addEventListener('click',()=>{ userPaused=!userPaused; sync(); });
    // tap the photo to go on; press and hold to pause (the panel's links and buttons keep their own clicks)
    let downAt=0;
    box.addEventListener('pointerdown',e=>{ if(e.target.closest('a,button,.hs-panel')) return; downAt=Date.now(); held=false;
      clearTimeout(box._hold); box._hold=setTimeout(()=>{ held=true; sync(); },260); });
    const up=e=>{ clearTimeout(box._hold); if(!downAt) return; const wasHeld=held; held=false; downAt=0;
      if(!wasHeld&&e&&e.type==='pointerup') show(i+1,true); else sync(); };
    box.addEventListener('pointerup',up); box.addEventListener('pointercancel',up); box.addEventListener('pointerleave',()=>{ if(downAt) up(); });
    box.addEventListener('contextmenu',e=>{ if(held) e.preventDefault(); });
    if(matchMedia('(hover: hover) and (pointer: fine)').matches){
      panel.addEventListener('mouseenter',()=>{ hover=true; sync(); }); panel.addEventListener('mouseleave',()=>{ hover=false; sync(); }); }
    box.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){ e.preventDefault(); show(i+1,true); } else if(e.key==='ArrowLeft'){ e.preventDefault(); show(i-1,true); } });
    document.addEventListener('visibilitychange',sync);
    show(0);
  }

  /* Home hero: windows lighting up across the skyline, a live project count,
     and a gentle mouse parallax. Skipped when the visitor prefers reduced motion. */
  function heroMotion(){
    const hero=document.getElementById('home-hero'); if(!hero) return;
    const n=hero.querySelector('[data-hero-projects]');
    const total=(window.GHR.GHR_DEVELOPERS||[]).length;
    const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(n&&total){
      if(calm) n.textContent=total+'+';
      else{ const t0=performance.now()+1500, dur=1400;
        const tick=t=>{ const k=Math.min(1,Math.max(0,(t-t0)/dur)); n.textContent=Math.round(total*(1-Math.pow(1-k,3)))+(k===1?'+':'');
          if(k<1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick); }
    }
    if(calm) return;
    const wins=[...hero.querySelectorAll('.tw-win')];
    if(wins.length){
      wins.forEach(w=>{ if(Math.random()<.32) w.classList.add('lit'); });
      setInterval(()=>{ if(document.hidden) return;
        for(let i=0;i<3;i++) wins[Math.floor(Math.random()*wins.length)].classList.toggle('lit'); },700);
    }
    if(matchMedia('(hover: hover) and (pointer: fine)').matches){
      let raf=0;
      hero.addEventListener('mousemove',e=>{ const r=hero.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>{ hero.style.setProperty('--mx',x.toFixed(3)); hero.style.setProperty('--my',y.toFixed(3)); }); });
      hero.addEventListener('mouseleave',()=>{ hero.style.setProperty('--mx',0); hero.style.setProperty('--my',0); });
    }
  }

  /* Grids marked data-gap-cta="Title|Text" get a "talk to an advisor" card that fills
     whatever space the last row leaves empty (recomputed when the column count changes). */
  function fillGridGaps(){
    const grids=[...document.querySelectorAll('[data-gap-cta]')]; if(!grids.length) return;
    const C=window.GHR_CONFIG||CONFIG, I=window.GHR.ICON||{};
    const tel='tel:+'+String(C.phone||'').replace(/\D/g,'');
    grids.forEach(g=>{
      const [title,text]=(g.getAttribute('data-gap-cta')||'').split('|');
      const el=document.createElement('article');
      el.className='gap-cta'; el.setAttribute('data-gap-fill','');
      el.innerHTML=`<span class="gap-cta-ic" aria-hidden="true">${I.phone||''}</span>
        <h3>${title||'Talk to an advisor'}</h3><p>${text||''}</p>
        <div class="gap-cta-btns"><a class="btn btn--light btn--sm" href="${tel}">${I.phone||''}Call us</a>
          <a class="btn btn--outline-light btn--sm" href="${C.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></div>`;
      g.appendChild(el);
    });
    const fit=()=>grids.forEach(g=>{
      const el=g.querySelector(':scope > [data-gap-fill]'); if(!el) return;
      const cols=getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length||1;
      const n=[...g.children].filter(c=>c!==el&&c.offsetParent!==null).length;
      const rem=n%cols;
      el.style.display=rem||cols===1?'':'none';
      el.style.gridColumn=rem?'span '+(cols-rem):'';
    });
    fit(); let t; window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fit,120)});
  }

  function wireWhatsApp(){
    const w=document.getElementById('waWidget');if(!w)return;
    const card=document.getElementById('waCard'),
          launch=document.getElementById('waLaunch'),
          close=document.getElementById('waClose');
    const KEY='gh_wa_closed';
    let closed=false; try{closed=localStorage.getItem(KEY)==='1';}catch(e){}
    function show(open){
      w.classList.toggle('is-open',open);
      launch.setAttribute('aria-expanded',open?'true':'false');
    }
    function setOpen(open){
      show(open);
      try{localStorage.setItem(KEY,open?'0':'1');}catch(e){}
    }
    // initially expanded unless the user closed it before — but never on phones, where the
    // card would cover most of the screen (the round button stays; the choice isn't saved)
    const phone=window.matchMedia('(max-width: 767px)').matches;
    setTimeout(()=>w.classList.add('ready'),150);
    show(!closed&&!phone);
    launch.addEventListener('click',()=>setOpen(!w.classList.contains('is-open')));
    close.addEventListener('click',()=>setOpen(false));
  }
})();

/* plabottles.in — Shared Scripts */

/* ── Mobile nav ── */
(function(){
  const btn = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.mobile-menu');
  if(!btn||!menu) return;
  btn.addEventListener('click',()=>{
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    const spans = btn.querySelectorAll('span');
    if(open){ spans[0].style.transform='translateY(7px) rotate(45deg)'; spans[1].style.opacity='0'; spans[2].style.transform='translateY(-7px) rotate(-45deg)'; }
    else { spans[0].style.transform=''; spans[1].style.opacity=''; spans[2].style.transform=''; }
  });
})();

/* ── Active nav link ── */
(function(){
  const path = location.pathname.replace(/\/$/,'') || '/index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a=>{
    const href = a.getAttribute('href');
    if(!href) return;
    const hPath = href.replace(/\/$/,'');
    if(path.endsWith(hPath) && hPath !== '') a.setAttribute('aria-current','page');
    else if((path === '/' || path.endsWith('/index.html')) && (href==='/' || href==='./index.html' || href==='index.html')) a.setAttribute('aria-current','page');
  });
})();

/* ── FAQ accordion ── */
(function(){
  document.querySelectorAll('.faq-q').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(el=>el.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
      document.querySelectorAll('.faq-item .faq-q').forEach(q=>q.setAttribute('aria-expanded', q.closest('.faq-item').classList.contains('open')));
    });
  });
})();

/* ── Lead form (Google Apps Script → "Plabottle.in Lead" sheet) ── */
(function(){
  const form = document.getElementById('leadForm');
  if(!form) return;
  form.addEventListener('submit', async e=>{
    e.preventDefault();
    if(!form.reportValidity()) return;
    const btn = form.querySelector('.form-submit');
    const label = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    const data = new URLSearchParams(new FormData(form));
    if(data.get('website')) return; // honeypot: bots fill hidden field
    data.delete('website');
    // Private label form: map its own field names to the sheet's columns
    [['brand','company'],['monthly_volume','volume']].forEach(([from,to])=>{
      if(data.has(from)){ data.set(to, data.get(from)); data.delete(from); }
    });
    const extra = [['bottle_sizes','Sizes'],['application','Use']].map(([f,l])=>{
      const v = data.get(f); data.delete(f); return v ? l+': '+v : '';
    }).filter(Boolean);
    if(extra.length) data.set('message', [data.get('message'), ...extra].filter(Boolean).join(' | '));
    data.set('page', location.pathname);
    data.set('source', 'plabottles.in');
    // Sheets reads values starting with + = - @ as formulas (e.g. "+91…" → #ERROR!)
    for (const [k,v] of [...data]) if (/^[=+\-@]/.test(v)) data.set(k, "'" + v);
    try {
      // Apps Script web apps don't send CORS headers, so post opaque (no-cors)
      await fetch(form.dataset.endpoint, {method:'POST', mode:'no-cors', body:data});
      form.style.display='none';
      const s = document.getElementById('formSuccess');
      if(s) s.style.display='block';
      if(window.gtag) gtag('event','generate_lead',{form:location.pathname});
    } catch(_){
      btn.textContent = label;
      btn.disabled = false;
      alert('Something went wrong. Please WhatsApp us at +91 93111 05270 or email info@notapetbottle.com');
    }
  });
})();

/* ── WhatsApp, phone and email taps → GA4 events ── */
(function(){
  document.addEventListener('click', e=>{
    const a = e.target.closest && e.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com/"]');
    if(a && window.gtag) gtag('event','whatsapp_click');
    const c = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
    if(c && window.gtag) gtag('event', c.protocol === 'tel:' ? 'click_to_call' : 'email_click');
  });
})();

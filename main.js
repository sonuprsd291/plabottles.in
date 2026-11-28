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
    });
  });
})();

/* ── Lead form ── */
(function(){
  const form = document.getElementById('leadForm');
  if(!form) return;
  form.addEventListener('submit', async e=>{
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    const data = Object.fromEntries(new FormData(form));
    // Replace with real endpoint — Formspree or n8n webhook
    const ENDPOINT = form.dataset.endpoint || 'https://formspree.io/f/YOUR_FORM_ID';
    try {
      const r = await fetch(ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json', 'Accept':'application/json'}, body: JSON.stringify(data)});
      if(r.ok){
        form.style.display='none';
        const s = document.getElementById('formSuccess');
        if(s) s.style.display='block';
      } else { throw new Error('server'); }
    } catch(_){
      btn.textContent = 'Submit Enquiry';
      btn.disabled = false;
      alert('Something went wrong. Please WhatsApp us at +91 93111 05270 or email info@notapetbottle.com');
    }
  });
})();

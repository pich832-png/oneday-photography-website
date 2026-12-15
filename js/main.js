(function(){
  const S = window.SITE, T = window.I18N;
  let lang = localStorage.getItem('lang') || 'en', filter = 'all';
  const $ = (s, r=document) => r.querySelector(s);

  const PATTERN = ['big','t','','','w','t','','','w','',''];
  // "drive:<fileId>" → Google Drive thumbnail (file must be shared "anyone with the link"); otherwise local path
  function src(p, f, w){
    if (f.startsWith('drive:')) return 'https://drive.google.com/thumbnail?id=' + f.slice(6) + '&sz=w' + (w||1400);
    if (/^(https?:|images\/)/.test(f)) return f;
    return 'images/' + p.folder + '/' + f;
  }

  function byRef(ref){
    const [pid, idx] = ref.split(':'); const p = S.projects.find(x => x.id === pid);
    if (!p) return null; const ph = p.photos[+idx]; if (!ph) return null;
    return { p, f: Array.isArray(ph) ? ph[0] : ph };
  }
  function renderDirections(){
    $('#directions').innerHTML = S.directions.map(d => {
      const tiles = d.photos.map(item => {
        const [ref, cls] = Array.isArray(item) ? item : [item, ''];
        const r = byRef(ref); if (!r) return '';
        const name = r.p.title.replace(/<[^>]+>/g,'');
        return `<div class="tile ${cls}" data-src="${src(r.p,r.f,2400)}" data-cap="${name}"><img loading="lazy" referrerpolicy="no-referrer" src="${src(r.p,r.f,1400)}" alt="${name}"></div>`;
      }).join('');
      return `<article class="project direction reveal">
        <div class="p-head"><h3><span class="dn">${d.n}</span>${d.title[lang]}</h3>
        <div class="p-meta">${d.lead[lang]}</div></div><div class="mosaic">${tiles}</div></article>`;
    }).join('');
  }
  let heroTimer;
  function renderHero(){
    const box = $('[data-hero]');
    const refs = (S.heroes && S.heroes.length) ? S.heroes : null;
    if (!refs && !S.hero) return;
    const list = refs ? refs.map(byRef).filter(Boolean).map(r => src(r.p, r.f, 2400)) : [src({folder:''}, S.hero, 2400)];
    box.innerHTML = list.map((u,i) => `<img class="${i?'':'on'}" referrerpolicy="no-referrer" src="${u}" alt="">`).join('');
    clearInterval(heroTimer);
    if (list.length > 1){ let k = 0; const imgs = box.querySelectorAll('img');
      heroTimer = setInterval(() => { imgs[k].classList.remove('on'); k = (k+1)%imgs.length; imgs[k].classList.add('on'); }, 6500); }
  }

  function render(){
    document.documentElement.lang = lang;
    $('#langBtn').textContent = lang === 'en' ? 'TH' : 'EN';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = T[lang][el.dataset.i18n]; if (v) el.textContent = v;
    });
    // filters
    $('#filters').innerHTML = S.categories.map(c =>
      `<button class="chip${c.id===filter?' on':''}" data-f="${c.id}">${c[lang]}</button>`).join('');
    // projects
    $('#projects').innerHTML = S.projects.filter(p => p.photos.length).map(p => {
      const name = p.title.replace(/<[^>]+>/g,'');
      const tiles = p.photos.map((ph, i) => {
        const [f, c] = Array.isArray(ph) ? ph : [ph, null];
        const cls = c !== null ? c : PATTERN[i % PATTERN.length];
        return `<div class="tile ${cls}" data-src="${src(p,f,2400)}" data-cap="${name}"><img loading="lazy" referrerpolicy="no-referrer" src="${src(p,f,1200)}" alt="${name}"></div>`;
      }).join('');
      const hide = filter !== 'all' && !p.cat.includes(filter);
      return `<article class="project reveal${p.cat.includes('food')?' food':''}" ${hide?'hidden':''}>
        <div class="p-head"><h3>${p.title}</h3>
          <div class="p-meta"><b>${p.place}</b>${p[lang]}</div></div>
        <div class="mosaic">${tiles}</div></article>`;
    }).join('');
    renderDirections();
    observe();
    // hero / portrait
    const fake = {folder:''};
    renderHero();
    if (S.portrait) $('[data-portrait]').innerHTML = `<img referrerpolicy="no-referrer" src="${src(fake,S.portrait,1400)}" alt="Phubet Laorchairangsi">`;
  }

  /* reveal on scroll */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  }), {threshold:.08}) : null;
  function observe(){ document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in')); }

  /* events */
  $('#langBtn').onclick = () => { lang = lang==='en'?'th':'en'; localStorage.setItem('lang', lang); render(); };
  $('#filters').onclick = e => { const b = e.target.closest('.chip'); if(!b) return; filter = b.dataset.f; render(); };

  /* lightbox */
  let items = [], idx = 0;
  const lb = $('#lb');
  function show(i){ idx = (i+items.length)%items.length; $('#lbImg').src = items[idx].dataset.src; $('#lbCap').textContent = items[idx].dataset.cap; }
  document.addEventListener('click', e => {
    const t = e.target.closest('.tile[data-src]'); if(!t) return;
    items = [...t.parentElement.querySelectorAll('.tile[data-src]')];
    lb.hidden = false; show(items.indexOf(t));
  });
  $('.lb-close').onclick = () => lb.hidden = true;
  $('.lb-prev').onclick = () => show(idx-1);
  $('.lb-next').onclick = () => show(idx+1);
  lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key==='Escape') lb.hidden = true;
    if (e.key==='ArrowLeft') show(idx-1);
    if (e.key==='ArrowRight') show(idx+1);
  });

  $('#yr').textContent = new Date().getFullYear();
  render();
})();

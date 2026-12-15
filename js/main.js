(function(){
  const S = window.SITE, T = window.I18N;
  let lang = localStorage.getItem('lang') || 'en', filter = 'all';
  const $ = (s, r=document) => r.querySelector(s);

  function imgPath(p, f){ return 'images/' + p.folder + '/' + f; }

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
    $('#projects').innerHTML = S.projects.map(p => {
      const photos = p.photos.length ? p.photos : [[null,'big'],[null,'t'],[null,''],[null,'w'],[null,''],[null,'']];
      const tiles = photos.map(ph => {
        const [f, cls] = Array.isArray(ph) ? ph : [ph, ''];
        return f
          ? `<div class="tile ${cls||''}" data-src="${imgPath(p,f)}" data-cap="${p.title.replace(/<[^>]+>/g,'')}"><img loading="lazy" src="${imgPath(p,f)}" alt="${p.title.replace(/<[^>]+>/g,'')}"></div>`
          : `<div class="tile empty ${cls||''}">Photo coming soon</div>`;
      }).join('');
      const hide = filter !== 'all' && !p.cat.includes(filter);
      return `<article class="project reveal${p.cat.includes('food')?' food':''}" ${hide?'hidden':''}>
        <div class="p-head"><h3>${p.title}</h3>
          <div class="p-meta"><b>${p.place}</b>${p[lang]}</div></div>
        <div class="mosaic">${tiles}</div></article>`;
    }).join('');
    observe();
    // hero / portrait
    if (S.hero) $('[data-hero]').innerHTML = `<img src="${S.hero}" alt="">`;
    if (S.portrait) $('[data-portrait]').innerHTML = `<img src="${S.portrait}" alt="Phubet Laorchairangsi">`;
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
  $('#projects').addEventListener('click', e => {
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

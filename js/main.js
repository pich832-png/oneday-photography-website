(function(){
  const S = window.SITE;
  let filter = 'all';
  const $ = (s, r=document) => r.querySelector(s);
  const strip = t => t.replace(/<[^>]+>/g, '');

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

  let heroTimer;
  function renderHero(){
    const box = $('[data-hero]');
    const list = (S.heroSlides || []).map(f => src({folder:''}, f, 2400));
    if (!list.length) return;
    box.innerHTML = list.map((u,i) => `<img class="${i?'':'on'}" referrerpolicy="no-referrer" src="${u}" alt="">`).join('');
    clearInterval(heroTimer);
    if (list.length > 1){ let k = 0; const imgs = box.querySelectorAll('img');
      heroTimer = setInterval(() => { imgs[k].classList.remove('on'); k = (k+1)%imgs.length; imgs[k].classList.add('on'); }, 6500); }
  }

  function interlude(key){
    const x = S.interludes && S.interludes[key]; if (!x || filter !== 'all') return '';
    let img = '';
    if (x.image){ const r = {p:{folder:'',title:'Hero'}, f:x.image};
      if (r) img = `<div class="tile wide-feature" data-src="${src(r.p,r.f,2400)}" data-cap="${strip(r.p.title)}"><img loading="lazy" referrerpolicy="no-referrer" src="${src(r.p,r.f,1800)}" alt="${strip(r.p.title)}"></div>`; }
    return `<section class="interlude reveal"><p class="eyebrow">${x.kicker}</p><h3>${x.title}</h3><p>${x.text}</p>${img}</section>`;
  }

  function projectHTML(p){
    const name = strip(p.title);
    const tiles = p.photos.map((ph, i) => {
      const [f, c] = Array.isArray(ph) ? ph : [ph, null];
      return `<div class="tile" data-src="${src(p,f,2400)}" data-cap="${name}"><img loading="lazy" referrerpolicy="no-referrer" src="${src(p,f,1200)}" alt="${name}"></div>`;
    }).join('');
    const hide = filter !== 'all' && !p.cat.includes(filter);
    const kicker = p.kicker ? `<p class="kicker">${p.kicker}</p>` : '';
    const note = p.kicker && p.note ? `<span class="note">${p.note}</span>` : '';
    return `<article class="project reveal${p.cat.includes('food')?' food':''}" ${hide?'hidden':''}>
      ${kicker}
      <div class="p-head"><h3>${p.title}</h3>
        <div class="p-meta"><b>${p.place}</b>${p.en}${note}</div></div>
      <div class="mosaic">${tiles}</div></article>`;
  }

  /* Justified gallery: every photo keeps its own aspect ratio (no cropping).
     Rows are filled to the container width; row height adapts. */
  const GAP = 10;
  function ratioOf(tile){
    const img = tile.querySelector('img'); const key = img.getAttribute('src');
    const s = (window.SIZES||{})[key];
    if (s) return s[0]/s[1];
    if (img.naturalWidth) return img.naturalWidth/img.naturalHeight;
    return 1.5;
  }
  function layout(box){
    const tiles = [...box.querySelectorAll('.tile')];
    if (!tiles.length) return;
    const W = box.clientWidth; if (!W) return;
    const target = W < 560 ? 190 : W < 900 ? 260 : 340;
    tiles.forEach(t => box.appendChild(t));
    box.querySelectorAll('.row').forEach(r => r.remove());
    let row = [], sum = 0;
    const flush = last => {
      if (!row.length) return;
      const gaps = GAP*(row.length-1);
      const h = (W - gaps)/sum;
      const div = document.createElement('div'); div.className = 'row';
      const full = !last || h <= target*1.15;   // last row stays at target height unless nearly full
      const hh = full ? h : target;
      div.style.height = hh + 'px';
      row.forEach(({t,r}) => { t.style.width = (r*hh) + 'px'; t.style.height = hh + 'px'; div.appendChild(t); });
      box.appendChild(div); row = []; sum = 0;
    };
    tiles.forEach(t => {
      const r = ratioOf(t); row.push({t,r}); sum += r;
      if (sum*target + GAP*(row.length-1) >= W) flush(false);
    });
    flush(true);
  }
  function layoutAll(){ document.querySelectorAll('.mosaic').forEach(layout); }
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layoutAll, 120); });
  function watchImages(){
    document.querySelectorAll('.mosaic img').forEach(img => {
      if (!(window.SIZES||{})[img.getAttribute('src')] && !img.complete) img.addEventListener('load', () => layout(img.closest('.mosaic')), {once:true});
    });
  }

  function render(){
    $('#filters').innerHTML = S.categories.map(c =>
      `<button class="chip${c.id===filter?' on':''}" data-f="${c.id}">${c.en}</button>`).join('');
    $('#projects').innerHTML = interlude('start') +
      S.projects.filter(p => p.photos.length).map(p => interlude(p.id) + projectHTML(p)).join('');
    observe();
    layoutAll(); watchImages();
    renderHero();
    if (S.portrait) $('[data-portrait]').innerHTML = `<img referrerpolicy="no-referrer" src="${src({folder:''},S.portrait,1400)}" alt="Phubet Laorchairangsi">`;
    if (S.clients) $('#clients').textContent = S.clients;
  }

  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  }), {threshold:.08}) : null;
  function observe(){ document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in')); }

  $('#filters').onclick = e => { const b = e.target.closest('.chip'); if(!b) return; filter = b.dataset.f; render(); };

  /* lightbox */
  let items = [], idx = 0;
  const lb = $('#lb');
  function show(i){ idx = (i+items.length)%items.length; $('#lbImg').src = items[idx].dataset.src; $('#lbCap').textContent = items[idx].dataset.cap; }
  document.addEventListener('click', e => {
    const t = e.target.closest('.tile[data-src]'); if(!t) return;
    items = [...t.closest('.project, .interlude').querySelectorAll('.tile[data-src]')];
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

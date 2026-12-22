(() => {
  'use strict';
  const one = (selector, root = document) => root.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const en = document.documentElement.lang === 'en';
  const label = (ru, english) => en ? english : ru;
  const tabs = all('.pf-tabs button[data-f]');
  const grid = one('#pf-main');
  const cards = all('.wcard', grid);
  const ranked = cards.filter(card => card.hasAttribute('data-category-order'));
  const groups = all('[data-group].pf-group');
  const works = new Map(all('.pf-work').map(el => [el.dataset.work, el]));
  const viewer = one('#pf-viewer');
  const stage = one('#pf-stage');
  const sheet = one('#pf-sheet');
  const img = one('#pf-image');
  const related = one('#pf-related');
  const scale = one('#pf-scale');
  let category = 'all', current = null, page = 0, count = 0, shape = 1, big = false;
  const faces = en ? ['Both sides', 'Front', 'Back'] : ['Обе стороны', 'Лицевая сторона', 'Оборотная сторона'];
  const remembered = new Map();
  const rail = document.createElement('div');
  rail.className = 'pf-rail';
  rail.setAttribute('role','group');
  rail.setAttribute('aria-label',label('Выбор изображения','Choose an image'));
  stage.after(rail);

  function filter(key) {
    category = tabs.some(b => b.dataset.f === key) ? key : 'all';
    // Keep visual and keyboard order in sync. The markup defines the All projects order.
    const ordered = ranked.filter(card => card.dataset.cat === category);
    if (ordered.length) grid.prepend(...ordered.sort((a, b) => a.dataset.categoryOrder - b.dataset.categoryOrder));
    else if (category === 'all' && cards.some((card, i) => grid.children[i] !== card)) grid.append(...cards);
    tabs.forEach(b => {
      const match = b.dataset.f === category;
      b.classList.toggle('on', match);
      b.setAttribute('aria-pressed', String(match));
    });
    cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.cat !== category; });
    grid.hidden = cards.every(el => el.hidden);
    groups.forEach(group => { group.hidden = category !== 'all' && category !== group.dataset.group; });
  }
  function urlFor(key) {
    return location.pathname + location.search + (key === 'all' ? '' : '#' + key);
  }
  function setUrl(key) {
    history.replaceState(history.state, '', urlFor(key));
  }
  tabs.forEach(tab => tab.addEventListener('click', () => {
    filter(tab.dataset.f);
    setUrl(category);
  }));

  function size() {
    if (!viewer.open || !current) return;
    const available = Math.min(stage.clientWidth, stage.clientHeight * shape);
    const w = big ? Math.max(available * 1.65, Math.min(1400, Math.max(960, img.naturalWidth))) : available;
    sheet.style.width = Math.floor(w) + 'px';
    sheet.style.height = Math.floor(w / shape) + 'px';
  }
  function zoom(enabled) {
    big = enabled;
    viewer.classList.toggle('is-big', enabled);
    scale.setAttribute('aria-label', enabled ? label('Уместить целиком','Fit image') : label('Увеличить','Zoom in'));
    scale.setAttribute('aria-pressed', String(enabled));
    size();
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  }
  function go(n) {
    page = (n + count) % count;
    const card = current.dataset.cat === 'business-cards';
    const name = one('h3', current).textContent;
    const part = card ? faces[page] : (page + 1) + ' / ' + count;
    one('#pf-position').textContent = part;
    img.alt = count === 1 ? one('p', current).textContent : name + ' · ' + (card ? '' : label('Слайд ', 'Slide ')) + part;
    sheet.style.setProperty('--page', page);
    remembered.set(current.dataset.work,page);
    for (const [k,b] of [...rail.children].entries()) b.setAttribute('aria-current',String(k === page));
    zoom(false);
  }
  function open(el, resume = false) {
    current = el;
    const key = el.dataset.work;
    const cat = el.dataset.cat;
    const isCard = cat === 'business-cards';
    count = Number(el.dataset.count);
    shape = isCard ? 1.8 : count > 1 ? 16 / 9 : 1.5;
    one('#pf-name').textContent = one('h3',el).textContent;
    const kind = tabs.find(b=>b.dataset.f===cat).textContent;
    one('#pf-kind').textContent = kind + ' · ' + label('Концепция','Concept');
    one('.pf-nav',viewer).hidden = count === 1;
    one('#pf-caption').hidden = count > 1;
    one('#pf-caption').textContent = one('p',el).textContent;
    related.hidden = !el.dataset.related;
    related.textContent = isCard ? label('К презентации','See presentation') : label('К визитке','See business card');
    sheet.style.setProperty('--sheets',count);
    img.src = one('img', el).src;
    rail.replaceChildren();
    rail.hidden = count < 2;
    rail.style.setProperty('--sheets',count);
    if (count > 1) for (let k=0; k<count; k++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label',isCard ? faces[k] : label('Слайд ','Slide ') + (k+1));
      b.style.setProperty('--page',k);
      const thumb = new Image();
      thumb.src = img.src;thumb.alt = '';
      b.append(thumb);
      b.addEventListener('click',()=>go(k));
      rail.append(b);
    }
    if (!viewer.open) viewer.showModal();
    go(resume ? remembered.get(key) || 0 : 0);
    setUrl('work-' + key);
  }
  for (const el of works.values()) el.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    open(el);
  });
  function readHash() {
    const key = location.hash.slice(1);
    if (key === 'work-krem') {
      location.replace('/cherie/');
      return;
    }
    const work = key.startsWith('work-') && works.get(key.slice(5));
    if (work) {
      filter(work.dataset.cat);
      open(work);
    } else {
      if (viewer.open) viewer.close();
      filter(key);
    }
  }
  addEventListener('hashchange',readHash);
  viewer.addEventListener('close', () => {
    if (!viewer.open && location.hash.startsWith('#work-')) setUrl(category);
  });
  one('#pf-prev').onclick = () => go(page - 1);
  one('#pf-next').onclick = () => go(page + 1);
  one('#pf-close').onclick = () => viewer.close();
  related.onclick = () => open(works.get(current.dataset.related), true);
  scale.onclick = () => zoom(!big);
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (big || e.altKey || e.ctrlKey || e.metaKey || count < 2) return;
    const action = {ArrowLeft:page - 1, ArrowRight:page + 1, Home:0, End:count - 1}[e.key];
    if (typeof action === 'number') { e.preventDefault(); go(action); }
  });
  let contact = null, ignoreClick = false;
  stage.addEventListener('touchstart', e => {
    contact = e.touches.length === 1 ? e.touches[0] : null;
    ignoreClick = false;
  }, {passive:true});
  stage.addEventListener('touchend', e => {
    if (big || !contact || count < 2) return;
    const dx = contact.clientX - e.changedTouches[0].clientX;
    const dy = contact.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      ignoreClick = true;
      go(page + Math.sign(dx));
    }
    contact = null;
  }, {passive:true});
  stage.addEventListener('touchcancel', () => { contact = null; });
  sheet.onclick = e => {
    if (ignoreClick) { ignoreClick = false; return; }
    const bounds = sheet.getBoundingClientRect();
    const x = (e.clientX - bounds.x) / bounds.width, y = (e.clientY - bounds.y) / bounds.height;
    zoom(!big);
    if (big) {
      stage.scrollLeft = x * sheet.offsetWidth - stage.clientWidth / 2;
      stage.scrollTop = y * sheet.offsetHeight - stage.clientHeight / 2;
    }
  };
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(stage);
  else addEventListener('resize',size);
  img.addEventListener('load', size);
  readHash();
})();

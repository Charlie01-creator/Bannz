(() => {
  'use strict';
  const C = window.SITE, M = window.MENU;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => 'UGX ' + Number(n).toLocaleString('en-US');
  const el = (t, a = {}, ...k) => { const e = document.createElement(t);
    for (const [x, v] of Object.entries(a)) x === 'class' ? e.className = v : e.setAttribute(x, v); e.append(...k); return e; };
  const isHttps = u => { try { return new URL(u).protocol === 'https:'; } catch (e) { return false; } };
  const warn = m => console.warn('[Bannz Cafe] ' + m);

  /* ---- readiness: a feature is only on if config says "confirmed" AND the value is well formed ---- */
  const okPhone = C.phone.confirmed === true && /^\+[1-9]\d{7,14}$/.test(C.phone.e164 || '');
  const okWa = C.whatsapp.confirmed === true && /^[1-9]\d{7,14}$/.test(C.whatsapp.number || '');
  const waBad = C.whatsapp.confirmed === true && !okWa;

  /* ---- menu validation: invalid or duplicate items are skipped, never priced ---- */
  const catIds = new Set(M.categories.map(c => c.id)), items = new Map();
  M.items.forEach(i => {
    const bad = typeof i.id !== 'string' || !/^[\w-]+$/.test(i.id) || items.has(i.id) || !i.name || !catIds.has(i.cat) || !Number.isInteger(i.price) || i.price <= 0;
    if (bad) warn('Skipped invalid or duplicate menu item: ' + JSON.stringify(i.id)); else items.set(i.id, i);
  });

  /* ---- cart: rebuilt from storage through validation, so stale or tampered data cannot break totals ---- */
  const KEY = 'bannz-cart', MAXQ = 50;
  const cleanCart = raw => { const out = Object.create(null);
    if (raw && typeof raw === 'object') for (const [k, q] of Object.entries(raw)) { const it = items.get(k); if (it && it.available !== false && Number.isInteger(q) && q >= 1 && q <= MAXQ) out[k] = q; }
    return out; };
  let cart = Object.create(null);
  try { cart = cleanCart(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  save();
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((s, [id, q]) => s + items.get(id).price * q, 0);
  let pillHidden = false;

  /* ---- config -> DOM ---- */
  const safe = u => (u && isHttps(u)) ? u : '';
  const links = { tel: okPhone ? 'tel:' + C.phone.e164 : '', wa: okWa ? `https://wa.me/${C.whatsapp.number}` : '', map: safe(C.maps.listing),
    dir: safe(C.maps.directionsUrl) || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(C.maps.query)}` };
  $$('[data-link]').forEach(a => { const u = links[a.dataset.link];
    if (u) { a.href = u; if (a.dataset.link !== 'tel') { a.target = '_blank'; a.rel = 'noopener'; } }
    else { a.removeAttribute('href'); if (a.dataset.off === 'hide') (a.closest('li') || a).hidden = true; } });
  const cfg = { phone: okPhone ? C.phone.display : 'To be confirmed by the cafe', address: C.address.line + ', ' + C.address.country,
    hours: C.hours.confirmed === true && C.hours.display ? C.hours.display : 'Call us to confirm opening hours' };
  $$('[data-cfg]').forEach(n => n.textContent = cfg[n.dataset.cfg]);
  if (!okWa) $$('[data-wa-alt]').forEach(n => n.textContent = n.dataset.waAlt);
  $('#map').src = `https://www.google.com/maps?q=${encodeURIComponent(C.maps.query)}&z=16&output=embed`;
  const soc = Object.entries(C.social || {}).filter(([, v]) => v && v.verified === true && isHttps(v.url)), sl = $('#social');
  soc.forEach(([k, v]) => sl.append(el('a', { href: v.url, rel: 'noopener', target: '_blank' }, k[0].toUpperCase() + k.slice(1))));
  sl.hidden = !soc.length;
  $('#year').textContent = new Date().getFullYear();

  /* ---- images (placeholders until src is set) ---- */
  const fill = fig => { const d = C.images[fig.dataset.img]; if (!d) return;
    if (d.src) { fig.classList.remove('ph'); fig.removeAttribute('role'); fig.removeAttribute('aria-label');
      fig.replaceChildren(el('img', { src: d.src, alt: d.alt, loading: fig.dataset.eager ? 'eager' : 'lazy', decoding: 'async' }));
      if (['gal', 'strip'].includes(fig.parentElement.id)) { fig.tabIndex = 0; fig.setAttribute('role', 'button'); fig.setAttribute('aria-label', 'View larger: ' + d.alt); } }
    else { fig.setAttribute('role', 'img'); fig.setAttribute('aria-label', 'Placeholder: ' + d.label);
      fig.replaceChildren(el('span', {}, 'Photo to supply: ' + d.label, ...(fig.dataset.spec ? [el('small', {}, fig.dataset.spec)] : []))); } };
  const gal = $('#gal'), strip = $('#strip');
  for (let i = 1; i <= 7; i++) gal.append(el('figure', { class: 'ph g' + i, 'data-img': 'g' + i, 'data-spec': i === 1 ? '16:10 landscape' : 'any ratio, 1600 px wide' }));
  for (let i = 1; i <= 6; i++) strip.append(el('figure', { class: 'ph', 'data-img': 'm' + i, 'data-spec': '4:5 portrait, 1400 px tall' }));
  $$('[data-img]').forEach(fill);
  const lb = $('#lb');
  const openLb = img => { const v = $('img', lb); v.src = img.currentSrc || img.src; v.alt = img.alt; lb.showModal(); };
  [gal, strip].forEach(g => {
    g.addEventListener('click', e => { const img = e.target.closest('img'); if (img) openLb(img); });
    g.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const f = e.target.closest('figure'), img = f && $('img', f); if (img) { e.preventDefault(); openLb(img); } });
  });
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollStrip = d => strip.scrollBy({ left: d * Math.min(strip.clientWidth * .8, 420), behavior: reduce() ? 'auto' : 'smooth' });
  $('#sprev').addEventListener('click', () => scrollStrip(-1)); $('#snext').addEventListener('click', () => scrollStrip(1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'IMG') lb.close(); });

  /* ---- menu ---- */
  $$('.sample').forEach(n => n.hidden = !M.isSample);
  const secs = M.sections.map(s => { const root = $('#' + s.id); return { ...s, root, cat: 'all', q: '', list: $('.items', root), none: $('.none', root), live: $('.live', root) }; });
  secs.forEach(s => {
    const chips = $('.chips', s.root);
    [{ id: 'all', name: 'All' }, ...M.categories.filter(c => s.cats.includes(c.id))].forEach(c => chips.append(el('button', { type: 'button', class: 'chip', 'data-cat': c.id, 'aria-pressed': String(c.id === 'all') }, c.name)));
    chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; s.cat = b.dataset.cat;
      $$('.chip', chips).forEach(x => x.setAttribute('aria-pressed', String(x === b))); renderMenu(); });
    $('.q', s.root).addEventListener('input', e => { s.q = e.target.value.trim().toLowerCase(); renderMenu(); });
  });
  function controls(id) {
    const q = cart[id] || 0, w = el('div', { class: 'ctl' }), n = items.get(id).name;
    if (!q) { w.append(el('button', { type: 'button', class: 'btn btn-s', 'data-main': '', 'data-act': 'inc', 'data-id': id, 'aria-label': 'Add ' + n + ' to order' }, 'Add')); return w; }
    w.append(el('button', { type: 'button', class: 'qb', 'data-act': 'dec', 'data-id': id, 'aria-label': 'Remove one ' + n }, '−'),
      el('output', {}, String(q)),
      el('button', { type: 'button', class: 'qb', 'data-main': '', 'data-act': 'inc', 'data-id': id, 'aria-label': 'Add one more ' + n }, '+'));
    return w;
  }
  function renderMenu() {
    secs.forEach(s => {
      const rows = [...items.values()].filter(i => s.cats.includes(i.cat) && (s.cat === 'all' || i.cat === s.cat) && (!s.q || (i.name + ' ' + (i.desc || '')).toLowerCase().includes(s.q)));
      s.list.replaceChildren(...rows.map(i => { const r = el('li', { class: 'it' + (i.available === false ? ' off' : ''), 'data-row': i.id });
        r.append(i.image ? el('img', { class: 'ith', src: i.image, alt: i.name, loading: 'lazy' }) : el('figure', { class: 'ph ith', role: 'img', 'aria-label': 'Placeholder photo: ' + i.name }, el('span', {}, 'Photo to supply: ' + i.name)));
        if (M.isSample) r.append(el('span', { class: 'tag' }, 'Sample'));
        r.append(el('h3', {}, i.name), el('span', { class: 'pr' }, el('small', {}, 'UGX'), i.price.toLocaleString('en-US')), el('p', {}, i.desc || ''));
        r.append(i.available === false ? el('span', { class: 'sold' }, 'Unavailable today') : controls(i.id)); return r; }));
      s.none.hidden = rows.length > 0;
      s.live.textContent = rows.length + (rows.length === 1 ? ' item shown' : ' items shown');
    });
  }
  function setQty(id, q, from) {
    const it = items.get(id); if (!it || it.available === false) return;
    q = Math.max(0, Math.min(MAXQ, q)); q ? cart[id] = q : delete cart[id]; save();
    const row = $(`[data-row="${id}"]`);
    if (row) { const n = controls(id); $('.ctl', row).replaceWith(n); if (from === 'menu') $('[data-main]', n).focus(); }
    renderCart(from === 'cart' ? id : null);
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return;
    const id = b.dataset.id, a = b.dataset.act, cur = cart[id] || 0, from = b.closest('#cart') ? 'cart' : 'menu';
    setQty(id, a === 'inc' ? cur + 1 : a === 'dec' ? cur - 1 : 0, from); });

  /* ---- cart + WhatsApp ---- */
  const send = $('#send'), err = $('#err'), done = $('#done'), nameIn = $('#cname');
  const ostat = $('#ostat');
  if (!okWa) ostat.textContent = waBad ? 'WhatsApp ordering is switched off: the WhatsApp number in config.js is not valid.' : 'Online ordering is being prepared. You can build an order to see how it will work, but nothing can be sent yet.';
  else if (M.isSample) ostat.textContent = 'The menu is still sample data, so any order sent now is only a test.';
  else ostat.hidden = true;
  $('#fine').textContent = okWa ? 'This opens WhatsApp with your order ready to send. It is not placed, confirmed or paid until you send it there and the cafe replies.' : 'Nothing is sent from this page yet.';
  function renderCart(focusId) {
    const n = count(), box = $('#lines');
    $$('.cnt').forEach(c => { c.textContent = n; c.hidden = !n; });
    $('#pill').hidden = !n || pillHidden; $('#pill b').textContent = fmt(total());
    if (!n) box.replaceChildren(el('p', { class: 'empty' }, 'Your order is empty. Add items from the menu above.'));
    else box.replaceChildren(...Object.entries(cart).map(([id, q]) => { const i = items.get(id);
      return el('div', { class: 'ln' }, el('div', {}, el('strong', {}, i.name), el('small', {}, q + ' × ' + fmt(i.price) + (M.isSample ? ' (sample)' : ''))),
        el('div', { class: 'ctl' }, el('button', { type: 'button', class: 'qb', 'data-act': 'dec', 'data-id': id, 'aria-label': 'Remove one ' + i.name }, '−'),
          el('output', {}, String(q)), el('button', { type: 'button', class: 'qb', 'data-act': 'inc', 'data-id': id, 'aria-label': 'Add one more ' + i.name }, '+')),
        el('span', { class: 'sub' }, fmt(i.price * q)),
        el('button', { type: 'button', class: 'rm', 'data-act': 'del', 'data-id': id, 'aria-label': 'Remove ' + i.name + ' from order' }, 'Remove')); }));
    $('#total').textContent = fmt(total());
    $('#cartstat').textContent = n ? `${n} ${n === 1 ? 'item' : 'items'} in your order, total ${fmt(total())}` : 'Your order is empty';
    send.disabled = !okWa || !n; send.textContent = okWa ? 'Send order on WhatsApp' : 'Online ordering opens soon';
    if (focusId) { const t = $(`#cart [data-act="inc"][data-id="${focusId}"]`) || nameIn; t && t.focus(); }
  }
  const clean = (s, max) => s.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  function buildMsg(name, notes) {
    const L = []; if (M.isSample) L.push('*TEST ORDER: sample menu, prices not real*', '');
    L.push(`*${C.name}*: new order request`, `Customer: ${name}`, '');
    Object.entries(cart).forEach(([id, q]) => { const i = items.get(id); L.push(`• ${q} × ${i.name} @ ${fmt(i.price)} = ${fmt(i.price * q)}`); });
    L.push('', `*Total: ${fmt(total())}*`); if (notes) L.push(`Notes: ${notes}`);
    L.push('', 'Sent from the website. Please confirm availability and the total.'); return L.join('\n');
  }
  $('#cart').addEventListener('submit', e => { e.preventDefault(); done.textContent = ''; nameIn.removeAttribute('aria-invalid');
    if (!okWa) { err.textContent = 'Online ordering is being prepared. Nothing has been sent.'; return; }
    if (!count()) { err.textContent = 'Add at least one item first.'; return; }
    const nm = clean(nameIn.value, 60);
    if (!nm) { err.textContent = 'Enter your name so the cafe knows who the order is for.'; nameIn.setAttribute('aria-invalid', 'true'); nameIn.focus(); return; }
    err.textContent = '';
    const a = el('a', { href: `https://wa.me/${C.whatsapp.number}?text=${encodeURIComponent(buildMsg(nm, clean($('#cnotes').value, 300)))}`, target: '_blank', rel: 'noopener' });
    document.body.append(a); a.click(); a.remove();
    done.textContent = 'WhatsApp should now open with your order ready to send. Your order is only placed once you send it there and the cafe replies.'; });

  /* ---- nav ---- */
  const nav = $('#nav'), burger = $('#burger'), hd = $('.top');
  const closeNav = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
  $$('#nav a').forEach(a => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeNav(); burger.focus(); } });
  const solid = () => hd.classList.toggle('solid', scrollY > 40); solid(); addEventListener('scroll', solid, { passive: true });
  const navLinks = $$('#nav a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a =>
    a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));
  new IntersectionObserver(es => { pillHidden = es[0].isIntersecting; $('#pill').hidden = !count() || pillHidden; }).observe($('#order'));
  renderMenu(); renderCart();
})();

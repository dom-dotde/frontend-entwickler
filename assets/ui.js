const UI = (() => {
const M = Motion, G = M.GESTURE; let noClick = 0; // nach Ziehen oder Wischen zählt der folgende Klick nicht
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), { clamp, calm } = M;
// Symbole: 24er-Raster, nur Linien, runde Enden. Neue im selben Stil ergänzen.
const ICONS = { x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', chev: '<path d="M9 5l7 7-7 7"/>', up: '<path d="M5 15l7-7 7 7"/>', down: '<path d="M5 9l7 7 7-7"/>', drop: '<path d="M8 9.5l4-4 4 4M8 14.5l4 4 4-4"/>', check: '<path d="M5 12.5l4.500 4.500L19 7.500"/>', grip: '<path d="M5 9h14M5 15h14"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  gear: '<path d="M4 8h9M19 8h1M4 16h1M11 16h9"/><circle cx="16" cy="8" r="2.6"/><circle cx="8" cy="16" r="2.6"/>', dots: '<circle class="s" cx="5.500" cy="12" r="1.9"/><circle class="s" cx="12" cy="12" r="1.9"/><circle class="s" cx="18.500" cy="12" r="1.9"/>', star: '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z"/>',
  home: '<path d="M4 11l8-7 8 7v8.500a1 1 0 01-1 1h-4.500v-6h-5v6H5a1 1 0 01-1-1z"/>', layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', stop: '<rect class="s" x="6" y="6" width="12" height="12" rx="3"/>', play: '<path class="s" d="M8 5.500v13l11-6.500z"/>', chart: '<path d="M5 20v-7M12 20V4M19 20v-11"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', swap: '<path d="M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4"/>' };
ICONS.sun = '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>';
const icon = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
/* Himmel: folgt der Tageszeit. Die Durchsicht der Karten wird so gewählt, dass kleine Schrift lesbar bleibt. */
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const SKY = [[-14, [8, 14, 34], [30, 44, 82]], [-6, [24, 36, 82], [146, 92, 118]], [0, [52, 80, 138], [240, 158, 104]], [8, [48, 106, 172], [240, 208, 168]], [22, [30, 104, 186], [156, 206, 240]]];
function sunAlt(d = new Date(), lat = 51) { // Näherung ohne Standortabfrage, genügt für die Stimmung
  const y = d.getFullYear(), lon = -Math.max(new Date(y, 0).getTimezoneOffset(), new Date(y, 6).getTimezoneOffset()) / 4, r = Math.PI / 180, n = (d - new Date(y, 0)) / 864e5;
  const dec = -23.44 * Math.cos(2 * Math.PI * (n + 10) / 365) * r, h = (d.getUTCHours() + d.getUTCMinutes() / 60 + lon / 15 - 12) * 15 * r;
  return Math.asin(Math.sin(lat * r) * Math.sin(dec) + Math.cos(lat * r) * Math.cos(dec) * Math.cos(h)) / r;
}
function skyAt(alt) { alt = clamp(alt, SKY[0][0], SKY.at(-1)[0]); const i = Math.max(1, SKY.findIndex(s => s[0] >= alt)), a = SKY[i - 1], b = SKY[i], k = (alt - a[0]) / (b[0] - a[0]); return [mix(a[1], b[1], k), mix(a[2], b[2], k)]; }
const lum = c => { const v = c.map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
let themeSet = 'auto';
function paintSky() {
  const alt = sunAlt(), [a, b] = skyAt(alt), low = mix(b, a, .25), root = document.documentElement; let m = .52;
  while (m < .9 && [a, low].some(c => (lum(mix(c, [255, 255, 255], m)) + .05) / .083 < 4.9)) m += .02;
  for (const [k, v] of [['--sky1', `rgb(${a})`], ['--sky2', `rgb(${low})`], ['--milk', m.toFixed(2)]]) root.style.setProperty(k, v);
  $('#world i').style.opacity = clamp((-alt - 5) / 8, 0, .8); root.classList.toggle('dark', themeSet === 'dark' || themeSet === 'auto' && alt < -3);
}
const setTheme = t => { themeSet = t; paintSky(); };
/* Meldung: bestätigt das Ergebnis und bietet Rückgängig statt einer Rückfrage vorab */
let toastT;
function toast(text, label, fn) {
  const t = $('#toast'); clearTimeout(toastT); t.innerHTML = `<span role="status">${esc(text)}</span>` + (label ? `<button>${esc(label)}</button>` : '');
  if (label) $('button', t).onclick = () => { t.classList.remove('show'); fn(); };
  ($$('dialog[open]').pop() || document.body).append(t); void t.offsetWidth; t.classList.add('show'); M.play($('span', t), [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 'text'); toastT = setTimeout(() => t.classList.remove('show'), label ? 7000 : 4000);
}
/* Blatt: einziges Fenster für Einzelheiten, Bearbeiten, Auswahl und Einstellungen. ok liefert false, solange etwas fehlt. */
function sheet(title, html, { ok, okText = 'Sichern', bind, onClose } = {}) {
  const d = document.createElement('dialog'), from = document.activeElement, key = from?.id ? '#' + CSS.escape(from.id) : from?.getAttribute('aria-label') ? `[aria-label="${CSS.escape(from.getAttribute('aria-label'))}"]` : null;
  d.innerHTML = `<div class="sh"><button class="round press" data-x aria-label="${ok ? 'Abbrechen' : 'Schließen'}">${icon('x')}</button><h2 tabindex="-1">${esc(title)}</h2>${ok ? `<button class="ok press">${esc(okText)}
</button>` : '<span></span>'}</div><div class="sb">${html}<p class="warn" role="alert"></p></div>`;
  document.body.append(d); d.showModal(); $('h2', d).focus({ preventScroll: true });
  [...$('.sb', d).children].slice(0, 9).forEach((e, i) => M.play(e, [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], 'glide', { delay: i * M.TIME.stagger, fill: 'backwards' }));
  let gone = false, dirty = false, g = null; for (const n of ['input', 'change', 'click']) $('.sb', d).addEventListener(n, e => { if (n !== 'click' || e.target.closest('button')) dirty = true; });
  const close = slid => { if (gone) return; gone = true; d.inert = true; if (slid !== true) d.classList.add('bye'); setTimeout(() => { const t = $('#toast'); if (d.contains(t)) document.body.append(t); d.close(); d.remove(); onClose?.(); (from?.isConnected ? from : key && $(key))?.focus({ preventScroll: true }); }, calm() ? 0 : M.TIME.close); };
  const warn = t => { $('.warn', d).textContent = t; $('.warn', d).scrollIntoView({ block: 'nearest' }); M.nudge($('.warn', d)); };
  $('[data-x]', d).onclick = () => close(); d.oncancel = e => { e.preventDefault(); close(); }; d.onclick = e => { const r = d.getBoundingClientRect(); if (e.target === d && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) close(); };
  // Am Kopf nach unten ziehen schließt. Ist etwas ungesichert, gibt das Blatt nur nach und federt zurück.
  const head = $('.sh', d), sp = M.spring({ kind: 'glide', on: y => { d.style.transform = y > .1 ? `translateY(${y}px)` : ''; d.style.setProperty('--dim', clamp(1 - y / d.offsetHeight, 0, 1)); } });
  const drop = go => { if (!g) return; const { on, tr } = g, v = tr.v(), h = d.offsetHeight; g = null; if (!on || gone) return; noClick = Date.now() + 350; if (go && !(ok && dirty) && sp.x > 8 && sp.x + v * G.project * 2 > h * G.sheet) { sp.go(h + 20, Math.max(v * 1000, h * 3)); close(true); } else sp.go(0, v * 1000); };
  head.onpointerdown = e => { if (g || e.button || gone) return; g = { id: e.pointerId, y: e.clientY, tr: M.track() }; g.tr.add(e.clientY); };
  head.onpointermove = e => { if (!g || e.pointerId !== g.id) return; g.tr.add(e.clientY); if (!g.on) { if (Math.abs(e.clientY - g.y) < G.slop) return; g.on = true; g.y = e.clientY - sp.x; d.style.animation = 'none'; head.setPointerCapture(e.pointerId); } const y = e.clientY - g.y; sp.set(y <= 0 ? 0 : ok && dirty ? M.rubber(y, 70) : y); };
  head.onpointerup = () => drop(true); head.onpointercancel = head.onlostpointercapture = () => drop(false);
  if (ok) $('.ok', d).onclick = async () => { if (!gone && await ok(d, warn) !== false) close(); };
  bind?.(d, close); segs(d); return { d, close, warn };
}
/* Löschen: zweimal dieselbe Taste statt eines Rückfragefensters */
function confirmTap(b, fn) { const t = b.textContent; let armed = false; b.onclick = () => { if (armed) return fn(); armed = true; b.textContent = 'Zum Bestätigen noch einmal tippen'; setTimeout(() => { armed = false; b.textContent = t; }, 4000); }; }
/* Halten: nur für Folgenreiches, das sich nicht zurücknehmen lässt */
function hold(b, fn, text = '1 s halten') {
  let t0 = 0, raf; b.innerHTML = `<i></i><span>${esc(text)}</span>`; const label = $('span', b);
  const stop = () => { t0 = 0; cancelAnimationFrame(raf); b.classList.remove('armed'); b.style.removeProperty('--p'); label.textContent = text; };
  const start = () => { if (t0) return; t0 = performance.now(); const step = () => { const p = (performance.now() - t0) / G.door; b.style.setProperty('--p', Math.min(1, p)); if (p >= 1 && !b.classList.contains('armed')) { b.classList.add('armed'); label.textContent = 'Loslassen'; M.pop(b, 'scale(1.09)'); } raf = requestAnimationFrame(step); }; step(); };
  const end = () => { if (!t0) return; const ok = b.classList.contains('armed'); stop(); ok ? fn() : toast('Eine Sekunde halten, dann loslassen.'); };
  b.onpointerdown = e => { if (e.button) return; b.setPointerCapture(e.pointerId); start(); }; b.onpointermove = e => { const r = b.getBoundingClientRect(); if (t0 && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) stop(); };
  b.onpointerup = end; b.onpointercancel = b.onblur = stop; b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) start(); } if (e.key === 'Escape') stop(); }; b.onkeyup = e => { if (e.key === ' ' || e.key === 'Enter') end(); };
}
/* Kachel mit Füllstand: Tippen schaltet, waagerecht ziehen stellt ein, geändert wird erst beim Loslassen */
const tileHTML = t => `<div class="tile${t.value > 0 ? ' on' : ''}" data-tile="${esc(t.id)}" style="--v:${t.value / 100}"><i></i>${icon(t.icon)}
<b>${esc(t.name)}</b><small class="num">${esc(t.text)}</small><button class="tap" aria-label="${esc(t.name)}, ${esc(t.text)}"></button>${t.more ? `<button class="more" aria-label="${esc(t.name)}, Einzelheiten">${icon('dots')}</button>` : ''}</div>`;
const shown = new Map(); // zuletzt gezeigter Wert je Kachel, damit das Zeichen nur bei einer echten Änderung federt
function bindTile(el, { value, step = 5, text = v => v + ' %', tap, set, more }) {
  const b = $('.tap', el), s = $('small', el), was = s.textContent, id = el.dataset.tile; let g = null;
  const show = (v, t) => { el.style.setProperty('--v', v / 100); el.classList.toggle('on', v > 0); if (s.textContent !== t) s.textContent = t; };
  show(value, was); if (shown.has(id) && shown.get(id) !== value) { M.pop($('svg', el), 'scale(.7) rotate(-10deg)'); if (value > shown.get(id) && el._at) bloom(el); } shown.set(id, value); el._at = null; el.classList.toggle('set', !!set);
  const end = ok => { if (!g) return; const { v, moved } = g; g = null; el.classList.remove('dragging'); el.style.translate = ''; if (!moved) return; noClick = Date.now() + 350; if (ok && v !== value) set(v); else show(value, was); };
  b.onclick = e => { const r = el.getBoundingClientRect(); el._at = e.clientX ? [e.clientX - r.left, e.clientY - r.top] : [r.width / 2, r.height / 2]; tap?.(); }; if (more) $('.more', el).onclick = more; if (!set) return;
  b.onpointerdown = e => { if (e.button || g) return; g = { id: e.pointerId, x: e.clientX, y: e.clientY, v: value }; b.setPointerCapture(e.pointerId); };
  b.onpointermove = e => { if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x; if (!g.moved && (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(e.clientY - g.y))) return; g.moved = true; el.classList.add('dragging');
    const raw = value + dx / el.offsetWidth * 100, over = raw - clamp(raw, 0, 100); g.v = clamp(Math.round(raw / step) * step, 0, 100); show(g.v, text(g.v)); el.style.setProperty('--v', clamp(raw, 0, 100) / 100); el.style.translate = over ? M.rubber(over * el.offsetWidth / 100, 14) + 'px' : ''; };
  b.onpointerup = () => end(true); b.onpointercancel = b.onlostpointercapture = () => end(false);
  b.onkeydown = e => { const k = { ArrowLeft: -step, ArrowRight: step }[e.key]; if (k) { e.preventDefault(); set(clamp(value + k, 0, 100)); } };
}
function bloom(el) { const i = document.createElement('i'); i.className = 'bloom'; i.style.left = el._at[0] + 'px'; i.style.top = el._at[1] + 'px'; el.append(i); const a = M.play(i, [{ transform: 'translate(-50%,-50%) scale(0)', opacity: .75 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], 'bloom', { easing: 'cubic-bezier(.2,.7,.3,1)' }); if (a) a.onfinish = a.oncancel = () => i.remove(); else i.remove(); }
/* Ordnen: am Griff ziehen oder Griff fokussieren und Pfeiltasten. Nachbarn gleiten an ihren neuen Platz. */
function sorter(list, done) {
  const rows = () => $$(':scope>[data-id]', list), ids = () => rows().map(r => r.dataset.id);
  const flip = (fn, skip) => { const old = new Map(rows().map(r => [r, r.offsetTop])); fn(); rows().forEach(r => { const dy = old.get(r) - r.offsetTop; if (dy && r !== skip) M.play(r, [{ transform: `translateY(${dy}px)` }, { transform: 'none' }], 'snap'); }); };
  $$('.grip', list).forEach(h => { const el = h.closest('[data-id]'); let g = null;
    h.onkeydown = e => { const k = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!k) return; e.preventDefault(); const o = k < 0 ? el.previousElementSibling : el.nextElementSibling; if (!o?.dataset.id) return; flip(() => k < 0 ? o.before(el) : o.after(el)); h.focus(); done(ids()); };
    h.onpointerdown = e => { if (e.button) return; e.preventDefault(); h.setPointerCapture(e.pointerId); g = { y: e.clientY, top: el.offsetTop, order: ids().join() }; el.classList.add('lift'); };
    h.onpointermove = e => { if (!g) return; const y = g.top + e.clientY - g.y, mid = y + el.offsetHeight / 2;
      // Die Nachbarn wandern um das gehaltene Element herum: iOS bricht eine Berührung ab, sobald ihr Element im Dokument verschoben wird
      for (let n; (n = el.nextElementSibling)?.dataset.id && mid > n.offsetTop + n.offsetHeight / 2;) flip(() => el.before(n), el);
      for (let n; (n = el.previousElementSibling)?.dataset.id && mid < n.offsetTop + n.offsetHeight / 2;) flip(() => el.after(n), el);
      el.style.transform = `translateY(${y - el.offsetTop}px)`; };
    const end = ok => { if (!g) return; const from = el.style.transform, changed = g.order !== ids().join(); g = null; el.style.transform = ''; el.classList.remove('lift'); M.play(el, [{ transform: from || 'none' }, { transform: 'none' }], 'snap'); if (changed) done(ids()); };
    h.onpointerup = () => end(true); h.onpointercancel = h.onlostpointercapture = () => end(false); });
}
/* Kleine Bausteine */
const chips = (items, at) => `<div class="chips" role="group" aria-label="Auswahl">${items.map(([id, t]) => `<button class="chip press" data-chip="${esc(id)}" aria-pressed="${id === at}">${esc(t)}</button>`).join('')}
</div>`;
const star = (id, name, on) => `<button class="more fav press" data-fav="${esc(id)}" aria-pressed="${!!on}" aria-label="${esc(name)} als Favorit">${icon('star')}</button>`;
const sw = (id, label, on, sub = '') => `<label class="row"><span class="t">${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ''}</span><input type="checkbox" role="switch" class="sw" id="${id}" ${on ? 'checked' : ''}>
</label>`;
const pick = (id, label, opts, v) => `<div class="row"><span class="t">${esc(label)}</span><span class="pill"><span aria-hidden="true">${esc((opts.find(o => o[0] === v) || opts[0])[1])}
</span>${icon('drop')}<select id="${id}" aria-label="${esc(label)}">${opts.map(o => `<option value="${esc(o[0])}" ${o[0] === v ? 'selected' : ''}>${esc(o[1])}
</option>`).join('')}</select></span></div>`;
const time = (id, label, v) => `<div class="row"><span class="t">${esc(label)}
</span><span class="pill num"><span aria-hidden="true">${esc(v)}</span><input type="time" id="${id}" aria-label="${esc(label)}" value="${esc(v)}"></span>
</div>`;
const bars = list => `<div class="bars num">${list.map(([name, pct, text]) => `<span>${esc(name)}</span><i style="--w:${clamp(pct, 0, 100)}%"></i>
<b>${esc(text)}</b>`).join('')}</div>`;
const field = (id, label, v = '', attr = '') => `<label class="row"><span class="k">${esc(label)}</span><input class="in" id="${id}" value="${esc(v)}" ${attr}></label>`;
document.addEventListener('input', e => { const s = e.target.matches('.pill>*') && $('.pill>span', e.target.closest('.pill').parentNode); if (s) s.textContent = e.target.selectedOptions ? e.target.selectedOptions[0].text : e.target.value || 'Egal'; });
/* Zeichnen ohne Austausch: Was bleibt, behält sein Element und damit Bewegung, Fokus und Eingabe. Darum in bind immer onclick, onchange usw. setzen, nie addEventListener. */
const keyOf = n => n.nodeType !== 1 ? '#' : n.tagName + (n.id || [...n.attributes].filter(a => a.name.startsWith('data-')).map(a => a.name + a.value).join());
const LIVE = ['down', 'pulled', 'dragging', 'set', 'scrub'];
function morph(old, neu) {
  for (const a of [...old.attributes]) if (!neu.hasAttribute(a.name) && a.name !== 'style' && a.name !== 'inert') old.removeAttribute(a.name);
  for (const a of neu.attributes) { if (a.name === 'class') { const keep = LIVE.filter(c => old.classList.contains(c)); if (old.className !== a.value) old.className = a.value; old.classList.add(...keep); } else if (a.name === 'style') { if (old._css !== a.value) { old.style.cssText = old._css = a.value; } } else if (old.getAttribute(a.name) !== a.value) old.setAttribute(a.name, a.value); }
  if (old.matches('input,textarea,select')) { if (old.type === 'checkbox') old.checked = neu.checked; else if (old !== document.activeElement && old.value !== neu.value) old.value = neu.value; }
  if (old.tagName === 'svg') { if (old.innerHTML !== neu.innerHTML) { old.innerHTML = neu.innerHTML; M.pop(old); } return; }
  if (old.childNodes.length === 1 && neu.childNodes.length === 1 && old.firstChild.nodeType === 3 && neu.firstChild.nodeType === 3) return M.say(old, neu.textContent);
  const rest = [...old.childNodes].filter(n => !n.classList?.contains('hl') && !n.classList?.contains('bloom')); let at = rest[0] || null;
  for (const n of [...neu.childNodes]) { const k = keyOf(n), i = rest.findIndex(o => keyOf(o) === k); if (i < 0) { old.insertBefore(n, at); continue; } const o = rest.splice(i, 1)[0]; if (o === at) at = rest[0] || null; else old.insertBefore(o, at); if (o.nodeType === 1) morph(o, n); else if (o.data !== n.data) o.data = n.data; }
  rest.forEach(n => n.remove());
}
/* Gerüst: Kopf, Inhalt, Aktionsleiste, Reiter. Jede Ansicht: { id, label, icon, head, html, bind, bar } */
let app, at, drawn, chipAt = 0;
const index = id => app.views.findIndex(v => v.id === id), W = () => $('#app').offsetWidth + 24, parts = () => $$('#app > :not(.top):not(.chips)');
function start(config) {
  app = config; at = app.views[0].id; drawn = null; pg = null; shown.clear(); document.title = app.name;
  document.body.insertAdjacentHTML('afterbegin', `<div id="world" aria-hidden="true"><i></i></div><div id="pull" aria-hidden="true">${icon('sun')}</div><main id="app"></main><div class="veil t" aria-hidden="true"></div><div class="veil b" aria-hidden="true"></div><div class="dock"><div class="master" role="group" hidden></div><nav class="tabs" aria-label="Ansichten" style="--n:${app.views.length}"><i></i>${app.views.map(v => `<button data-tab="${v.id}">${icon(v.icon)}${esc(v.label)}</button>`).join('')}</nav></div><div class="toast" id="toast"></div>`);
  $$('[data-tab]').forEach(b => { b.onclick = () => { const to = b.dataset.tab; if (at === to) return scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); M.pop($('svg', b), 'scale(.8)'); turn(index(to) > index(at) ? 1 : -1, false, () => { at = to; scrollTo(0, 0); draw(); }); run(); }; });
  paintSky(); gestures(); draw();
}
/* Ganze Seiten und gefilterte Inhalte schieben: Das Bisherige bleibt als Abbild stehen, das Neue ist sofort echt. Ein neuer Wechsel übernimmt mitten in der Bewegung den Ort. */
let pg = null; const pageX = M.spring({ kind: 'page', eps: .5, on: () => place(), done: () => land() });
function place() {
  if (!pg) return; const x = pageX.x, v = x + pg.dir * W(); pg.ghosts.forEach(g => { g.el.style.translate = x + g.off + 'px'; });
  if (pg.part) parts().forEach((e, i) => { e.style.translate = v * (1 + Math.min(i, 5) * .05) + 'px'; }); else { const a = $('#app'); a.style.translate = v + 'px'; a.style.setProperty('--pg', v + 'px'); }
  if (pg.was) $('.tabs>i').style.transform = `translateX(${(index(pg.was) - x / W()) * 100}%)`;
}
function land() {
  if (!pg) return; const p = pg, a = $('#app'); pg = null; p.ghosts.forEach(g => g.el.remove()); a.classList.remove('turning'); a.style.translate = ''; a.style.removeProperty('--pg'); if (p.part) parts().forEach(e => { e.style.translate = ''; });
  if (p.was) { $('.tabs').classList.remove('scrub'); $('.tabs>i').style.transform = ''; } pageX.set(0); if (p.cancel) { at = p.was; draw(); scrollTo(0, p.y); }
}
function turn(dir, part, change) { // dir 1: Das Neue kommt von rechts
  if (pg && (pg.cancel || pg.part !== part)) land(); if (calm() || document.hidden) { land(); return change(); }
  const a = $('#app'), r = a.getBoundingClientRect(), cur = pg ? pageX.x + pg.dir * W() : 0, v = pg ? pageX.v : 0, olds = pg ? pg.ghosts.map(g => ({ el: g.el, off: pageX.x + g.off - cur })) : [];
  a.style.translate = ''; parts().forEach(e => { e.style.translate = ''; }); const g = a.cloneNode(true), y = scrollY; g.className = 'ghost'; g.inert = true; g.setAttribute('aria-hidden', 'true'); if (part) $$('.top,.chips', g).forEach(e => { e.style.visibility = 'hidden'; });
  for (const e of [g, ...$$('*', g)]) for (const n of [...e.attributes]) if (/^(id|data-|role|aria-l)/.test(n.name)) e.removeAttribute(n.name);
  g.style.cssText = `position:fixed;left:${a.offsetLeft}px;top:${r.top}px;width:${r.width}px;margin:0`; olds.slice(0, -2).forEach(o => o.el.remove());
  pg = { ghosts: [...olds.slice(-2), { el: g, off: 0 }], dir, part, y }; pageX.stop(); pageX.x = cur; pageX.v = v; if (!part) a.classList.add('turning'); a.after(g); const c = $('.chips', a), d = $('.chips', g); if (c && d) d.scrollLeft = c.scrollLeft; change(); place();
}
const run = v => { if (pg) pageX.go(-pg.dir * W(), v, 'page'); };
// Nach jeder Änderung aufrufen. Filterwechsel schieben den Inhalt von selbst, alles andere gleitet an seinen neuen Platz.
function render() {
  const v = app.views.find(x => x.id === at), now = $('#app .chips [aria-pressed=true]'), t = document.createElement('div'); t.innerHTML = v.html(); const next = $('.chips [aria-pressed=true]', t);
  if (drawn === at && now && next && now.dataset.chip !== next.dataset.chip) { const ids = $$('.chips button', t).map(b => b.dataset.chip); turn(ids.indexOf(next.dataset.chip) > ids.indexOf(now.dataset.chip) ? 1 : -1, true, draw); return run(); }
  drawn === at && !pg ? M.flip($('#app'), '.box,.list,.tile,.row', e => e, draw) : draw();
}
function draw() {
  const v = app.views.find(x => x.id === at), root = $('#app'), [title, sub] = v.head(), same = drawn === at, hl = same ? M.where($('.chips', root)) : null, old = $('.chips', root), left = same && old ? old.scrollLeft : 0, neu = document.createElement('main');
  neu.innerHTML = `<header class="top"><h1>${esc(title)}</h1><button class="round" id="gear" aria-label="Einstellungen">${icon('gear')}</button>
<p>${esc(sub)}</p></header>${v.html()}`; neu.id = 'app'; neu.className = root.className; if (same) morph(root, neu); else root.replaceChildren(...neu.childNodes); drawn = at;
  $('#gear').onclick = app.settings; $$('[data-tab]').forEach((b, i) => { const on = b.dataset.tab === at; on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); if (on) $('.tabs').style.setProperty('--at', i); });
  const c = $('.chips', root); if (c) { c.scrollLeft = left; const p = $('[aria-pressed=true]', c); if (p) { M.slide(c, p, hl); const x = p.offsetLeft, to = x < c.scrollLeft + 16 ? x - 56 : x + p.offsetWidth > c.scrollLeft + c.clientWidth - 16 ? x + p.offsetWidth - c.clientWidth + 56 : null; if (to != null) c.scrollTo({ left: Math.max(0, to), behavior: same && !calm() ? 'smooth' : 'auto' }); } }
  const bar = v.bar?.(), m = $('.master'); m.hidden = !bar; root.classList.toggle('low', !bar);
  if (bar) { const html = `<p>${esc(bar.scope)}</p><div>` + bar.actions.map((a, i) => `<button data-b="${i}" class="${a.short ? 'ic' : ''}" ${a.short ? `aria-label="${esc(a.label)}"` : ''} ${a.off ? 'disabled' : ''}>${icon(a.icon)}${a.short ? '' : `<span>${esc(a.label)}</span>`}
</button>`).join('') + '</div>', n = document.createElement('div'); n.innerHTML = html; n.className = 'master'; n.setAttribute('role', 'group'); n.setAttribute('aria-label', bar.scope); morph(m, n); $$('[data-b]', m).forEach(b => { b.onclick = bar.actions[b.dataset.b].run; }); }
  v.bind?.(root); segs(root);
}
/* Umschalter: Die Fläche gleitet zur Auswahl und lässt sich greifen */
function segs(root) { $$('.seg', root).forEach(s => { const l = () => $$('button', s), now = () => l().findIndex(b => b.getAttribute('aria-pressed') === 'true'), n = now(); if (n < 0) return; const d = s._at == null ? 0 : n - s._at; s._at = n; M.slide(s, l()[n]); if (d) for (let e = s.nextElementSibling; e; e = e.nextElementSibling) M.play(e, [{ opacity: 0, transform: `translateX(${Math.sign(d) * 90}px)` }, { opacity: 1, transform: 'none' }], 'page'); if (s._scrub) return; s._scrub = true; M.scrub(s, { items: l, pill: () => $('.hl', s), now, rest: i => M.slide(s, l()[i]), pick: i => l()[i].click() }); }); }
/* Gesten: einmal je App */
let ready = false;
function gestures() {
  const bar = $('.tabs'), pill = $('i', bar), bs = $$('button', bar); M.scrub(bar, { items: () => bs, pill: () => pill, now: () => index(at), rest: () => { void pill.offsetWidth; pill.style.width = pill.style.transform = ''; }, pick: i => bs[i].click() });
  toastDrag($('#toast')); masterSlide($('.master')); if (ready) return; ready = true; const on = (n, f, o) => document.addEventListener(n, f, o);
  on('click', e => { if (Date.now() < noClick && e.isTrusted) { noClick = 0; e.stopPropagation(); e.preventDefault(); } }, true); setInterval(paintSky, 60000); on('visibilitychange', () => { if (document.hidden) land(); else paintSky(); });
  let q = 0; addEventListener('scroll', () => { document.body.classList.toggle('scrolled', scrollY > 6); if (!q && !calm()) q = requestAnimationFrame(() => { q = 0; $('#world i').style.translate = `0 ${-Math.min(90, scrollY * .08)}px`; }); }, { passive: true });
  /* Drücken: Alles Antippbare wächst, folgt dem ziehenden Finger wie am Gummiband und federt zurück. Ein kurzer Tipp bleibt lange genug sichtbar. */
  let p = null; const up = now => { if (!p) return; const { e, t, lean } = p; p = null; if (lean) { e.classList.remove('pulled'); e.style.translate = e.style.scale = ''; } now ? e.classList.remove('down') : setTimeout(() => e.classList.remove('down'), Math.max(0, M.TIME.hold - (performance.now() - t))); };
  on('pointerdown', e => { up(true); const b = e.isPrimary && !e.button && e.target.closest?.('button,.pill'); if (!b || b.disabled || b.matches('.hold')) return; const h = b.matches('.tap') ? b.closest('.tile') : b, dock = b.closest('.dock'), r = h.getBoundingClientRect(), g = dock ? 1 : h.matches('.tile') ? M.GROW.tile : h.matches('.row') ? M.GROW.row : h.matches('.round,.more,.grip,.week *') ? M.GROW.small : h.matches('.main') ? M.GROW.tile : M.GROW.key;
    h.style.setProperty('--g', g); if (h.matches('.tile')) { h.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 2 * G.press3d).toFixed(2) + 'deg'); h.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 2 * G.press3d).toFixed(2) + 'deg'); } p = { e: h, g, t: performance.now(), x: e.clientX, y: e.clientY, lean: !dock && !h.matches('.tile,.row,.grip,.chip,.seg *') }; h.classList.add('down'); }, true);
  on('pointermove', e => { if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y, n = G.lean; if (p.lean && Math.hypot(dx, dy) < 70) { const a = M.rubber(dx, n), b = M.rubber(dy, n), k = M.GROW.stretch / n; p.e.classList.add('pulled'); p.e.style.translate = `${a}px ${b}px`; p.e.style.scale = `${p.g + (Math.abs(a) - Math.abs(b) * .6) * k} ${p.g + (Math.abs(b) - Math.abs(a) * .6) * k}`; } else if (p.lean || Math.hypot(dx, dy) > 10) up(true); }, true);
  on('pointerup', () => up(), true); on('pointercancel', () => up(true), true);
  /* Schalter lassen sich auch schieben */
  let s = null; const swEnd = ok => { if (!s) return; const { e, k, on, tr, was } = s; s = null; if (!on) return; e.classList.remove('slide'); noClick = Date.now() + 350; const want = ok ? k + tr.v() * 60 > 11 : was; if (want !== e.checked) { e.checked = want; for (const n of ['input', 'change']) e.dispatchEvent(new Event(n, { bubbles: true })); } };
  on('pointerdown', e => { const b = e.target.closest?.('.sw'); if (s || !b || b.disabled || e.button) return; s = { e: b, id: e.pointerId, x0: e.clientX, was: b.checked, k: b.checked ? 22 : 0, tr: M.track() }; s.tr.add(e.clientX); });
  on('pointermove', e => { if (!s || e.pointerId !== s.id) return; s.tr.add(e.clientX); const dx = e.clientX - s.x0; if (!s.on) { if (Math.abs(dx) < G.slop) return; s.on = true; s.e.classList.add('slide'); s.e.setPointerCapture(e.pointerId); } const raw = (s.was ? 22 : 0) + dx; s.k = clamp(raw, 0, 22); s.e.style.setProperty('--k', s.k + M.rubber(raw - s.k, 4) + 'px'); });
  on('pointerup', () => swEnd(true)); on('pointercancel', () => swEnd(false));
  /* Seite wischen: überall, wo waagerechtes Ziehen nicht schon etwas bedeutet. Am Ende der Reihe gibt die Seite nur nach. */
  let g = null; const edge = M.spring({ kind: 'glide', on: x => { $('#app').style.translate = x ? x + 'px' : ''; } }), busy = e => e.target.closest('.chips,.hold,.seg,.grip,.set,input,select,textarea') || [e.target.closest('.scroll')].some(x => x && x.scrollWidth > x.clientWidth + 1);
  const end = ok => { if (!g) return; const { on, tr, next } = g, v = tr.v(); g = null; if (!on) return; noClick = Date.now() + 350; if (!next) return edge.go(0, v * 1000); if (!pg) return; if (ok && -pg.dir * (pageX.x + v * G.project * 2) > W() * G.turn) run(v * 1000); else { pg.cancel = true; pageX.go(0, v * 1000, 'page'); } };
  on('pointerdown', e => { if (g || e.button || !e.isPrimary || e.clientX < 14 || !e.target.closest?.('#app') || busy(e)) return; if (pg?.cancel) land(); g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, tr: M.track() }; g.tr.add(e.clientX); });
  on('pointermove', e => { if (!g || e.pointerId !== g.id) return; g.tr.add(e.clientX); const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (!g.on) { if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { g = null; return; } if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.3) return; g.on = true; g.x0 = e.clientX; const dir = dx < 0 ? 1 : -1, was = at, to = app.views[index(at) + dir]; g.next = !!to && !calm(); edge.set(0); $('#app').setPointerCapture(e.pointerId);
      if (to && calm()) { g = null; return $(`[data-tab="${to.id}"]`).click(); } if (to) { turn(dir, false, () => { at = to.id; scrollTo(0, 0); draw(); }); pg.was = was; g.at = pageX.x; $('.tabs').classList.add('scrub'); } }
    const d = e.clientX - g.x0; if (!g.next) return edge.set(M.rubber(d, 70)); if (!pg) { g = null; return; } const x = g.at + d, far = -pg.dir * W(); pageX.set(pg.dir * x > 0 ? M.rubber(x, 50) : pg.dir > 0 ? Math.max(far, x) : Math.min(far, x)); }, true);
  on('pointerup', () => end(true), true); on('pointercancel', () => end(false), true); addEventListener('blur', () => end(false));
  /* Herunterziehen gibt am Anfang der Seite nach. Mit refresh() in der App holt es den neuesten Stand. */
  let y = null, load = false; const sp = M.spring({ kind: 'glide', on: v => { const k = clamp(v / 44, 0, 1); $('#app').style.transform = v > .1 ? `translateY(${v}px)` : ''; $('#pull').style.opacity = app.refresh ? k : 0; $('#pull svg').style.transform = `scale(${.5 + k * .5}) rotate(${v * 2.4}deg)`; } });
  on('touchstart', e => { y = !load && scrollY <= 0 && e.touches.length === 1 && e.target.closest('#app') && !e.target.closest('.hold,.set,.chips') ? e.touches[0].clientY : null; }, { passive: true });
  on('touchmove', e => { if (y == null) return; if (g?.on || scrollY > 0) { y = null; return sp.go(0); } const d = e.touches[0].clientY - y; sp.set(d > 12 ? M.rubber(d - 12, 150) : 0); }, { passive: true });
  const off = async e => { if (y == null) return; const go = e.type === 'touchend' && app.refresh && e.changedTouches[0].clientY - y > G.pull; y = null; if (!go) return sp.go(0); load = true; sp.go(46); $('#pull').classList.add('spin'); try { await app.refresh(); } catch (x) { toast(x.message); } load = false; $('#pull').classList.remove('spin'); sp.go(0); }; on('touchend', off, { passive: true }); on('touchcancel', off, { passive: true });
}
/* Aktionsleiste: Der Druck gleitet mit dem Finger. Es gilt die Taste, auf der losgelassen wird, daneben loslassen löst nichts aus. */
function masterSlide(m) {
  let g = null; const light = b => { const h = $('.hl', m); M.slide(m, b, h?.classList.contains('on') ? undefined : null); const i = $('.hl', m); i.style.top = b.offsetTop + 'px'; i.style.height = b.offsetHeight + 'px'; i.classList.add('on'); }, off = () => { $('.hl', m)?.classList.remove('on'); $$('.down', m).forEach(b => b.classList.remove('down')); };
  m.onpointerdown = e => { const b = e.target.closest('button'); if (g || !b || b.disabled || e.button) return; g = { at: b }; light(b); m.setPointerCapture(e.pointerId); };
  m.onpointermove = e => { if (!g) return; const t = document.elementFromPoint(e.clientX, e.clientY), inside = t && m.contains(t), b = inside ? t.closest('button:not(:disabled)') : null; if (b === g.at || inside && !b) return; g.at = b; $$('.down', m).forEach(x => x.classList.remove('down')); if (b) { b.classList.add('down'); light(b); } else $('.hl', m).classList.remove('on'); };
  const end = ok => { if (!g) return; const b = g.at; g = null; if (ok && b) { noClick = Date.now() + 120; b.click(); } setTimeout(() => { if (!g) off(); }, M.TIME.hold); }; m.onpointerup = () => end(true); m.onpointercancel = m.onlostpointercapture = () => end(false);
}
/* Meldung nach unten wegwischen */
function toastDrag(t) {
  let g = null; const sp = M.spring({ kind: 'glide', on: y => { t.style.translate = y ? `0 ${y}px` : ''; } }), end = ok => { if (!g) return; const { on, y, tr } = g, v = tr.v(); g = null; if (!on) return; noClick = Date.now() + 350; if (ok && (y > 30 || v > G.flick)) { clearTimeout(toastT); t.classList.remove('show'); setTimeout(() => sp.set(0), 200); } else { sp.x = y; sp.go(0, v * 1000); } };
  t.onpointerdown = e => { if (g || e.button) return; sp.stop(); g = { y0: e.clientY, y: 0, tr: M.track() }; g.tr.add(e.clientY); };
  t.onpointermove = e => { if (!g) return; g.tr.add(e.clientY); const d = e.clientY - g.y0; if (!g.on) { if (Math.abs(d) < G.slop) return; g.on = true; t.setPointerCapture(e.pointerId); } g.y = d < 0 ? M.rubber(d, 18) : d; t.style.translate = `0 ${g.y}px`; };
  t.onpointerup = () => end(true); t.onpointercancel = t.onlostpointercapture = () => end(false);
}
return { $, $$, esc, clamp, calm, ICONS, icon, toast, sheet, confirmTap, hold, tileHTML, bindTile, sorter, chips, star, sw, pick, time, field, bars, setTheme, start, render };
})();

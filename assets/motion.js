/* Bewegung: die einzige Stelle für Federn, Dauern und Gesten. ui.css benutzt dieselben Werte als Variablen (--spring-snap, --time-snap …).
   Grundsätze: Der Finger führt ohne Nachlauf. Beim Loslassen übernimmt eine Feder Ort und Geschwindigkeit. Jede Bewegung lässt sich unterbrechen
   und setzt dort fort, wo sie gerade steht. Keine Bewegung verzögert einen Befehl oder behauptet etwas, das noch nicht bestätigt ist. */
const Motion = window.Motion = (() => {
  // response: Dauer einer Schwingung in Sekunden. bounce: 0 ohne Nachschwingen, 1 endlos.
  const SPRING = {
    press: { response: .36, bounce: .48 }, // Loslassen von Tasten und Kacheln: schwingt sichtbar nach
    snap: { response: .3, bounce: .2 },    // Einrasten: Auswahlflächen, Füllstände, Ablegen, Listen
    glide: { response: .36, bounce: .06 }, // große Flächen: Blätter, Meldung, Herunterziehen, Rollladen nach dem Loslassen
    page: { response: .44, bounce: .05 },  // ganze Seiten und Gruppen schieben
    pop: { response: .34, bounce: .45 } }; // kleine Zeichen: Stern, Lampe, Schloss
  // Drücken vergrößert. small: runde Tasten, key: Tasten und Chips, tile: Kacheln, row: Zeilen, icon: Zeichen in Leisten. stretch: Dehnung in Zugrichtung
  const GROW = { small: 1.18, key: 1.09, tile: 1.045, row: 1.02, icon: 1.3, stretch: .12 };
  const TIME = { down: 150, hold: 150, text: 180, fade: 160, bloom: 480, stagger: 28, close: 180 }; // ms. hold: so lange bleibt auch ein kurzer Tipp sichtbar
  const GESTURE = { slop: 6, rubber: .55, project: 120, flick: .45, sheet: .35, pull: 110, door: 1000, lift: 380, tilt: 2.2, lean: 18, turn: .33, press3d: 5 };
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // Gedämpfte Feder, geschlossen gelöst und damit von der Bildrate unabhängig. x: Abstand zum Ziel, v: Geschwindigkeit je Sekunde
  function at({ response, bounce }, x, v, t) {
    const w = 2 * Math.PI / response, z = 1 - bounce, e = Math.exp(-z * w * t);
    if (z >= 1) { const c = v + w * x; return [e * (x + c * t), e * (v - w * c * t)]; }
    const d = w * Math.sqrt(1 - z * z), c = (v + z * w * x) / d, s = Math.sin(d * t), k = Math.cos(d * t);
    return [e * (x * k + c * s), e * ((c * d - z * w * x) * k - (x * d + z * w * c) * s)];
  }
  const settle = s => Math.round(Math.log(200) / ((1 - s.bounce) * 2 * Math.PI / s.response) * 1000);
  const time = k => settle(SPRING[k]), LINEAR = typeof CSS !== 'undefined' && CSS.supports('transition-timing-function', 'linear(0,1)'), made = {};
  // Dieselbe Feder als Kurve für CSS und Web Animations. Ältere Systeme bekommen eine nahe Bézierkurve.
  const curve = k => made[k] || (made[k] = LINEAR ? 'linear(' + Array.from({ length: 33 }, (_, i) => i === 32 ? 1 : +(1 - at(SPRING[k], 1, 0, time(k) / 32000 * i)[0]).toFixed(4)).join(',') + ')' : SPRING[k].bounce > .1 ? 'cubic-bezier(.3,1.35,.5,1)' : 'cubic-bezier(.22,.85,.25,1)');
  if (typeof document !== 'undefined') { const st = document.documentElement.style; for (const k in SPRING) { st.setProperty('--spring-' + k, curve(k)); st.setProperty('--time-' + k, time(k) + 'ms'); } for (const k in GROW) st.setProperty('--grow-' + k, GROW[k]); for (const k in TIME) st.setProperty('--ms-' + k, TIME[k] + 'ms'); }
  // Ein gemeinsamer Takt für alle laufenden Federn. Ruht alles, ruht auch er.
  const run = new Set(); let raf = 0, last = 0;
  const beat = now => { const dt = last ? Math.min(1, Math.max(0, now - last) / 1000) : 1 / 60; last = now; raf = 0; for (const s of [...run]) if (run.has(s)) s.step(dt); if (run.size) raf = requestAnimationFrame(beat); else last = 0; };
  const wake = () => { if (!raf) raf = requestAnimationFrame(beat); };
  // Zahl an einer Feder. go() darf jederzeit ein neues Ziel nennen, Ort und Schwung bleiben erhalten.
  function spring({ x = 0, kind = 'snap', eps = .1, on, done }) {
    const s = { x, v: 0, to: x, kind,
      set(n) { run.delete(s); s.x = s.to = n; s.v = 0; if (on) on(n); },
      go(to, v, k) { s.to = to; if (k) s.kind = k; if (v != null) s.v = v; if (calm()) { s.set(to); if (done) done(); return; } run.add(s); wake(); },
      stop() { run.delete(s); s.v = 0; },
      step(dt) { const [d, v] = at(SPRING[s.kind], s.x - s.to, s.v, dt); s.x = s.to + d; s.v = v; if (Math.abs(d) < eps && Math.abs(v) < eps * 20) { run.delete(s); s.x = s.to; s.v = 0; if (on) on(s.x); if (done) done(); } else if (on) on(s.x); } };
    return s;
  }
  // Geschwindigkeit der letzten 80 ms in Pixel je ms. Wer vor dem Loslassen innehält, gibt keinen Schwung mit.
  function track() { let l = []; return { add(p, t = performance.now()) { l.push([p, t]); while (l.length > 2 && t - l[0][1] > 80) l.shift(); }, v(now = performance.now()) { const a = l[0], b = l[l.length - 1]; return !b || now - b[1] > 60 || b[1] - a[1] < 8 ? 0 : (b[0] - a[0]) / (b[1] - a[1]); } }; }
  // Gummiband: folgt am Rand immer schwerer und erreicht room nie ganz
  const rubber = (over, room) => Math.sign(over) * (1 - 1 / (Math.abs(over) * GESTURE.rubber / room + 1)) * room;
  const play = (el, frames, kind, o = {}) => calm() || !el || !el.animate ? null : el.animate(frames, { duration: TIME[kind] || time(kind), easing: SPRING[kind] ? curve(kind) : 'ease-out', ...o });
  const pop = (el, from = 'scale(.6)') => play(el, [{ transform: from }, { transform: 'none' }], 'pop');
  const nudge = el => play(el, [0, -7, 6, -4, 2, 0].map(x => ({ transform: `translateX(${x}px)` })), 'pop', { easing: 'ease-in-out' });
  // Neuer Text schiebt sich kurz von unten ein. Nur, wenn er sich wirklich geändert hat.
  const say = (el, t) => { if (!el || el.textContent === t) return; const had = el.textContent; el.textContent = t; if (had && t) play(el, [{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], 'text'); };
  // Gleitende Auswahlfläche hinter Chips und Umschaltern. from ist ihr letzter Ort, auch mitten in der Bewegung.
  const where = bar => { const i = bar && bar.querySelector('.hl'); if (!i) return null; const r = i.getBoundingClientRect(), b = bar.getBoundingClientRect(); return { x: r.left - b.left - bar.clientLeft + bar.scrollLeft, w: r.width }; };
  function slide(bar, btn, from = where(bar)) {
    if (!bar || !btn) return; let i = bar.querySelector('.hl'); if (!i) { i = document.createElement('i'); i.className = 'hl'; i.setAttribute('aria-hidden', 'true'); bar.prepend(i); }
    const x = btn.offsetLeft, w = btn.offsetWidth; i.getAnimations().forEach(a => a.cancel()); i.style.width = w + 'px'; i.style.transform = `translateX(${x}px)`;
    if (from && Math.abs(from.x - x) + Math.abs(from.w - w) > 1) play(i, [{ transform: `translateX(${from.x}px)`, width: from.w + 'px' }, { transform: `translateX(${x}px)`, width: w + 'px' }], 'snap');
  }
  // Umordnen: Was bleibt, gleitet an seinen neuen Platz. Was dazukommt, wächst hinein. key nennt jedes Element eindeutig.
  function flip(root, sel, key, fn) {
    if (calm()) return fn(); const seen = e => { const r = e.getBoundingClientRect(); return r.width && r.bottom > -200 && r.top < innerHeight + 200 ? r : null; };
    const look = () => { const m = new Map(); for (const e of [...root.querySelectorAll(sel)].slice(0, 120)) { const r = seen(e); if (r) m.set(key(e), { e, r }); } return m; };
    const old = look(), y0 = scrollY; fn(); const now = look(), dy0 = scrollY - y0, moved = new Map();
    for (const [k, { e, r }] of now) { const o = old.get(k); if (!o) { if (old.size) play(e, [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], 'snap'); continue; }
      const dx = o.r.left - r.left, dy = o.r.top - r.top - dy0; moved.set(e, [dx, dy]); let p = e.parentElement; while (p && p !== root && !moved.has(p)) p = p.parentElement; const [px, py] = moved.get(p) || [0, 0];
      if (Math.abs(dx - px) + Math.abs(dy - py) > 1) play(e, [{ transform: `translate(${dx - px}px,${dy - py}px)` }, { transform: 'none' }], 'snap'); }
  }
  // Motoren laufen sanft an und aus: kurze Rampe, dazwischen gleichmäßig
  const motor = (k, a = .06) => k <= 0 ? 0 : k >= 1 ? 1 : k < a ? k * k / (2 * a * (1 - a)) : k > 1 - a ? 1 - (1 - k) ** 2 / (2 * a * (1 - a)) : (k - a / 2) / (1 - a);
  /* Auswahlfläche greifen und über mehrere Ziele ziehen. Gewählt wird erst beim Loslassen, der Rand gibt nach, ein Abbruch kehrt zurück.
     o: items() Ziele, pill() Fläche, now() Stelle der Auswahl, pick(i) wählen, rest() Fläche wieder an ihren Platz */
  function scrub(bar, o) {
    let g = null; const near = x => { let b = 0; g.at.forEach((p, i) => { if (Math.abs(p[0] + p[1] / 2 - x) < Math.abs(g.at[b][0] + g.at[b][1] / 2 - x)) b = i; }); return b; };
    const end = ok => { if (!g) return; const { on, x, w, tr } = g, to = on && ok ? near(x + w / 2 + tr.v() * GESTURE.project) : o.now(); g = null; if (!on) return; bar.classList.remove('scrub'); o.items().forEach(b => b.classList.remove('near')); o.rest(to); if (to !== o.now()) o.pick(to); };
    bar.addEventListener('pointerdown', e => { const l = o.items(), n = l.findIndex(b => b.contains(e.target)); if (g || e.button || !e.isPrimary || n < 0 || n !== o.now()) return; const at = l.map(b => [b.offsetLeft, b.offsetWidth]); g = { id: e.pointerId, x0: e.clientX, at, from: at[n][0], w: at[n][1], x: at[n]
[0], on: false, tr: track() }; g.tr.add(e.clientX); });
    bar.addEventListener('pointermove', e => { if (!g || e.pointerId !== g.id) return; g.tr.add(e.clientX); const dx = e.clientX - g.x0, a = g.at, z = a[a.length - 1]; if (!g.on) { if (Math.abs(dx) < GESTURE.slop) return; g.on = true; bar.classList.add('scrub'); try { bar.setPointerCapture(e.pointerId); } catch (x) { /* Zeiger schon weg */ } }
      const raw = g.from + dx; g.x = clamp(raw, a[0][0], z[0]); const n = near(g.x + g.w / 2), over = raw - g.x, p = o.pill(); g.w += (a[n][1] - g.w) * .35; p.style.width = g.w + 'px'; p.style.transform = `translateX(${g.x - p.offsetLeft + (over ? rubber(over, 12) : 0)}px) scale(${1 + Math.min(.06, Math.abs(g.tr.v()) * .05)},.96)`; o.items().forEach((b, i) => b.classList.toggle('near', i === n)); });
    bar.addEventListener('pointerup', () => end(true)); bar.addEventListener('pointercancel', () => end(false)); bar.addEventListener('lostpointercapture', () => end(false));
  }
  return { scrub, GROW, SPRING, TIME, GESTURE, at, time, curve, calm, clamp, spring, track, rubber, play, pop, nudge, say, where, slide, flip, motor };
})();

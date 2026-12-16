// Le carnet: three new layouts behind ?gl= (Sam, Dec 2: "I think the cards are great, but at first glance
// something is a little bit off. It feels a little bit too technical, like a technical sheet... Maybe too much number
// text. Maybe this section is where we have real testimonials, it feels personal... Right now when the card flips it
// says Book, it feels a little bit salesy. Maybe less visual, just a clean testimonial section").
// Each one replaces the Turn over cards with the guests' own words, plain and warm, a few numbers at most, no Book.
//   ?gl=voice   One voice: one large quote at a time on a warm evening dark, read slowly. The lines rise out of their
//               masks, the name and a small detail of the stay follow, and after a while the next guest takes over.
//               The names sit down the side as a quiet index (click one to read it). Hover or focus pauses it.
//   ?gl=wall    Quiet wall: the page's paper, short quotes in three loose columns with room round them, a hanging red
//               quote mark on each. They settle in one by one as the section arrives, the columns drifting at slightly
//               different rates. Pointing at one quietly fades the others.
//   ?gl=book    Cabin book: the guestbook from the cabins lying open on the cabin's table (the Cabin wall's spruce),
//               a cloth cover, a ribbon, a pressed fern. The entries write themselves in, one after another, line by
//               line, in a plain hand and four different inks, each signed.
// Without ?gl= this file does nothing at all (no stylesheet, no class, no listener). Hooked by one import line in
// js/end-options.js. It waits for end-options to build the section, then rebuilds it before the headline script
// (hl-options.js) sets the new headline in Ink set. The section stays sticky and the last call still slides up over it,
// exactly as before. Under ?shoot the clock is the page clock T (it wraps __frame), live it is the frame time.
// Reduced motion: everything arrives at once and stays still, and One voice does not move on by itself.
const QS = new URLSearchParams('');
// Sam's pick (picks15, Dec 3): Cabin book is the default, ?gl=now for the Turn over cards, ?gl=voice|wall for the other two
// The guestbook in 3D on the 50's table (js/table-book.js) is the default on a wide screen since picks17, the Cabin book
// stays on a phone. ?gl=book brings the Cabin book back on a wide screen too
const TBL = !QS.get('gl') || QS.get('gl') === 'table', WIDE = typeof matchMedia === 'function' && matchMedia('(min-width: 761px)').matches;
export const KEY = QS.get('gl') === 'now' || (TBL && WIDE) ? null : ['voice', 'wall', 'book'].includes(QS.get('gl')) ? QS.get('gl') : 'book';
const SHOOT = QS.has('shoot');
const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const PHONE = () => innerWidth <= 760;

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const seg = (u, a, d) => clamp((u - a) / d);
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3);
const outE = (t) => (t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.pow(2, -10 * t));
const io3 = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const f = (v, n = 3) => v.toFixed(n);
const mk = (cls, tag = 'div', html = '') => { const d = document.createElement(tag); if (cls) d.className = cls; if (html) d.innerHTML = html; return d; };
// write a style only when it changed, so a section at rest costs nothing
const put = (el, prop, v) => { const m = el.__gq || (el.__gq = {}); if (m[prop] === v) return; m[prop] = v; if (prop[0] === '-') el.style.setProperty(prop, v); else el.style[prop] = v; };
const rng = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---- the people ----------------------------------------------------------------------------------------------------
// the six notes from the cards, written again the way people write after a stay, and one more. First names, where and
// when in plain words, no digits
const PEOPLE = {
  ines: { name: 'Le réveil', where: 'Au réveil',
    q: 'Le lit fait face aux arbres. Le matin, le café se prend dans la lumière, sans se presser.' },
  tom: { name: 'Chez vous', where: 'Sur votre terrain',
    q: 'Sur votre terrain, la cabane s’adapte à ce qui est déjà là : les arbres, la pente, la vue.' },
  noor: { name: 'La mezzanine', where: 'En famille',
    q: 'La mezzanine est le coin préféré des enfants. Le ponton est à quelques pas, pour une baignade au réveil.' },
  lea: { name: 'Le sauna', where: 'Le soir',
    q: 'Le sauna regarde vers l’ouest : allumez-le une heure avant le coucher du soleil.' },
  marc: { name: 'La grande table', where: 'Entre amis',
    q: 'Une longue table pour huit, la mer juste derrière les dunes. De quoi se retrouver vraiment.' },
  jonas: { name: 'Le terrain', where: 'Avant de construire',
    q: 'Avant de dessiner, on arpente le terrain avec vous pour orienter la grande baie vers la meilleure vue.' },
  hanna: { name: 'Le poêle', where: 'En solo',
    q: 'Un poêle à bois, une pile de bûches, une table face à la fenêtre : de quoi écrire ou lire en paix.' },
};
// the same people in the cabin books, as they wrote it there: the place and month on top, their own sign-off
const BOOK = [
  { who: 'ines', when: 'Le réveil', sign: 'L’équipe Lisière', ink: '#24304c', tilt: -0.5 },
  { who: 'noor', when: 'La mezzanine', sign: 'L’équipe Lisière', ink: '#2c4579', tilt: 0.4 },
  { who: 'lea', when: 'Le sauna', sign: 'L’équipe Lisière', ink: '#4a3121', tilt: -0.3 },
  { who: 'marc', when: 'La grande table', sign: 'L’équipe Lisière', ink: '#25231f', tilt: 0.6 },
];
const HEAD = {
  voice: { kick: '<span>Le carnet</span>', h2: 'Le carnet <em>de la cabane.</em>' },
  wall: { kick: '<span>Le carnet</span>', h2: 'Le carnet <em>de la cabane.</em>' },
  book: { kick: '<span>Le carnet</span><i></i><span>Dans chaque cabane</span>', h2: 'Un carnet sur la table, <em>pour bien s’installer.</em>' },
};

let sec = null, root = null, O = null, arr = null, lastT = null, mounted = false, ready = false;

// ---- shared: lines -----------------------------------------------------------------------------------------------------
// a paragraph set into its own lines, each in a box of its own, with the same breaks the browser chose
function splitLines(el) {
  const text = el.__text || (el.__text = el.textContent.replace(/\s+/g, ' ').trim());
  el.innerHTML = text.split(' ').map((w) => `<span class="gq-wd">${w}</span>`).join(' ');
  const rows = [];
  let top = null;
  for (const w of el.querySelectorAll('.gq-wd')) { const t = w.offsetTop; if (top === null || Math.abs(t - top) > 3) { rows.push([]); top = t; } rows[rows.length - 1].push(w.textContent); }
  el.innerHTML = rows.map((r) => `<span class="gq-ln"><span class="gq-li">${r.join(' ')}</span></span>`).join('');
  el.setAttribute('aria-label', text);
  return [...el.querySelectorAll('.gq-ln')];
}

const QMARK = '<svg class="gq-qm" viewBox="0 0 40 30" aria-hidden="true"><path d="M8.6 29.5c-4.9 0-8.6-3.7-8.6-8.9C0 11.4 6 3.6 15.2 0l1.7 2.6C11.3 5.4 8.4 9.4 8 13.4c.8-.3 1.6-.4 2.4-.4 4.3 0 7.4 3.3 7.4 7.9 0 4.9-3.9 8.6-9.2 8.6zM29.8 29.5c-4.9 0-8.6-3.7-8.6-8.9 0-9.2 6-17 15.2-20.6l1.7 2.6c-5.6 2.8-8.5 6.8-8.9 10.8.8-.3 1.6-.4 2.4-.4 4.3 0 7.4 3.3 7.4 7.9 0 4.9-3.9 8.6-9.2 8.6z"/></svg>';

// ---- 01 One voice --------------------------------------------------------------------------------------------------------
const VOICE_ORDER = ['ines', 'tom', 'noor', 'hanna', 'lea', 'jonas', 'marc'];
const DUR = 6.2;   // seconds a quote stays, read slowly
const voice = {
  build(r) {
    const side = mk('gq-side'), stage = mk('gq-stage'), qs = mk('gq-qs'), names = mk('gq-names', 'ol');
    side.append(sec.querySelector('.kick'), sec.querySelector('h2'), names);
    stage.append(mk('gq-mark', 'i', QMARK), qs);
    stage.querySelector('.gq-mark').setAttribute('aria-hidden', 'true');
    this.items = VOICE_ORDER.map((k, i) => {
      const p = PEOPLE[k], fig = mk('gq-q', 'figure', `<blockquote>${p.q}</blockquote><figcaption><b>${p.name}</b><span>${p.where}</span></figcaption>`);
      qs.append(fig);
      const li = mk('', 'li', `<button type="button" aria-label="Read ${p.name}"><i aria-hidden="true"></i><span>${p.name}</span></button>`);
      names.append(li);
      li.querySelector('button').addEventListener('click', () => this.go(i));
      return { fig, li, bq: fig.querySelector('blockquote'), cap: fig.querySelector('figcaption'), lines: [] };
    });
    r.append(side, stage);
    // hover or focus anywhere in the section holds the quote that is up
    this.hold = 0;
    const on = () => { this.hold++; }, off = () => { this.hold = Math.max(0, this.hold - 1); };
    stage.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') on(); }); stage.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') off(); });
    r.addEventListener('focusin', on); r.addEventListener('focusout', off);
    this.i = 0; this.prev = -1; this.t0 = null;
  },
  split() { this.items.forEach((it) => { it.lines = splitLines(it.bq).map((l) => l.firstChild); }); },
  go(i) { if (i === this.i || this.t0 === null) return; this.prev = this.i; this.i = i; this.t0 = lastT; this.tPrev = lastT; },
  reset() { this.i = 0; this.prev = -1; this.t0 = null; },
  frame(T, u, dt) {
    if (u >= 0 && this.t0 === null) { this.t0 = T - (RM ? 99 : 0); this.prev = -1; this.i = 0; }
    if (this.t0 !== null && !RM) {
      if (this.hold && !SHOOT) this.t0 += dt;                                  // held: the clock waits
      else if (T - this.t0 >= DUR) { this.prev = this.i; this.i = (this.i + 1) % this.items.length; this.t0 = T; this.tPrev = T; }
    }
    const v = this.t0 === null ? -1 : T - this.t0, first = this.prev < 0;
    this.items.forEach((it, j) => {
      const cur = j === this.i && v >= 0, out = j === this.prev && !first;
      put(it.fig, 'visibility', cur || (out && v < 0.9) ? 'visible' : 'hidden');
      if (it.hid !== !cur) { it.hid = !cur; it.fig.setAttribute('aria-hidden', String(!cur)); }
      it.li.classList.toggle('on', j === this.i);
      put(it.li, '--p', j === this.i && v >= 0 ? f(RM ? 1 : clamp(v / DUR), 4) : '0');
      if (cur) {
        // in: the lines rise out of their masks one after another, then the name and the stay
        const d = first ? 0.25 : 0.42;
        it.lines.forEach((l, k) => { const a = RM ? 1 : outE(seg(v, d + k * 0.11, 1.25)); put(l, 'transform', a >= 1 ? 'none' : `translateY(${f((1 - a) * 108, 2)}%)`); put(l, 'opacity', f(RM ? 1 : clamp((v - d - k * 0.11) / 0.35))); });
        const c = RM ? 1 : out3(seg(v, d + 0.35 + it.lines.length * 0.11, 0.9));
        put(it.cap, 'opacity', f(c)); put(it.cap, 'transform', c >= 1 ? 'none' : `translateY(${f((1 - c) * 12, 1)}px)`);
      } else if (out) {
        // out: the lines lift and fade, quickly, a little apart
        it.lines.forEach((l, k) => { const a = io3(seg(v, k * 0.035, 0.55)); put(l, 'transform', `translateY(${f(-a * 34, 2)}%)`); put(l, 'opacity', f(1 - a)); });
        const c = io3(seg(v, 0, 0.4)); put(it.cap, 'opacity', f(1 - c)); put(it.cap, 'transform', 'none');
      } else {
        it.lines.forEach((l) => { put(l, 'transform', 'translateY(108%)'); put(l, 'opacity', '0'); });
        put(it.cap, 'opacity', '0');
      }
    });
  },
};

// ---- 02 Quiet wall ---------------------------------------------------------------------------------------------------------
// three loose columns, read across: the lead quote large at the top of the first
const WALL = [['ines', 'hanna'], ['tom', 'lea'], ['noor', 'jonas']];
const wall = {
  build(r) {
    const head = mk('gq-head'); head.append(sec.querySelector('.kick'), sec.querySelector('h2'));
    const cols = mk('gq-cols');
    this.cols = WALL.map((ks, c) => {
      const col = mk('gq-col');
      ks.forEach((k, j) => { const p = PEOPLE[k]; col.append(mk(`gq-q${c === 0 && j === 0 ? ' gq-lead' : ''}`, 'figure', `<div class="gq-in"><blockquote>${p.q}</blockquote><figcaption><b>${p.name}</b><span>${p.where}</span></figcaption></div>`)); });
      cols.append(col); return col;
    });
    this.items = [...cols.querySelectorAll('.gq-q')].map((el) => ({ el, c: this.cols.indexOf(el.parentElement), a: null }));
    r.append(head, cols);
  },
  reset() { this.items.forEach((it) => { it.a = null; }); },
  frame(T, u, dt, rTop, vh, rest) {
    const ph = PHONE();
    // the columns drift at slightly different rates on the way in and line up as the section comes to rest
    const p = clamp((vh - rTop) / Math.max(1, vh - rest));
    this.cols.forEach((col, c) => put(col, 'transform', ph || RM ? 'none' : `translateY(${f((1 - io3(p)) * [0, 70, 34][c], 1)}px)`));
    for (const it of this.items) {
      const r = it.el.getBoundingClientRect();
      // each settles in as it comes up the screen, a beat apart across a row
      if (it.a === null && r.top < vh * 0.9) it.a = T + (ph ? 0 : it.c * 0.16);
      if (it.a !== null && r.top > vh * 1.05) it.a = null;
      const a = it.a === null ? 0 : RM ? 1 : out3(seg(T - it.a, 0, 1.1));
      put(it.el, 'opacity', f(it.a === null ? 0 : RM ? 1 : clamp((T - it.a) / 0.7)));
      put(it.el, 'transform', a >= 1 ? 'none' : `translateY(${f((1 - a) * 22, 1)}px)`);
      put(it.el, '--qm', f(it.a === null ? 0 : RM ? 1 : out3(seg(T - it.a, 0.25, 0.7))));
    }
  },
};

// ---- 03 Cabin book -----------------------------------------------------------------------------------------------------------
// a pressed fern, flattened and a little faded, drawn from one seed: a curved stalk, pinnae that shorten towards the tip,
// each with a scalloped edge, the olive going brown in places, and the faint stain it has left on the page
function fern(seed) {
  const R = rng(seed), W = 150, H = 300, N = 17;
  const P = (t) => { const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t; return [a * 82 + b * 104 + c * 58, a * 296 + b * 160 + c * 10]; };
  const Dv = (t) => [2 * (1 - t) * (104 - 82) + 2 * t * (58 - 104), 2 * (1 - t) * (160 - 296) + 2 * t * (10 - 160)];
  const cols = ['#6e6b3b', '#7d7442', '#62603a', '#867647', '#6a6239', '#77703f'];
  let leaves = '';
  for (let i = 0; i < N; i++) {
    const t = 0.16 + 0.8 * i / (N - 1), [x, y] = P(t), [dx, dy] = Dv(t), ang = Math.atan2(dy, dx);
    const L = 58 * Math.sin(Math.PI * Math.min(1, (1 - t) / 0.84 * 0.92 + 0.08)) * (0.92 + R() * 0.12) * (t < 0.24 ? 0.82 : 1);
    for (const side of [-1, 1]) {
      const off = side * (0.06 + R() * 0.05), a = ang + side * (Math.PI * (0.42 - t * 0.14)) + (R() - 0.5) * 0.12, ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca;
      const bx = x + Math.cos(ang) * off * 30, by = y + Math.sin(ang) * off * 30, wd = L * 0.17;
      const pts = [], back = [];
      for (let k = 0; k <= 14; k++) {
        const v = k / 14, w = wd * Math.sin(Math.PI * Math.min(1, v * 1.08)) * (1 - v * 0.35) * (0.78 + 0.22 * Math.abs(Math.sin(v * Math.PI * 6))), bend = v * v * L * 0.18;
        const cx = bx + ca * v * L + Math.cos(ang) * bend, cy = by + sa * v * L + Math.sin(ang) * bend;   // curving towards the tip
        pts.push(`${f(cx + nx * w, 1)} ${f(cy + ny * w, 1)}`); back.unshift(`${f(cx - nx * w, 1)} ${f(cy - ny * w, 1)}`);
      }
      leaves += `<path d="M${f(bx, 1)} ${f(by, 1)} L${pts.join(' L')} L${back.join(' L')} Z" fill="${cols[Math.floor(R() * cols.length)]}" fill-opacity="${f(0.72 + R() * 0.22, 2)}"/>`;
    }
  }
  const stalk = Array.from({ length: 21 }, (_, k) => P(k / 20)).map(([x, y], k) => `${k ? 'L' : 'M'}${f(x, 1)} ${f(y, 1)}`).join(' ');
  const id = `gq-st${seed}`;
  return `<svg class="gq-fern" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
    <g filter="url(#${id})" transform="translate(2.5 3)" opacity=".2"><g fill="#7a5a2a">${leaves.replace(/fill="[^"]+"/g, '')}</g><path d="${stalk}" stroke="#7a5a2a" stroke-width="3" fill="none"/></g>
    <g>${leaves}</g><path d="${stalk}" stroke="#5b4d2b" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
}
const book = {
  build(r) {
    const head = mk('gq-head'); head.append(sec.querySelector('.kick'), sec.querySelector('h2'));
    const bk = mk('gq-bk'), cover = mk('gq-cover'), L = mk('gq-page gq-l'), Rp = mk('gq-page gq-r'), rib = mk('gq-ribbon', 'i');
    cover.setAttribute('aria-hidden', 'true'); rib.setAttribute('aria-hidden', 'true');
    this.entries = BOOK.map((e, i) => {
      const p = PEOPLE[e.who], el = mk('gq-e', 'article', `<p class="gq-when">${e.when}</p><p class="gq-txt">${p.q}</p><p class="gq-sign">${e.sign}</p>`);
      el.style.setProperty('--gq-ink', e.ink); el.style.setProperty('--tilt', `${e.tilt}deg`);
      (i < 2 ? L : Rp).append(el);
      return { el, when: el.querySelector('.gq-when'), txt: el.querySelector('.gq-txt'), sign: el.querySelector('.gq-sign'), parts: [], seen: null, start: null, dur: 0 };
    });
    bk.append(cover); bk.insertAdjacentHTML('beforeend', fern(7)); bk.append(L, Rp, rib);
    this.bk = bk;
    r.append(head, bk);
  },
  split() {
    // every line of an entry is written in turn, the place and month first, the name last; a line takes as long as
    // its letters do at a quick hand
    for (const e of this.entries) {
      const lines = splitLines(e.txt);
      e.parts = [e.when, ...lines, e.sign].map((el) => { const n = el.textContent.length; return { el, d: 0.1 + n / 165 }; });
      let t = 0; e.parts.forEach((pt, k) => { pt.t = t; t += pt.d + (k === 0 || k === e.parts.length - 2 ? 0.14 : 0.03); }); e.dur = t;
    }
  },
  reset() { this.entries.forEach((e) => { e.seen = null; e.start = null; }); },
  frame(T, u, dt, rTop, vh) {
    // the book is set down on the table: a little high and turned, then down, the shadow drawing in under it
    const a = RM ? 1 : io3(seg(u, 0, 1.15)), s = RM ? 1 : out3(seg(u, 0.05, 1.3));
    put(this.bk, 'opacity', f(u < 0 ? 0 : RM ? 1 : clamp(u / 0.5)));
    put(this.bk, 'transform', `translateY(${f((1 - a) * 34, 1)}px) rotate(${f((PHONE() ? -0.4 : -1) - (1 - a) * 2.2, 2)}deg) scale(${f(1 + (1 - s) * 0.025, 4)})`);
    put(this.bk, '--sh', f(s));
    // then the entries, one after another, each once it is on screen
    let prevEnd = u < 0 ? null : T - u + 0.7;
    for (const e of this.entries) {
      const r = e.el.getBoundingClientRect();
      if (u >= 0 && e.seen === null && r.top < vh * 0.9) e.seen = T;
      if (u < 0) e.seen = null;
      if (e.start === null && e.seen !== null && prevEnd !== null) e.start = Math.max(prevEnd, e.seen + 0.2);
      if (u < 0) e.start = null;
      const w = e.start === null ? -1 : RM ? 99 : T - e.start;
      for (const pt of e.parts) put(pt.el, '--w', f(clamp((w - pt.t) / pt.d), 4));
      prevEnd = e.start === null ? null : e.start + e.dur * 0.6;
    }
  },
};

const OPTIONS = { voice, wall, book };

// ---- mount and clock ---------------------------------------------------------------------------------------------------------
function mount() {
  if (mounted || !(sec = document.getElementById('voices'))) return;
  mounted = true;
  document.body.classList.add('gq', 'gq-on', `gq-${KEY}`);
  // the section as it was built for the cards: its head, its score and its six cards make way for the new layout. The
  // kicker and the headline are kept (moved, not copied), so the page's reveal and Ink set still find them
  const kick = sec.querySelector('.kick'), h2 = sec.querySelector('h2');
  if (kick) kick.innerHTML = HEAD[KEY].kick;
  if (h2) h2.innerHTML = HEAD[KEY].h2;
  else sec.append(mk('', 'h2', HEAD[KEY].h2));
  root = mk(`gq-root gq-${KEY}-root`);
  const ul = sec.querySelector(':scope > .quotes'); if (ul) ul.after(root); else sec.append(root);
  O = OPTIONS[KEY]; O.build(root);
  sec.querySelectorAll(':scope > .quotes, :scope > .vo-head, :scope > .vo-dots, :scope > .vo-river').forEach((n) => n.remove());
  // the lines are set once the type is in (the book's hand comes from Google Fonts), and again on a resize
  const faces = KEY === 'book' ? ['400 24px "Edu SA Beginner"', '500 24px "Edu SA Beginner"'] : ['300 40px Barlow', '400 20px Barlow'];
  const setLines = () => { if (O.split) O.split(); ready = true; root.classList.add('gq-set'); };
  Promise.all(faces.map((q) => document.fonts.load(q))).catch(() => {}).then(() => document.fonts.ready).then(setLines);
  let rt = 0, lw = innerWidth;
  addEventListener('resize', () => { if (Math.abs(innerWidth - lw) < 2) return; lw = innerWidth; clearTimeout(rt); rt = setTimeout(() => { if (ready && O.split) O.split(); }, 150); });
}

function tick(T) {
  if (!mounted) { if (window.lsk_ready) mount(); if (!mounted) return; }
  const dt = lastT === null ? 1 / 60 : clamp(T - lastT, 0, 0.1); lastT = T;
  if (!ready) return;
  const vh = innerHeight, r = sec.getBoundingClientRect();
  const rest = parseFloat(getComputedStyle(sec).top) || 0;
  // it arrives once its top is a good way up the screen; scroll back until it is barely in view and it arrives again
  if (arr === null && r.top < vh * 0.62) arr = T;
  if (arr !== null && r.top > vh * 0.9) { arr = null; O.reset?.(); }
  if (r.bottom < -vh || r.top > vh * 1.5) return;                              // well off screen: nothing to do
  const u = arr === null ? -1 : RM ? 99 : T - arr;
  O.frame(T, u, dt, r.top, vh, rest);
}

if (KEY) {
  if (!document.querySelector('link[href="css/guests-options.css"]')) { const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/guests-options.css'; document.head.append(css); }
  if (KEY === 'book' && !document.querySelector('link[href*="Edu+SA+Beginner"]')) { const fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = 'https://fonts.googleapis.com/css2?family=Edu+SA+Beginner:wght@400;500&display=swap'; document.head.append(fl); }
  // end-options builds the section (head, score, cards) inside main.js's start-up; the moment it has, this rebuilds it,
  // in the same turn, before hl-options sets the headlines
  const v = document.getElementById('voices');
  if (v) { const mo = new MutationObserver(() => { if (v.querySelector('.vo-head') || v.querySelector('.quotes .gx-card')) { mo.disconnect(); mount(); } }); mo.observe(v, { childList: true, subtree: true }); }
  if (SHOOT) {
    const hook = () => { const fr = window.lsk_frame; if (!fr) { setTimeout(hook, 15); return; } window.lsk_frame = (T, s) => { const res = fr(T, s); tick(T); return res; }; };
    hook();
  } else {
    const loop = (now) => { tick(now / 1000); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
}

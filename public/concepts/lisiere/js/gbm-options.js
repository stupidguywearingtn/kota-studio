const _dbg = {};   // Kota : anciens outils de mise au point, gardés en local (aucun crochet global)
// Le carnet: motion and interaction for the drawing-office cards (?gb=sheet, the default), behind ?gbm=
// (Sam, Nov 25: keep the cards and "add interactivity and animations"). The six cards stay in the same places at the
// same sizes. Only how they arrive, how they answer a pointer, keyboard focus and a tap, and small reveals inside them.
//   ?gbm=drafted  Drafted: each card is drawn in as it lands. A pen runs round its frame, the title block rules itself
//                 in, the quote rises line by line and the site stamp thumps down with a little ink spread. On hover,
//                 focus or a tap the card lifts, its shadow deepens, the red rule runs out and corner marks tick in.
//   ?gbm=table    Light table: the cards drop onto the table one by one at a slight angle and are squared up. On hover
//                 a card tilts towards the pointer in perspective, with a soft sheen and a shadow that follow it. A tap
//                 on a phone lifts it.
//   ?gbm=turn     Turn over: hover, focus or tap turns a card over in 3D. The back is the site in ink (the owners' plot
//                 in plan), where it is, and a link, Book <site> or Faire construire. A small "Turn" mark sits on each card.
//                 Sam's pick, round one (Nov 25), and the default since round two: ?gbm=now for the plain cards.
//   &gbdemo=1     for the recorder, which has no mouse: once the cards have arrived, a small dot plays a pointer (or a
//                 finger on a phone) over two or three cards, firing the same events a real one would.
// Hooked from js/end-options.js (gbMount and frame). With ?gbm=now nothing here runs and the cards are as they were.
const QS = new URLSearchParams('');
export const KEY = QS.get('gbm') === 'now' ? null : ['drafted', 'table', 'turn'].includes(QS.get('gbm')) ? QS.get('gbm') : 'turn';
const DEMO = !!KEY && QS.get('gbdemo') === '1';
const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3);
const io3 = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const seg = (u, a, d) => clamp((u - a) / d);
const f = (v, n = 2) => v.toFixed(n);
const mk = (cls, tag = 'span', html = '') => { const d = document.createElement(tag); d.className = cls; if (html) d.innerHTML = html; return d; };
// write a style only when it changed, so a card at rest costs nothing
const put = (el, prop, v) => { const m = el.__gbm || (el.__gbm = {}); if (m[prop] === v) return; m[prop] = v; if (prop[0] === '-') el.style.setProperty(prop, v); else el.style[prop] = v; };

let live = false, cards = [], cols = 3, lastT = null, topH = 0, lastY = 0, still = 0, S = null;

// ---- the shared part: state per card, pointer, focus and tap, the arrival clock --------------------------------------
export function mount(quotes) {
  if (!KEY || !quotes || !quotes.length) return false;
  live = true; S = SCORES[KEY];
  document.body.classList.add('gbm', `gbm-${KEY}`);
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/gbm-options.css'; document.head.append(css);
  cards = quotes.map((li, i) => {
    const c = { li, i, card: li.querySelector('.gx-card'), dc: li.querySelector('.gx-dc'), arr: null, over: false, overT: 0, focus: false, tap: false, tapT: -9, press: false,
      cx: 0, cy: 0, sx: 0.5, sy: 0.5, h: 0, v: 0, a: 0, w: 0, ht: 0, r: null };
    const touch = (e) => e.pointerType === 'touch';
    li.addEventListener('pointerenter', (e) => { if (!touch(e)) { c.over = true; c.overT = lastT ?? 0; c.cx = e.clientX; c.cy = e.clientY; } });
    li.addEventListener('pointermove', (e) => { if (!touch(e)) { c.cx = e.clientX; c.cy = e.clientY; } });
    li.addEventListener('pointerleave', (e) => { if (!touch(e)) { c.over = false; c.press = false; } });
    li.addEventListener('pointerdown', (e) => { c.cx = e.clientX; c.cy = e.clientY; if (touch(e)) c.touchDown = performance.now(); else c.press = true; });
    li.addEventListener('pointerup', () => { c.press = false; });
    // a tap (a click straight after a touch) toggles the card, and lets go of any other one; a link on it still works
    li.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('a')) return;
      if (performance.now() - (c.touchDown || -9e9) > 900) return;
      const on = !c.tap; cards.forEach((o) => { o.tap = false; }); c.tap = on; c.tapT = lastT ?? 0;
    });
    // keyboard focus only: a tap focuses the card too, and must not leave it stuck on
    li.addEventListener('focusin', (e) => { if (!e.target.matches(':focus-visible')) return; c.focus = true; S.focus?.(c, true); });
    li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) { c.focus = false; S.focus?.(c, false); } });
    li.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === li) { e.preventDefault(); c.focus = !c.focus; S.focus?.(c, c.focus); } });
    li.tabIndex = 0;
    return c;
  });
  // a touch anywhere else lets go of a tapped card
  document.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && !(e.target.closest && e.target.closest('#voices .quotes li'))) cards.forEach((c) => { c.tap = false; }); }, { passive: true });
  cards.forEach((c) => S.build(c));
  measure(); addEventListener('resize', measure);
  if (document.fonts) document.fonts.ready.then(measure);
  if (DEMO) demoMount();
  return true;
}

function measure() {
  if (!live) return;
  const y0 = cards[0].li.offsetTop;
  cols = Math.max(1, cards.filter((c) => c.li.offsetTop === y0).length);
  cards.forEach((c) => { c.w = c.dc.offsetWidth; c.ht = c.dc.offsetHeight; S.measure?.(c); });
  const tp = document.querySelector('.top'); topH = tp ? tp.getBoundingClientRect().bottom : 0;
}

export function frame(T) {
  if (!live) return false;
  const dt = lastT === null ? 1 / 60 : clamp(T - lastT, 0, 0.1); lastT = T;
  const vh = innerHeight;
  // read everything first, then write
  for (const c of cards) c.r = c.li.getBoundingClientRect();
  still = Math.abs(scrollY - lastY) < 0.5 ? still + dt : 0; lastY = scrollY;
  for (const c of cards) {
    // lands when it comes up the screen, a beat apart along a row; scroll back past it and it lands again
    if (c.arr === null && c.r.top < vh * 0.97) c.arr = T + (c.i % cols) * S.stagger;
    if (c.arr !== null && c.r.top > vh * 1.05) { c.arr = null; c.tap = false; S.reset?.(c); }
    if (c.r.width) { c.px = clamp((c.cx - c.r.left) / c.r.width); c.py = clamp((c.cy - c.r.top) / c.r.height); }
  }
  if (DEMO) demoFrame(T, vh);
  for (const c of cards) {
    const u = c.arr === null ? -1 : RM ? 99 : T - c.arr;
    const hot = (c.over && T - c.overT >= (S.intent || 0)) || c.focus || c.tap;
    const k = RM ? 1 : 1 - Math.exp(-dt * (S.ease || 8));
    c.h += ((hot && u > S.ready ? 1 : 0) - c.h) * k; if (Math.abs(c.h - Math.round(c.h)) < 1e-3) c.h = Math.round(c.h);
    if (c.px !== undefined) { if (c.h < 0.01) { c.sx = c.px; c.sy = c.py; } else { const kp = 1 - Math.exp(-dt * 9); c.sx += (c.px - c.sx) * kp; c.sy += (c.py - c.sy) * kp; } }
    S.draw(c, u, dt, T, hot);
  }
  return true;
}

// ---- 01 Drafted ------------------------------------------------------------------------------------------------------
// the paper lands, then a pen rules the frame inside it (its nib leading), the quote rises a line at a time, the title
// block rules itself in and the site stamp comes down last
const drafted = {
  stagger: 0.14, ready: 0.6, ease: 8,
  build(c) {
    const pen = mk('gbm-pen'); pen.setAttribute('aria-hidden', 'true');
    pen.innerHTML = '<i class="t"></i><i class="r"></i><i class="b"></i><i class="l"></i><b class="gbm-nib"></b>';
    c.dc.append(pen); c.lines = [...pen.querySelectorAll('i')]; c.nib = pen.querySelector('b');
    c.sh = mk('gbm-sh'); c.li.prepend(c.sh);
    const reg = mk('gbm-reg'); reg.setAttribute('aria-hidden', 'true'); reg.innerHTML = '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i>';
    c.card.append(reg); c.regs = [...reg.children];
    c.bq = c.dc.querySelector('blockquote'); c.cite = c.dc.querySelector('cite'); c.stamp = c.dc.querySelector('.gx-tb-site dd');
    // the words, so the quote can rise line by line (inline blocks, the same breaks as before)
    c.bq.innerHTML = c.bq.textContent.split(/(\s+)/).map((w) => (/^\s+$/.test(w) || !w ? w : `<span class="gbm-w">${w}</span>`)).join('');
    c.words = [...c.bq.querySelectorAll('.gbm-w')];
  },
  measure(c) { const tops = [...new Set(c.words.map((w) => w.offsetTop))].sort((a, b) => a - b); c.wl = c.words.map((w) => tops.indexOf(w.offsetTop)); },
  draw(c, u, dt) {
    const { li, card } = c;
    put(li, 'opacity', f(clamp(u / 0.3), 3));
    put(li, 'transform', `translateY(${f((1 - out3(u / 0.7)) * 18, 1)}px)`);
    // the frame: one pen round the inner border, top, right, bottom, left
    const w = c.w - 16, h = c.ht - 16, P = 2 * (w + h), p = io3(seg(u, 0.12, 1.0)), d = p * P;
    const sx = [clamp(d / w), clamp((d - w) / h), clamp((d - w - h) / w), clamp((d - 2 * w - h) / h)];
    c.lines.forEach((l, j) => put(l, 'transform', j % 2 ? `scaleY(${f(sx[j], 4)})` : `scaleX(${f(sx[j], 4)})`));
    const nx = d < w ? d : d < w + h ? w : d < 2 * w + h ? w - (d - w - h) : 0, ny = d < w ? 0 : d < w + h ? d - w : d < 2 * w + h ? h : h - (d - 2 * w - h);
    put(c.nib, 'transform', `translate(${f(nx, 1)}px, ${f(ny, 1)}px)`); put(c.nib, 'opacity', p > 0 && p < 1 ? '1' : f(clamp(1 - (u - 1.12) / 0.2) * (p > 0 ? 1 : 0), 3));
    // the quote, a line at a time
    c.words.forEach((wd, j) => { const k = out3(seg(u, 0.3 + c.wl[j] * 0.12, 0.6)); put(wd, 'transform', k >= 1 ? 'none' : `translateY(${f((1 - k) * 0.55, 3)}em)`); put(wd, 'opacity', f(k, 3)); });
    put(c.cite, 'opacity', f(out3(seg(u, 0.75, 0.45)), 3));
    // the title block's rules, then the stamp
    put(li, '--tb', f(out3(seg(u, 0.85, 0.5)), 3)); put(li, '--tv', f(out3(seg(u, 1.05, 0.35)), 3));
    const t0 = 1.3, s = u < t0 ? 0 : u < t0 + 0.14 ? (u - t0) / 0.14 : 1, imp = u - t0 - 0.14;
    put(c.stamp, 'opacity', f(clamp((u - t0) / 0.06), 3));
    put(c.stamp, 'transform', s >= 1 ? 'none' : `scale(${f(1.7 - 0.7 * s * s, 3)})`);
    const ink = imp < 0 ? 0 : Math.exp(-imp * 5.5), ring = imp < 0 ? 0 : out3(imp / 0.5);
    put(c.stamp, 'boxShadow', ink < 0.01 ? 'none' : `0 0 0 ${f(ring * 5, 2)}px rgba(200, 55, 45, ${f(0.32 * ink, 3)}), 0 0 ${f(2 + ring * 6, 2)}px rgba(200, 55, 45, ${f(0.25 * ink, 3)})`);
    put(c.stamp, 'backgroundColor', ink < 0.01 ? 'transparent' : `rgba(200, 55, 45, ${f(0.16 * ink, 3)})`);
    // the red rule draws in, then runs out on hover
    put(li, '--rule', f(out3(seg(u, 0.2, 0.45)) * (1 + 1.6 * c.h), 3));
    // hover, focus or tap: a lift, a deeper shadow, the corner marks
    const dip = imp > 0 && imp < 0.2 ? Math.sin((imp / 0.2) * Math.PI) * 1.4 : 0;
    put(card, 'transform', `translateY(${f(dip - 5 * c.h, 2)}px)`);
    put(c.sh, 'opacity', f(c.h * clamp(u / 0.3), 3));
    put(c.sh, 'transform', `translateY(${f(-5 * c.h, 2)}px)`);
    c.regs.forEach((g, j) => { put(g, 'opacity', f(c.h, 3)); put(g, 'transform', `translate(${f((j % 2 ? -1 : 1) * (1 - c.h) * 5, 2)}px, ${f((j < 2 ? 1 : -1) * (1 - c.h) * 5, 2)}px)`); });
  },
  demo: {
    desk: [[0, { vp: [0.6, 1.04] }], [0.9, { c: 0, at: [0.55, 0.42] }], [1.9, { c: 0, at: [0.74, 0.6] }], [2.8, { c: 1, at: [0.42, 0.5] }], [3.7, { c: 1, at: [0.62, 0.34] }],
      [4.6, { c: 4, at: [0.48, 0.56] }], [5.6, { c: 4, at: [0.32, 0.44] }], [6.5, { vp: [0.5, 1.04] }]],
    phone: [[0, { vp: [0.8, 1.04] }], [0.8, { c: 0, at: [0.62, 0.5] }, 'tap'], [2.2, { c: 0, at: [0.62, 0.5] }], [2.9, { c: 1, at: [0.4, 0.5] }, 'tap'], [4.3, { c: 1, at: [0.4, 0.5] }, 'tap'],
      [5.4, { c: 1, at: [0.4, 0.5] }], [6.2, { vp: [0.8, 1.04] }]],
  },
};

// ---- 02 Light table --------------------------------------------------------------------------------------------------
// a card is let go above the table at a slight angle, its shadow wide and soft; it lands, the shadow closes in, and a
// moment later it is squared up. Under the pointer it tips towards it, lit by a sheen that follows
const ANG = [-2.6, 1.9, -1.4, 2.8, -2.1, 1.5], DX = [-7, 5, -4, 6, -5, 4];
const table = {
  stagger: 0.2, ready: 1.2, ease: 7,
  build(c) {
    c.sh = mk('gbm-sh'); c.li.prepend(c.sh);
    // the sheen lies on the paper under the ink, so the words stay crisp
    c.sheen = mk('gbm-sheen'); c.sheen.setAttribute('aria-hidden', 'true'); c.dc.prepend(c.sheen);
  },
  draw(c, u, dt, T) {
    const { li, card, i } = c;
    const fall = io3(u / 0.62), land = 1 - fall, sq = io3(seg(u, 0.78, 0.8));
    const rot = ANG[i] * (land + 0.55 * fall * (1 - sq)), dx = DX[i] * (land * 1.4 + fall * (1 - sq)) * 0.7;
    put(li, 'opacity', f(clamp(u / 0.18), 3));
    put(li, 'transform', u >= 1.6 ? 'none' : `translate(${f(dx, 2)}px, ${f(-34 * land, 2)}px) rotate(${f(rot, 3)}deg) scale(${f(1 + 0.075 * land, 4)})`);
    put(li, '--tb', f(out3(seg(u, 0.7, 0.6)), 3));
    // the tilt: towards the pointer (a tap tilts towards the finger, then lets the card lie flat, still lifted)
    const touchy = c.tap && !c.over && !c.focus, tilt = RM ? 0 : c.h * (touchy ? Math.exp(-(T - c.tapT) * 2.2) : c.focus && !c.over ? 0.35 : 1);
    const px = c.sx - 0.5, py = c.sy - 0.5, rx = py * 2 * 6.5 * tilt, ry = -px * 2 * 6.5 * tilt;
    const press = c.press ? 1 : 0; c.p = (c.p || 0) + (press - (c.p || 0)) * (1 - Math.exp(-dt * 14));
    put(card, 'transform', c.h < 1e-3 && c.p < 1e-3 ? 'none' : `translateY(${f(-4 * c.h + 2 * c.p, 2)}px) rotateX(${f(rx, 3)}deg) rotateY(${f(ry, 3)}deg) scale(${f(1 + 0.02 * c.h - 0.012 * c.p, 4)})`);
    // the shadow: wide and faint while it falls, close once it lies, and on hover thrown away from the raised corner
    const hs = c.h * (1 - 0.6 * c.p);
    put(c.sh, 'opacity', f(clamp(0.85 * land * clamp(u / 0.15) + hs), 3));
    put(c.sh, 'transform', `translate(${f(-px * 18 * tilt + dx * 0.6, 2)}px, ${f(26 * land + 6 * hs - py * 10 * tilt, 2)}px) scale(${f(1 + 0.08 * land + 0.02 * hs, 4)})`);
    // the sheen: a soft light where the pointer is, a little shade on the far side
    const shn = touchy ? tilt : c.h;
    if (shn < 2e-3) put(c.sheen, 'opacity', '0');
    else {
      put(c.sheen, 'opacity', f(shn, 3));
      const ang = Math.atan2(py, px) * 180 / Math.PI + 90;
      put(c.sheen, 'background', `radial-gradient(circle at ${f(c.sx * 100, 1)}% ${f(c.sy * 100, 1)}%, rgba(255, 254, 250, .95), rgba(255, 254, 250, 0) 48%), linear-gradient(${f(ang, 1)}deg, rgba(60, 46, 30, 0) 30%, rgba(60, 46, 30, ${f(0.11 * tilt, 3)}))`);
    }
  },
  demo: {
    desk: [[0, { vp: [0.66, 1.04] }], [0.9, { c: 1, at: [0.2, 0.28] }], [1.7, { c: 1, at: [0.82, 0.26] }], [2.4, { c: 1, at: [0.8, 0.8] }], [3.1, { c: 1, at: [0.22, 0.76] }],
      [4.0, { c: 3, at: [0.8, 0.25] }], [5.0, { c: 3, at: [0.24, 0.76] }], [5.9, { c: 5, at: [0.5, 0.45] }], [6.2, { c: 5, at: [0.5, 0.45] }, 'press'], [7.0, { c: 5, at: [0.62, 0.6] }], [7.9, { vp: [0.6, 1.04] }]],
    phone: [[0, { vp: [0.8, 1.04] }], [0.8, { c: 0, at: [0.78, 0.3] }, 'tap'], [2.4, { c: 0, at: [0.78, 0.3] }], [3.0, { c: 1, at: [0.25, 0.68] }, 'tap'], [4.6, { c: 1, at: [0.25, 0.68] }, 'tap'],
      [5.6, { c: 1, at: [0.25, 0.68] }], [6.4, { vp: [0.8, 1.04] }]],
  },
};

// ---- 03 Turn over (the default since round two) -----------------------------------------------------------------------
// Round two (Sam, Nov 25: "at first glance it just feels like data... each card can be a little different, so that at the
// first scan, even without reading, each one has its own identity... the turn-over drawing... can be more premium. Use the
// same concept and enhance the hand drawing"). Like the sheets of one set: each front has its own paper, a stamp of its
// own shape and a small ink drawing of its site that draws itself in as the card lands. The back is a pen-and-ink drawing
// of the site and its cabin, drawn in as the card turns: the outlines first, then the hatching, the stipple, the details.

// -- ink: a pen that draws like a hand. Every line is a few points with a slow wobble and a little overshoot at its ends,
// outlines get a second lighter pass, shade is hatched and cross-hatched, ground is stippled. Seeded, so a card always
// gets the same drawing. The strokes of a layer are drawn in small batches one after another (Chrome restarts a dash at
// every subpath, so one path per batch grows its strokes together), which keeps it to a few dozen paths a drawing.
const INK = [
  // layer, pen width, ink, start (s), length (s), strokes per batch at least, masked by what stands in front
  ['far', 0.7, 0.55, 0.0, 0.8, 3, 1],
  ['farm', 0.95, 0.7, 0.1, 0.8, 2, 1],
  ['ground', 1.05, 0.9, 0.05, 0.55, 2],
  ['out', 1.45, 1, 0.08, 0.85, 3],
  ['out2', 0.55, 0.45, 0.4, 0.7, 4],
  ['mid', 0.75, 0.9, 0.45, 0.8, 6],
  ['farhat', 0.42, 0.5, 0.7, 0.75, 8, 1],
  ['hat', 0.5, 0.8, 0.78, 0.82, 7],
  ['xhat', 0.42, 0.72, 1.1, 0.7, 7],
  ['dots', 0.95, 0.7, 1.32, 0.6, 30],
  ['fine', 0.5, 0.85, 1.45, 0.5, 4],
  ['red', 0.8, 0.95, 1.62, 0.48, 3],
];
const INK_END = 2.12;
function pen(seed) {
  let s = (seed * 9301 + 49297) % 2147483647 || 7;
  const R = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646, J = (a) => (R() - 0.5) * 2 * a;
  const L = {}, occ = [], P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const add = (k, d, len, x) => { (L[k] || (L[k] = [])).push([d, len, x]); };
  // a hand line through points: a slow wobble along each run, a little overshoot at the ends
  const hand = (pts, wob, over, step) => {
    pts = pts.map((p) => p.slice());
    if (over && pts.length > 1) {
      const ext = (a, b, o) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [b[0] + (b[0] - a[0]) / l * o, b[1] + (b[1] - a[1]) / l * o]; };
      pts[0] = ext(pts[1], pts[0], over * (0.3 + R() * 0.9)); pts[pts.length - 1] = ext(pts[pts.length - 2], pts[pts.length - 1], over * (0.3 + R() * 0.9));
    }
    let d = 'M' + P(pts[0][0], pts[0][1]), len = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1e-3, nx = -dy / l, ny = dx / l;
      const n = Math.max(1, Math.round(l / step)), ph = R() * 6.283, fr = 0.7 + R() * 1.3;
      for (let k = 1; k <= n; k++) { const t = k / n, off = k === n ? 0 : (Math.sin(ph + t * fr * Math.PI) * wob + J(wob * 0.35)) * Math.sin(Math.PI * t); d += 'L' + P(x1 + dx * t + nx * off, y1 + dy * t + ny * off); }
      len += l;
    }
    return [d, len + over * 2];
  };
  const line = (k, pts, o = {}) => {
    const wob = o.wob ?? 0.45, over = o.over ?? 0, step = o.step ?? 9, [d, len] = hand(pts, wob, over, step);
    add(k, d, len, Math.min(pts[0][0], pts[pts.length - 1][0]));
    if (k === 'out' && !o.once) { const [d2, l2] = hand(pts.map(([x, y]) => [x + J(0.4), y + J(0.4)]), wob * 1.5, over * 0.5, step); add('out2', d2, l2, pts[0][0]); }
  };
  const curve = (k, fn, n, o = {}) => line(k, Array.from({ length: n + 1 }, (_, i) => fn(i / n)), { step: 99, wob: 0.12, ...o });
  // hatching inside a polygon: near-parallel strokes, ragged ends, back and forth like a hand
  const hatch = (k, poly, ang, gap, o = {}) => {
    const a = ang * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), rp = poly.map(([x, y]) => [x * ca + y * sa, -x * sa + y * ca]);
    const ys = rp.map((p) => p[1]), y1 = Math.max(...ys); let flip = false;
    for (let y = Math.min(...ys) + gap * (0.35 + 0.3 * R()); y < y1; y += gap * (0.8 + 0.4 * R())) {
      const xs = [];
      for (let i = 0; i < rp.length; i++) { const [ax, ay] = rp[i], [bx, by] = rp[(i + 1) % rp.length]; if ((ay <= y && by > y) || (by <= y && ay > y)) xs.push(ax + (y - ay) / (by - ay) * (bx - ax)); }
      xs.sort((p, q) => p - q);
      for (let m = 0; m + 1 < xs.length; m += 2) {
        const rg = o.rag ?? 0.35, xa = xs[m] + gap * rg * R(), xb = xs[m + 1] - gap * rg * R();
        if (xb - xa < 0.8 || (o.skip && R() < o.skip)) continue;
        const ya = y + J(gap * 0.12), yb = y + J(gap * 0.12);
        const pts = (flip ? [[xb, yb], [xa, ya]] : [[xa, ya], [xb, yb]]).map(([x, yy]) => [x * ca - yy * sa, x * sa + yy * ca]);
        flip = !flip; line(k, pts, { wob: o.wob ?? 0.2, step: 18 });
      }
    }
  };
  const dots = (k, n, gen) => { for (let i = 0; i < n; i++) { const p = gen(); if (p) add(k, `M${P(p[0], p[1])}h.35`, 0.35, p[0]); } };
  // a scribbled mound, the way a pen draws moss, low shrubs or a treetop in plan
  const coil = (k, x, y, len, r, hgt = 1) => {
    const n = Math.max(2, Math.round(len / (r * 1.3))), pts = [];
    for (let i = 0; i <= n * 7; i++) { const th = i / 7 * Math.PI * 2, t = i / (n * 7); pts.push([x + t * len - Math.cos(th) * r * 0.7, y - Math.abs(Math.sin(th / 2)) * r * hgt * (0.75 + 0.5 * R())]); }
    line(k, pts, { wob: 0.1, step: 99 });
  };
  const ring = (k, cx, cy, r) => { const ph = R() * 6.28, pts = []; for (let i = 0; i <= 26; i++) { const th = i / 24 * Math.PI * 2 + ph, rr = r * (1 + J(0.025)); pts.push([cx + Math.cos(th) * rr, cy + Math.sin(th) * rr]); } line(k, pts, { wob: 0.05, step: 99 }); };
  const crown = (k, cx, cy, r) => {
    const ph = R() * 6.28, nb = Math.max(7, Math.round(r * 1.1)), pts = [];
    for (let i = 0; i <= nb * 6; i++) { const th = i / (nb * 6) * Math.PI * 2 + ph, rr = r * (0.9 + 0.13 * Math.abs(Math.sin(th * nb / 2)) + J(0.02)); pts.push([cx + Math.cos(th) * rr, cy + Math.sin(th) * rr]); }
    line(k, pts, { wob: 0.05, step: 99 });
    for (let i = 0; i < 5; i++) { const th = ph + i * 1.26 + J(0.2), r1 = r * (0.5 + R() * 0.25); line('hat', [[cx, cy], [cx + Math.cos(th) * r1, cy + Math.sin(th) * r1]], { wob: 0.1, step: 99 }); }
    const sh = Array.from({ length: 9 }, (_, i) => { const th = -0.5 + i / 8 * 2.4; return [cx + Math.cos(th) * r * 0.95, cy + Math.sin(th) * r * 0.95]; }).concat(Array.from({ length: 9 }, (_, i) => { const th = 1.9 - i / 8 * 2.4; return [cx + 2.2 + Math.cos(th) * r * 0.95, cy + 2.2 + Math.sin(th) * r * 0.95]; }));
    hatch('xhat', sh, 45, 1.1, { rag: 0.2 });
  };
  // a conifer the way a hand draws one: a trunk, tiers of drooping branches with needles hanging off them, the side
  // away from the light hatched darker
  const pine = (x, y, h, o = {}) => {
    const w = h * (o.w ?? 0.3), far = !!o.far, kB = far ? 'far' : 'mid', kN = far ? 'farhat' : 'hat';
    line(far ? 'far' : 'out', [[x + J(0.4), y + 1], [x + J(0.3), y - h * 0.22]], { wob: 0.2, once: true });
    line(kB, [[x, y - h * 0.2], [x + J(0.4), y - h]], { wob: 0.25, step: 99 });
    const n = Math.max(4, Math.round(h / (o.sparse ? 6.5 : far ? 6.5 : 5)));
    for (let i = 0; i < n; i++) {
      const t = (i + 1) / n, yk = y - h * 0.94 + t * h * 0.76, wk = w * (0.1 + 0.9 * Math.pow(t, 0.85)) * (0.75 + 0.5 * R());
      for (const sd of [-1, 1]) {
        const ex = x + sd * wk, ey = yk + 1.4 + wk * (o.sparse ? 0.32 : 0.2) + J(0.7);
        curve(kB, (u) => [x + sd * wk * u, yk - 0.5 + (ey - yk + 0.5) * u * u + J(0.15)], 3);
        if (far) continue;
        const nn = Math.max(1, Math.round(wk / (o.sparse ? 3.4 : 3.1)));
        for (let m = 0; m < nn; m++) { const u = (m + 0.6 + R() * 0.4) / (nn + 0.6), nx = x + sd * wk * u, ny = yk - 0.5 + (ey - yk + 0.5) * u * u; line(kN, [[nx, ny], [nx + sd * J(0.8), ny + 1.6 + R() * 1.8]], { wob: 0.1, step: 99 }); }
        if (sd > 0 && !o.sparse) { const m2 = 1 + (R() * 2 | 0); for (let m = 0; m < m2; m++) { const u = 0.25 + R() * 0.55, nx = x + wk * u, ny = yk + (ey - yk) * u * u; line('xhat', [[nx - 1.5, ny + 0.6], [nx + 1.4, ny + 2.8]], { wob: 0.1, step: 99 }); } }
      }
    }
  };
  // the cabin, a Lisière with a glass gable, seen from the front left: the floor at x, y and the ground G below it
  const cabin = (x, y, s = 1, o = {}) => {
    const T = ([px, py]) => [x + px * s, y + py * s], A = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
    const D = [36, -12], G = o.g ?? 8, FL = [-20, 0], FR = [20, 0], EL = [-20, -26], ER = [20, -26], BR = A(FR, D), BER = A(ER, D);
    const Fo = [-3.2, 1.1], RL = A([-26, -19.7], Fo), RR = A([26, -19.7], Fo), AP = A([0, -49.5], Fo), AP3 = A(AP, D, 1.06), RR3 = A(RR, D, 1.06);
    const RLb = A(RL, [0, 2.4]), RRb = A(RR, [0, 2.4]), APb = A(AP, [0, 2.8]);
    occ.push([[-50, G + 4], [-40, 3], RL, AP, AP3, RR3, A(BR, [0, G]), [FR[0], G], [-50, G + 4]].map(T));
    // the frame of it: corners, floor line, the roof's fascia, ridge and eave
    line('out', [FL, EL].map(T), { over: 1.1 }); line('out', [FR, ER].map(T), { over: 1.1 }); line('out', [BR, BER].map(T), { over: 0.9 });
    line('out', [FL, FR, BR].map(T), { over: 1.4 });
    line('out', [RL, AP, RR].map(T), { over: 1.8 }); line('mid', [RLb, APb, RRb].map(T), { wob: 0.3 });
    line('out', [AP, AP3].map(T), { over: 1.4 }); line('out', [RR, RR3].map(T), { over: 1.4 }); line('out', [AP3, RR3].map(T), { over: 0.8, once: true });
    line('mid', [RRb, A(RRb, D, 1.06)].map(T), { wob: 0.3 }); line('mid', [RLb, RL].map(T), { wob: 0.1 }); line('mid', [RRb, RR].map(T), { wob: 0.1 });
    // standing seams down the roof
    for (let k = 0.08; k < 1.04; k += 0.075) line('hat', [A(AP, D, k), A(RR, D, k)].map(T), { wob: 0.25, step: 40 });
    // the glass gable: its frame, mullions, a transom, warm light in the lower panes and sky caught in the upper ones
    const g = [[-16, -2], [16, -2], [16, -24], [0, -42.5], [-16, -24], [-16, -2]];
    line('mid', g.map(T), { wob: 0.25 });
    for (const mx of [-8, 0, 8]) line('mid', [[mx, -2], [mx, -42.5 + Math.abs(mx) * 18.5 / 16]].map(T), { wob: 0.2, step: 40 });
    line('mid', [[-16, -13], [16, -13]].map(T), { wob: 0.2 });
    hatch('red', [[-15, -3], [15, -3], [15, -12], [-15, -12]].map(T), 64, 2.1 * s, { rag: 0.5, skip: 0.15 });
    for (const [gx, gy] of [[-13, -15], [-11, -17], [3, -27], [5, -29.5]]) line('fine', [[gx, gy], [gx + 4, gy - 5]].map(T), { wob: 0.1 });
    // the side wall, in shade: boards, a light cross-hatch over them, darker under the eave
    const side = [FR, BR, BER, ER];
    hatch('hat', side.map(T), 90, 2.5 * s, { rag: 0.12 }); hatch('xhat', side.map(T), 22, 3.4 * s, { rag: 0.4 });
    hatch('xhat', [ER, BER, A(BER, [0, 6.5]), A(ER, [0, 6.5])].map(T), -38, 1.5 * s);
    // the dark under the floor, between the piers
    const under = [FL, FR, BR, A(BR, [0, G]), [FR[0], G], [FL[0], G]];
    hatch('xhat', under.map(T), 6, 1.3 * s, { rag: 0.2 }); hatch('hat', under.map(T), -58, 1.7 * s, { rag: 0.2 });
    for (const p of [FL, FR, BR, [0, 0], A(FR, D, 0.5)]) line('mid', [p, [p[0], p[1] + G]].map(T), { wob: 0.2 });
    // the deck in front: its edge, boards, posts and steps down to the ground
    const d1 = [-30, 0], d2 = [22, 0], d3 = [14, 3.6], d4 = [-38, 3.6];
    line('out', [d4, d3].map(T), { over: 1.2 }); line('mid', [A(d4, [0, 2.2]), A(d3, [0, 2.2])].map(T)); line('mid', [d4, d1].map(T)); line('mid', [d3, d2].map(T));
    for (let k = 1; k < 4; k++) { const t = k / 4; line('hat', [[d1[0] + (d4[0] - d1[0]) * t, d1[1] + (d4[1] - d1[1]) * t], [d2[0] + (d3[0] - d2[0]) * t, d2[1] + (d3[1] - d2[1]) * t]].map(T), { wob: 0.15, step: 30 }); }
    for (const px of [-34, -12, 10]) line('mid', [[px, 5.8], [px, G + 3.6]].map(T), { wob: 0.15 });
    line('mid', [[-38, 3.6], [-44, 3.6], [-44, 6.8], [-50, 6.8], [-50, G + 3.8]].map(T), { wob: 0.15 });
    // a stovepipe and a thread of smoke
    const sp = A(A(AP, D, 0.62), [(RR[0] - AP[0]) * 0.2, (RR[1] - AP[1]) * 0.2]);
    line('mid', [sp, A(sp, [0, -9])].map(T), { wob: 0.1 }); line('mid', [A(sp, [2.6, 0.9]), A(sp, [2.6, -8.7])].map(T), { wob: 0.1 }); line('mid', [A(sp, [-0.9, -9.1]), A(sp, [3.5, -8.8])].map(T), { wob: 0.1 });
    curve('fine', (t) => T([sp[0] + 1.3 + Math.sin(t * 6) * 2.4 * t + t * 15, sp[1] - 11 - t * 17]), 12);
    // the shadow it throws on the ground, to the right
    hatch('xhat', [[FR[0], G], A(BR, [0, G]), A(BR, [24, G + 4.5]), [FR[0] + 28, G + 6]].map(T), 3, 1.6 * s, { rag: 0.7 });
    return { gx: (px) => x + px * s, gy: y + G * s };
  };
  const ground = (x0, x1, y, o = {}) => { let x = x0; while (x < x1) { const l = 14 + R() * 36, e = Math.min(x + l, x1); line('ground', [[x, y + J(0.6)], [(x + e) / 2, y + J(o.roll ?? 0.8)], [e, y + J(0.6)]], { wob: 0.3, step: 99 }); x = e + 2 + R() * 4; } };
  const stipple = (x0, x1, y, depth, n) => dots('dots', n, () => { const x = x0 + R() * (x1 - x0), d = Math.pow(R(), 2.2) * depth; return [x, y + 1.5 + d]; });
  const water = (x0, x1, y0, y1) => { for (let y = y0; y < y1; y += 2 + R() * 1.7) { let x = x0 + R() * 6; while (x < x1) { const l = 5 + R() * (12 + (y - y0) * 1.2); if (R() > 0.2) line('hat', [[x, y], [Math.min(x + l, x1), y + J(0.25)]], { wob: 0.15, step: 40 }); x += l + 3 + R() * 7; } } };
  const tuft = (x, y, h, k = 'fine') => { const n = 4 + (R() * 3 | 0); for (let i = 0; i < n; i++) { const a = -0.85 + 1.7 * i / (n - 1) + J(0.12), hh = h * (0.65 + 0.45 * R()), tx = x + Math.sin(a) * hh * 0.7, ty = y - Math.cos(a) * hh; curve(k, (t) => [x + (tx - x) * t + Math.sin(a) * hh * 0.25 * t * t, y + (ty - y) * t], 4); } };
  const bird = (x, y, w = 3) => line('fine', [[x - w, y], [x - w / 2, y - w * 0.45], [x, y], [x + w / 2, y - w * 0.45], [x + w, y]], { wob: 0.05, step: 99 });
  // a ridge line, its slopes away from the light hatched, the tops left white for snow
  const peaks = (pts, kO = 'far', kH = 'farhat') => {
    line(kO, pts, { wob: 0.45, over: 1, step: 7 });
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]]; if (b[1] <= a[1]) continue;
      const k0 = 0.28, s0 = [a[0] + (b[0] - a[0]) * k0, a[1] + (b[1] - a[1]) * k0], base = b[1] + 4;
      hatch(kH, [s0, b, [b[0] - 2, base], [s0[0] + 3, base]], -58, 1.35, { rag: 0.5 });
      if (b[1] - a[1] > 14) { hatch(kH, [[s0[0] + (b[0] - s0[0]) * 0.35, s0[1] + (b[1] - s0[1]) * 0.35], b, [b[0] - 2, base]], 20, 1.8, { rag: 0.5 }); line(kO === 'out' ? 'hat' : kO, [[a[0] + (b[0] - a[0]) * 0.12 - 2, a[1] + (b[1] - a[1]) * 0.12 + 3], [a[0] + (b[0] - a[0]) * 0.2, a[1] + (b[1] - a[1]) * 0.2 + 5.5]], { wob: 0.1, step: 99 }); }
    }
  };
  // a plot in plan: contours, the boundary as a dash-dot line, trees as crowns, a drive, north, a scale
  const plot = (o) => {
    // one hill, so the rings share a shape and never cross: each a little rounder and further out than the last
    const ph = R() * 6.28, ph2 = R() * 6.28;
    for (let k = 0; k < o.rings; k++) {
      const r = o.r0 + k * o.gap, pts = [], q = R() * 6.28;
      for (let i = 0; i <= 56; i++) { const th = i / 56 * Math.PI * 2, m = 1 + (0.17 - k * 0.008) * Math.sin(2 * th + ph) + 0.07 * Math.sin(3 * th + ph2) + 0.025 * Math.sin(5 * th + q); pts.push([o.cx + k * 1.6 + Math.cos(th) * r * m * 1.3, o.cy + Math.sin(th) * r * m * 0.66]); }
      line(k % 3 === 2 ? 'farm' : 'far', pts, { wob: 0.25, step: 99 });
    }
    const B = o.bound; for (let i = 0; i < B.length; i++) { const [a, b] = [B[i], B[(i + 1) % B.length]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let u = 0; u < l; u += 12) { const t0 = u / l, t1 = Math.min(1, (u + 7.5) / l), tm = Math.min(1, (u + 9.7) / l); line('mid', [[a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1]], { wob: 0.1, step: 99 }); if (tm < 1) dots('fine', 1, () => [a[0] + (b[0] - a[0]) * tm, a[1] + (b[1] - a[1]) * tm]); } }
    // in plan the contours stop at what stands on them: the trees, the cabin, the north mark
    const disc = (cx, cy, r) => Array.from({ length: 14 }, (_, i) => [cx + Math.cos(i / 14 * 6.283) * r, cy + Math.sin(i / 14 * 6.283) * r]);
    for (const [tx, ty, tr] of o.trees) { crown('mid', tx, ty, tr); dots('dots', 1, () => [tx, ty]); occ.push(disc(tx, ty, tr * 1.12)); }
    occ.push(disc(o.north[0], o.north[1], 8.5));
    curve('mid', (t) => [o.drive[0][0] + (o.drive[1][0] - o.drive[0][0]) * t, o.drive[0][1] + (o.drive[1][1] - o.drive[0][1]) * t + Math.sin(t * Math.PI) * 6], 8);
    curve('mid', (t) => [o.drive[0][0] + 5 + (o.drive[1][0] - o.drive[0][0] + 1) * t, o.drive[0][1] + (o.drive[1][1] - o.drive[0][1]) * t + Math.sin(t * Math.PI) * 6 + 2], 8);
    // the cabin's footprint in red, its ridge dashed, the deck hatched
    const { fx, fy, fw, fh, fa } = o, ca = Math.cos(fa), sa = Math.sin(fa), Q = (u, v) => [fx + u * ca - v * sa, fy + u * sa + v * ca];
    occ.push([Q(-fw / 2 - 1.5, -fh / 2 - 1.5), Q(fw / 2 + 1.5, -fh / 2 - 1.5), Q(fw / 2 + 1.5, fh / 2 + 10.5), Q(-fw / 2 - 1.5, fh / 2 + 10.5)]);
    line('red', [Q(-fw / 2, -fh / 2), Q(fw / 2, -fh / 2), Q(fw / 2, fh / 2), Q(-fw / 2, fh / 2), Q(-fw / 2, -fh / 2)], { wob: 0.2, over: 1.6 });
    for (let u = -fw / 2 + 2; u < fw / 2 - 2; u += 7) line('red', [Q(u, 0), Q(Math.min(u + 4, fw / 2 - 2), 0)], { wob: 0.05, step: 99 });
    hatch('red', [Q(-fw / 2, -fh / 2), Q(fw / 2, -fh / 2), Q(fw / 2, fh / 2), Q(-fw / 2, fh / 2)], 45 + fa * 57.3, 4.4, { rag: 0.3, skip: 0.25 });
    hatch('xhat', [Q(-fw / 2, fh / 2), Q(-fw / 2 + fw * 0.6, fh / 2), Q(-fw / 2 + fw * 0.6, fh / 2 + 9), Q(-fw / 2, fh / 2 + 9)], fa * 57.3, 1.6);
    line('mid', [Q(-fw / 2, fh / 2 + 9), Q(-fw / 2 + fw * 0.6, fh / 2 + 9), Q(-fw / 2 + fw * 0.6, fh / 2)], { wob: 0.15 });
    // north: a circle, an arrow half inked, an N
    const [nx, ny] = o.north; ring('mid', nx, ny, 7);
    line('out', [[nx, ny + 8], [nx, ny - 9]], { wob: 0.1, once: true }); line('out', [[nx - 3.2, ny - 3], [nx, ny - 9], [nx + 3.2, ny - 3]], { wob: 0.1, once: true });
    hatch('xhat', [[nx, ny - 8], [nx + 3, ny - 3.4], [nx, ny - 4.5]], 80, 0.8);
    line('mid', [[nx - 2.2, ny - 11], [nx - 2.2, ny - 16.5], [nx + 2.2, ny - 11], [nx + 2.2, ny - 16.5]], { wob: 0.05, step: 99 });
    // a scale bar, blocks inked in alternately
    const [sx, sy] = o.scale; line('mid', [[sx, sy], [sx + 48, sy]], { wob: 0.1 }); line('mid', [[sx, sy + 3], [sx + 48, sy + 3]], { wob: 0.1 });
    for (const u of [0, 12, 24, 48]) line('mid', [[sx + u, sy - 1], [sx + u, sy + 4]], { wob: 0.05, step: 99 });
    hatch('xhat', [[sx, sy], [sx + 12, sy], [sx + 12, sy + 3], [sx, sy + 3]], 0, 0.7, { rag: 0 }); hatch('xhat', [[sx + 24, sy], [sx + 48, sy], [sx + 48, sy + 3], [sx + 24, sy + 3]], 0, 0.7, { rag: 0 });
  };
  return { R, J, L, occ, line, curve, hatch, dots, coil, crown, pine, cabin, ground, stipple, water, tuft, bird, peaks, plot };
}

// the six scenes (the backs, 320 by 110) and their vignettes (the fronts, 150 by 60)
const SCENE = {
  forest(p) {
    const c = p.cabin(150, 86, 1);
    for (const [x, h] of [[118, 54], [196, 60], [214, 44]]) p.pine(x, 92, h, { far: true });
    p.ground(2, 318, 95); p.stipple(4, 316, 95, 11, 190);
    for (const [x, h] of [[30, 66], [56, 84], [84, 58], [248, 74], [276, 90], [302, 62]]) p.pine(x, 95, h);
    for (const [x, l] of [[8, 16], [70, 20], [100, 12], [232, 14], [288, 18]]) p.coil('fine', x, 96, l, 2.2, 0.9);
    p.line('mid', [[c.gx(-50), c.gy + 3.8], [c.gx(-64), 108]], { wob: 0.3 }); p.line('mid', [[c.gx(-44), c.gy + 3.8], [c.gx(-50), 108]], { wob: 0.3 });
  },
  lake(p) {
    p.curve('far', (t) => [176 + t * 144, 64 + Math.sin(t * 7) * 1.6 - t * 3], 16);
    for (const x of [190, 199, 214, 238, 252, 281, 300]) p.pine(x, 64 - (x - 176) / 48, 9 + p.R() * 8, { far: true, w: 0.26 });
    const c = p.cabin(92, 80, 1);
    p.ground(2, 150, 89); p.curve('ground', (t) => [150 + t * 34, 89 + t * t * 5], 6); p.stipple(4, 170, 89, 10, 150);
    p.line('out', [[150, 94], [320, 94]], { wob: 0.35, over: 0, once: true });
    p.water(182, 318, 97, 110); p.water(240, 318, 70, 80);
    p.line('out', [[156, 86], [266, 86]], { wob: 0.2, over: 1 }); p.line('mid', [[160, 88.4], [266, 88.4]], { wob: 0.2 });
    for (let x = 162; x < 266; x += 3.4) p.line('hat', [[x, 86.2], [x - 0.6, 88.2]], { wob: 0.05, step: 99 });
    for (const x of [172, 196, 220, 244, 264]) { p.line('mid', [[x, 88.4], [x, 97]], { wob: 0.15 }); for (let y = 99; y < 108; y += 3) p.line('fine', [[x + p.J(0.6), y], [x + p.J(0.6), y + 1.6]], { wob: 0.05, step: 99 }); }
    p.curve('mid', (t) => [228 + t * 26, 99.5 + Math.sin(t * Math.PI) * 3.2], 8); p.line('mid', [[228, 99.5], [254, 99.5]], { wob: 0.15 });
    for (const [x, h] of [[24, 70], [50, 56]]) p.pine(x, 89, h);
    p.coil('fine', 62, 90, 14, 2); p.tuft(146, 90, 6); p.tuft(158, 92, 5);
    p.bird(212, 30); p.bird(222, 26, 2.4);
    return c;
  },
  ridge(p) {
    p.peaks([[0, 54], [22, 38], [38, 46], [70, 16], [100, 40], [118, 33], [146, 52], [176, 30], [204, 12], [232, 36], [256, 28], [290, 50], [320, 44]]);
    p.peaks([[0, 74], [30, 62], [58, 70], [86, 58], [120, 72]], 'far', 'farhat');
    for (let x = 212; x < 318; x += 7 + p.R() * 6) p.pine(x, 70 + (x - 212) * 0.1, 8 + p.R() * 7, { far: true, w: 0.24 });
    const c = p.cabin(168, 82, 0.95);
    p.curve('ground', (t) => [t * 112, 98 - t * 9 + Math.sin(t * 9) * 1.2], 12); p.ground(112, 236, 89.6, { roll: 0.4 }); p.curve('ground', (t) => [236 + t * 84, 89.6 + t * t * 14], 10);
    p.stipple(110, 238, 89.6, 9, 120);
    for (const [x, y, r] of [[226, 89, 6], [244, 92, 4.5], [108, 92, 5]]) { p.curve('mid', (t) => [x - r + t * 2 * r, y - Math.sin(t * Math.PI) * r * 0.8], 6); p.hatch('hat', [[x, y - r * 0.75], [x + r, y], [x, y]], -60, 1.3); }
    for (const [x, y, h] of [[34, 95, 62], [60, 92, 48], [84, 91, 34], [262, 92, 56], [290, 97, 72]]) p.pine(x, y, h, { w: 0.23 });
    p.tuft(140, 90, 5); p.tuft(206, 90, 4.5);
    return c;
  },
  coast(p) {
    p.line('far', [[184, 66], [320, 66]], { wob: 0.25, step: 30 });
    p.water(196, 318, 70, 84);
    for (let x = 214; x < 316; x += 9 + p.R() * 9) p.curve('fine', (t) => [x + t * 7, 88 + Math.sin(t * Math.PI) * -1.8], 4);
    p.curve('ground', (t) => [t * 210, 90 - Math.sin(t * Math.PI) * 9 - t * 2], 18); p.curve('ground', (t) => [176 + t * 144, 91 + t * 2.5 + Math.sin(t * 5) * 0.8], 12);
    p.curve('mid', (t) => [8 + t * 120, 101 - Math.sin(t * Math.PI) * 5], 12);
    const c = p.cabin(106, 73, 0.95, { g: 9 });
    p.stipple(2, 318, 90, 14, 260);
    for (let x = 6; x < 300; x += 7 + p.R() * 12) if (x < 56 || x > 160) p.tuft(x, 91 - Math.sin(Math.min(1, x / 210) * Math.PI) * 9 - x / 105, 6 + p.R() * 6);
    for (let x = 18; x < 150; x += 26 + p.R() * 18) p.tuft(x, 101 - Math.sin((x - 8) / 120 * Math.PI) * 5, 5 + p.R() * 3);
    for (let k = 0; k < 9; k++) { const t = k / 8, x = 136 + t * 50, y = 86.5 + t * 6; p.line('hat', [[x, y], [x + 3.2, y - 0.5]], { wob: 0.05, step: 99 }); }
    p.line('mid', [[136, 85.6], [188, 91.6]], { wob: 0.15 }); p.line('mid', [[136, 88.4], [188, 94.4]], { wob: 0.15 });
    for (const x of [176, 186, 196, 206]) p.line('mid', [[x, 92.5], [x + p.J(0.5), 85]], { wob: 0.1 });
    p.curve('fine', (t) => [174 + t * 34, 87.2 + Math.sin(t * Math.PI) * 1.3], 6);
    p.bird(252, 30, 3.2); p.bird(266, 24, 2.4); p.bird(240, 22, 2);
    return c;
  },
  plot50(p) { p.plot({ cx: 110, cy: 58, r0: 9, gap: 8.5, rings: 8, bound: [[30, 12], [270, 6], [292, 96], [22, 104]], trees: [[52, 30, 9], [70, 52, 7], [60, 80, 8], [236, 26, 10], [256, 54, 7], [222, 84, 8], [96, 92, 6]], drive: [[150, 108], [160, 70]], fx: 160, fy: 50, fw: 52, fh: 24, fa: -0.12, north: [304, 24], scale: [32, 98] }); },
  plot30(p) { p.plot({ cx: 228, cy: 62, r0: 8, gap: 9, rings: 8, bound: [[18, 10], [286, 14], [296, 100], [30, 96]], trees: [[44, 34, 8], [64, 62, 10], [92, 32, 7], [118, 82, 8], [266, 40, 7], [250, 86, 6]], drive: [[48, 108], [128, 62]], fx: 150, fy: 52, fw: 38, fh: 20, fa: 0.18, north: [304, 24], scale: [214, 98] }); },
};
const VIGN = {
  forest(p) { p.ground(4, 146, 54); p.stipple(6, 144, 54, 5, 46); for (const [x, h] of [[38, 34], [58, 46], [80, 30], [118, 40]]) p.pine(x, 54, h, { w: 0.28 }); p.coil('fine', 92, 55, 14, 1.8); p.coil('fine', 8, 55, 18, 1.8); },
  lake(p) { p.water(70, 146, 33, 37); p.pine(14, 44, 22, { w: 0.26 }); p.ground(4, 62, 44); p.curve('ground', (t) => [62 + t * 20, 44 + t * t * 4], 5); p.line('out', [[66, 47], [148, 47]], { wob: 0.2, once: true }); p.water(84, 146, 50, 59); p.line('out', [[70, 42], [126, 42]], { wob: 0.15, over: 0.8 }); for (const x of [80, 96, 112, 124]) p.line('mid', [[x, 42], [x, 50]], { wob: 0.1 }); p.curve('far', (t) => [90 + t * 58, 30 - Math.sin(t * 5) * 1.2], 8); p.pine(26, 44, 30, { w: 0.26 }); p.stipple(6, 64, 44, 5, 26); },
  ridge(p) { p.peaks([[2, 46], [24, 28], [36, 36], [62, 10], [88, 34], [102, 26], [126, 44], [148, 36]], 'mid', 'hat'); p.ground(4, 146, 54); p.pine(116, 54, 22, { w: 0.2, sparse: true }); p.stipple(8, 140, 54, 4, 24); },
  coast(p) { p.line('far', [[64, 30], [148, 30]], { wob: 0.15, once: true }); p.water(70, 146, 33, 44); p.curve('out', (t) => [2 + t * 104, 52 - Math.sin(t * Math.PI) * 11 - t * 2], 14, { once: true }); for (let x = 8; x < 100; x += 8 + p.R() * 6) p.tuft(x, 52 - Math.sin((x - 2) / 104 * Math.PI) * 11 - (x - 2) / 52, 6 + p.R() * 5); for (let x = 108; x < 144; x += 10) p.curve('fine', (t) => [x + t * 6, 49 - Math.sin(t * Math.PI) * 1.4], 4); p.stipple(4, 140, 51, 7, 60); p.bird(118, 14, 2.6); p.bird(128, 10, 2); },
  plot50(p) { p.plot({ cx: 50, cy: 30, r0: 5, gap: 5.5, rings: 6, bound: [[4, 4], [146, 4], [146, 58], [4, 58]], trees: [[24, 16, 5], [122, 44, 5]], drive: [[80, 60], [84, 36]], fx: 84, fy: 24, fw: 26, fh: 12, fa: -0.12, north: [136, 20], scale: [12, 52] }); },
  plot30(p) { p.plot({ cx: 104, cy: 34, r0: 5, gap: 6, rings: 6, bound: [[4, 4], [146, 4], [146, 58], [4, 58]], trees: [[22, 20, 5], [36, 44, 6]], drive: [[18, 60], [58, 30]], fx: 70, fy: 26, fw: 20, fh: 11, fa: 0.18, north: [136, 20], scale: [96, 52] }); },
};
// build a drawing into an svg: each layer a group, each batch of strokes one path that the animation draws in
let inkN = 0;
function inkBuild(draw, vb, cls, seed) {
  const p = pen(seed); draw(p);
  const id = `gbm-ink${++inkN}`, mask = p.occ.length ? `<mask id="${id}" maskUnits="userSpaceOnUse" x="-40" y="-40" width="420" height="200"><rect x="-40" y="-40" width="420" height="200" fill="#fff"/>${p.occ.map((q) => `<path d="M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z" fill="#000"/>`).join('')}</mask>` : '';
  let body = '';
  for (const [k, w, op, st, du, cs, masked] of INK) {
    let S = p.L[k]; if (!S || !S.length) continue;
    if (!/^(out|out2|red)$/.test(k)) S = S.slice().sort((a, b) => a[2] - b[2]);   // the hand works across the sheet
    const size = Math.max(cs, Math.ceil(S.length / 14)), n = Math.ceil(S.length / size), cd = Math.min(du, Math.max(0.14, du / n * 2.4));
    let g = '';
    for (let j = 0; j < n; j++) {
      const part = S.slice(j * size, (j + 1) * size), ml = Math.max(...part.map((q) => q[1])) + 0.6, t0 = st + (n > 1 ? (du - cd) * j / (n - 1) : 0);
      g += `<path d="${part.map((q) => q[0]).join('')}" stroke-width="${w}" stroke-opacity="${(op * (0.84 + 0.16 * p.R())).toFixed(2)}" stroke-dasharray="${ml.toFixed(1)} ${(ml + 2).toFixed(1)}" stroke-dashoffset="${(ml + 1).toFixed(1)}" data-t="${t0.toFixed(3)}" data-d="${cd.toFixed(3)}" data-l="${ml.toFixed(1)}"/>`;
    }
    body += `<g class="ik-${k}"${masked && mask ? ` mask="url(#${id})"` : ''}>${g}</g>`;
  }
  const tpl = document.createElement('template');
  tpl.innerHTML = `<svg class="${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${mask ? `<defs>${mask}</defs>` : ''}${body}</svg>`;
  const el = tpl.content.firstChild;
  return { el, at: -1, strokes: [...el.querySelectorAll('path[data-t]')].map((e) => ({ e, t0: +e.dataset.t, d: +e.dataset.d, l: +e.dataset.l, p: 0 })) };
}
// draw a drawing to time t (seconds into its drawing): each batch eases in on its own clock
function inkAt(dr, t) {
  if ((t <= 0 && dr.at <= 0) || (t >= INK_END && dr.at >= INK_END)) return;
  dr.at = t;
  for (const s of dr.strokes) {
    const u = clamp((t - s.t0) / s.d), p = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    if (p === s.p) continue; s.p = p; s.e.style.strokeDashoffset = ((s.l + 1) * (1 - p)).toFixed(2);
  }
}

// what each card is: its site, its paper, its stamp, its drawings, and the back's words. r16: a Book cell ends in a mail
// to Lisière with the site in the subject, like the Book links in Stays (it went back up to Stays)
const SHEETS = [
  { v: 'forest', h: 'Forêt de pins · croquis', n: 'Grands Pins', m: 'Dans les pins', c: [['Cadre', 'Forêt'], ['Tarif', 'Sur demande']], go: ['Réserver', 'Grands Pins', 'mailto:bonjour@lisiere.example?subject=Booking%3A%20Tallmoss'] },
  { v: 'plot50', h: 'Lisière 50 · plan de masse', n: 'Votre terrain', m: 'Construite sur place', c: [['Cabane', 'Lisière 50'], ['Prix', 'Sur devis']], go: ['Votre terrain ?', 'Faire construire', '#build'] },
  { v: 'lake', h: 'Bord de lac · croquis', n: 'Eau Dormante', m: 'Au bord du lac', c: [['Cadre', 'Lac'], ['Tarif', 'Sur demande']], go: ['Réserver', 'Eau Dormante', 'mailto:bonjour@lisiere.example?subject=Booking%3A%20Still%20Water'] },
  { v: 'ridge', h: 'Crête · croquis', n: 'Haut Mélèze', m: 'Sur la crête', c: [['Cadre', 'Montagne'], ['Tarif', 'Sur demande']], go: ['Réserver', 'Haut Mélèze', 'mailto:bonjour@lisiere.example?subject=Booking%3A%20High%20Larch'] },
  { v: 'coast', h: 'Littoral · croquis', n: 'Vent Salé', m: 'Dans les dunes', c: [['Cadre', 'Côte'], ['Tarif', 'Sur demande']], go: ['Réserver', 'Vent Salé', 'mailto:bonjour@lisiere.example?subject=Booking%3A%20Saltwind'] },
  { v: 'plot30', h: 'Lisière 30 · plan de masse', n: 'Votre terrain', m: 'Arpenté, puis dessiné', c: [['Cabane', 'Lisière 30'], ['Prix', 'Sur devis']], go: ['Votre terrain ?', 'Faire construire', '#build'] },
];
export const inkSheets = { SCENE, VIGN, SHEETS, inkBuild, inkAt, INK_END };   // for checking the drawings on their own
const TURN_SVG = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M10 6 A4 4 0 1 1 8.2 2.7" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><path d="M8.9 0.6 L8.4 3.2 L5.9 2.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const turn = {
  stagger: 0.12, ready: 0.75, ease: 8, intent: 0.14, settle: 1.0,
  build(c) {
    const b = SHEETS[c.i] || SHEETS[0];
    c.li.dataset.gbm = String(c.i % 6);
    // the front: a small ink drawing of the site, on the paper under the words, just above the title block
    c.fv = inkBuild(VIGN[b.v], '0 0 150 60', 'gbm-fv', 101 + c.i);
    c.dc.prepend(c.fv.el);
    c.dc.append(mk('gbm-tn', 'span', `${TURN_SVG}<span>Retourner</span>`));
    c.dc.querySelector('.gbm-tn').setAttribute('aria-hidden', 'true');
    c.ink = inkBuild(SCENE[b.v], '0 0 320 110', 'gbm-sk', 7 + c.i * 13);
    c.back = mk('gbm-back', 'div', `<p class="gbm-bk-h"><span>${b.h}</span><span class="gbm-tn">${TURN_SVG}<span>Retour</span></span></p><i class="gbm-sk-slot"></i>
      <p class="gbm-bk-n"><b>${b.n}</b><span>${b.m}</span></p>
      <dl class="gx-tb gbm-tb">${b.c.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}<div class="gbm-go"><a href="${b.go[2]}" aria-label="${b.go[0] === 'Réserver' ? `Réserver à ${b.go[1]}` : 'Faire construire'}"><small>${b.go[0]}</small><span>${b.go[1]} <i class="ui-ar" aria-hidden="true"></i></span></a></div></dl>`);
    c.back.querySelector('.gbm-sk-slot').replaceWith(c.ink.el);
    c.back.inert = true; c.card.append(c.back);
    c.sh = mk('gbm-sh'); c.li.prepend(c.sh);
    c.drawT = null;
    const who = c.dc.querySelector('cite b')?.textContent || '';
    c.li.setAttribute('aria-label', `${who}: ${c.dc.querySelector('blockquote').textContent}. Appuyez sur Entrée pour retourner la carte.`);
  },
  // the vignette sits in the free corner above the title block, as large as it can be without touching a word: it is
  // fitted to the line boxes of the quote and the byline (read with the card's transforms off for a moment)
  measure(c) {
    const { dc, li, card } = c, tb = dc.querySelector('.gx-tb'), keep = [li.style.transform, card.style.transform];
    li.style.transform = 'none'; card.style.transform = 'none';
    const o = dc.getBoundingClientRect(), bl = dc.clientLeft, bt = dc.clientTop, boxes = [], rg = document.createRange();
    for (const n of [dc.querySelector('blockquote'), dc.querySelector('cite')]) { if (!n) continue; rg.selectNodeContents(n); for (const r of rg.getClientRects()) if (r.width > 1) boxes.push([r.right - o.left - bl, r.bottom - o.top - bt]); }
    li.style.transform = keep[0]; card.style.transform = keep[1];
    const right = dc.clientWidth - 16, bottom = tb.offsetTop - 3;
    let w = Math.min(150, dc.clientWidth * 0.42);
    for (let k = 0; k < 4; k++) { const top = bottom - w * 0.4, x0 = Math.max(0, ...boxes.filter((q) => q[1] > top + 1).map((q) => q[0])) + 12; w = Math.min(w, right - x0); }
    const h = w * 0.4;
    c.fv.el.style.cssText = w < 70 ? 'display:none' : `width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;top:${(bottom - h).toFixed(1)}px`;
  },
  focus(c, on) { c.back.inert = !on && !c.tap; },
  reset(c) { c.a = 0; c.v = 0; c.drawT = null; inkAt(c.ink, -1); inkAt(c.fv, -1); },
  draw(c, u, dt, T, hot) {
    const { li, card } = c;
    // it rises into place as before and its vignette draws itself in, then it gives a small turn, a hint that it turns
    put(li, 'opacity', f(clamp(u / 0.35), 3));
    put(li, 'transform', `translateY(${f((1 - out3(u / 0.7)) * 22, 1)}px)`);
    put(li, '--tb', f(out3(seg(u, 0.35, 0.6)), 3));
    put(li, '--hint', f(out3(seg(u, 1.1, 0.5)), 3));
    inkAt(c.fv, u < 0 ? -1 : RM ? 99 : (u - 0.3) * 1.5);
    const peek = RM ? 0 : -20 * Math.sin(Math.PI * io3(seg(u, 0.95 + c.i * 0.05, 0.95)));
    // the turn: a weighted spring to 0 or 180 degrees, lifting a little through the middle
    const A = (hot || c.tap) && u > 0.75 ? 180 : 0;
    if (RM) { c.a = A; c.v = 0; } else { const w = 10.5; c.v += (w * w * (A - c.a) - 2 * w * c.v) * dt; c.a += c.v * dt; if (Math.abs(A - c.a) < 0.05 && Math.abs(c.v) < 0.5) { c.a = A; c.v = 0; } }
    const back = c.a > 90; if (c.back.inert === back) c.back.inert = !back && !c.focus;
    // the back's drawing starts as it comes round, draws in at a hand's pace, and is wiped once the front is back
    if (back && A === 180) { if (c.drawT === null) c.drawT = T; inkAt(c.ink, RM ? 99 : T - c.drawT); }
    else if (!back && c.drawT !== null) { c.drawT = null; inkAt(c.ink, -1); }
    const lift = Math.sin((c.a / 180) * Math.PI);
    put(card, 'transform', `translateZ(${f(lift * 40, 2)}px) rotateY(${f(c.a + peek, 2)}deg)`);
    // its shadow stays on the table: it narrows as the card goes edge on and spreads as it lifts
    put(c.sh, 'opacity', f(0.85 * lift, 3)); put(c.sh, 'transform', `translateY(${f(16 * lift, 2)}px) scaleX(${f(0.2 + 0.8 * Math.abs(Math.cos((c.a + peek) * Math.PI / 180)), 3)})`);
  },
  demo: {
    desk: [[0, { vp: [0.6, 1.04] }], [0.8, { c: 0, at: [0.5, 0.5] }], [3.7, { c: 0, at: [0.62, 0.58] }], [4.4, { c: 2, at: [0.5, 0.5] }], [7.3, { c: 2, at: [0.42, 0.44] }],
      [8.0, { c: 4, at: [0.5, 0.5] }], [10.9, { c: 4, at: [0.58, 0.6] }], [11.6, { vp: [0.55, 1.04] }]],
    phone: [[0, { vp: [0.8, 1.04] }], [0.8, { c: 0, at: [0.45, 0.4] }, 'tap'], [3.8, { c: 0, at: [0.45, 0.4] }], [4.4, { c: 1, at: [0.42, 0.42] }, 'tap'], [7.4, { c: 1, at: [0.42, 0.42] }, 'tap'],
      [8.1, { vp: [0.8, 1.04] }]],
  },
};

const SCORES = { drafted, table, turn };

// ---- the demo pointer (&gbdemo=1) --------------------------------------------------------------------------------------
// a scripted pointer, a dot you can see, that sends the cards the same pointer events a real mouse (or a finger on a
// phone) would. It starts once the cards on screen have all landed and the page has stopped scrolling, and plays once
const D = { el: null, ring: null, t0: null, done: false, keys: null, map: null, over: null, x: 0, y: 0, fired: -1 };
const TOUCH = typeof matchMedia === 'function' && (matchMedia('(hover: none)').matches || (navigator.maxTouchPoints > 0 && matchMedia('(max-width: 760px)').matches));
function demoMount() {
  D.el = mk(`gbm-dot${TOUCH ? ' touch' : ''}`); D.ring = mk('gbm-dot-ring', 'i'); D.el.append(D.ring); D.el.setAttribute('aria-hidden', 'true'); document.body.append(D.el);
  _dbg.gbmDemo = D;
}
const ev = (c, type, x, y) => {
  const o = { bubbles: !/enter|leave/.test(type), cancelable: true, clientX: x, clientY: y, pointerId: 7, isPrimary: true, pointerType: TOUCH ? 'touch' : 'mouse' };
  c.li.dispatchEvent(type === 'click' ? new MouseEvent('click', o) : new PointerEvent(type, o));
};
function demoFrame(T, vh) {
  if (D.done) return;
  if (D.t0 === null) {
    const vis = cards.filter((c) => c.r.top >= topH - 2 && c.r.bottom <= vh + 2);
    const settle = S.settle ?? (S === drafted ? 1.9 : 1.7);
    if (vis.length < 2 || still < 0.3 || !vis.every((c) => c.arr !== null && T - c.arr > settle)) return;
    D.t0 = T; D.keys = (TOUCH ? S.demo.phone : S.demo.desk);
    // on a phone the script's cards 0, 1, 2 are the first, second and third cards fully on screen
    D.map = TOUCH ? vis.map((c) => c.i) : null;
  }
  const t = T - D.t0, K = D.keys, at = (k) => {
    const p = K[k][1];
    if (p.vp) return [p.vp[0] * innerWidth, p.vp[1] * vh];
    const c = cards[D.map ? D.map[Math.min(p.c, D.map.length - 1)] : p.c];
    return [c.r.left + p.at[0] * c.r.width, c.r.top + p.at[1] * c.r.height];
  };
  let k = 0; while (k < K.length - 1 && t >= K[k + 1][0]) k++;
  const [x0, y0] = at(k), [x1, y1] = k < K.length - 1 ? at(k + 1) : [x0, y0];
  const e = k < K.length - 1 ? io3((t - K[k][0]) / Math.max(0.01, K[k + 1][0] - K[k][0])) : 1;
  const x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e;
  // what a pointer at x, y is over
  const hit = cards.find((c) => x >= c.r.left && x <= c.r.right && y >= c.r.top && y <= c.r.bottom) || null;
  if (!TOUCH) {
    if (hit !== D.over) { if (D.over) { ev(D.over, 'pointerout', x, y); ev(D.over, 'pointerleave', x, y); } if (hit) { ev(hit, 'pointerover', x, y); ev(hit, 'pointerenter', x, y); } D.over = hit; }
    if (hit && (x !== D.x || y !== D.y)) ev(hit, 'pointermove', x, y);
  }
  D.x = x; D.y = y;
  // the actions on a key fire when the dot reaches it
  for (let j = D.fired + 1; j < K.length && t >= K[j][0]; j++) {
    D.fired = j; const act = K[j][2]; if (!act) continue;
    const c = hit || cards.find((cc) => D.x >= cc.r.left && D.x <= cc.r.right && D.y >= cc.r.top && D.y <= cc.r.bottom);
    if (!c) continue;
    D.tap = T;
    ev(c, 'pointerdown', x, y);
    if (act === 'press') D.release = { c, T: T + 0.55 };
    else { ev(c, 'pointerup', x, y); ev(c, 'click', x, y); }
  }
  if (D.release && T >= D.release.T) { ev(D.release.c, 'pointerup', x, y); ev(D.release.c, 'click', x, y); D.release = null; }
  const end = K[K.length - 1][0], op = clamp(t / 0.3) * clamp((end - t) / 0.35), tp = D.tap ? T - D.tap : 9;
  const down = tp < 0.12 || (D.release ? 1 : 0);
  D.el.style.opacity = f(op, 3);
  D.el.style.transform = `translate(${f(x, 1)}px, ${f(y, 1)}px) scale(${f(down ? 0.78 : 1, 3)})`;
  D.ring.style.opacity = f(tp < 0.6 ? 0.9 * (1 - tp / 0.6) : 0, 3); D.ring.style.transform = `scale(${f(0.6 + 1.1 * out3(tp / 0.6), 3)})`;
  if (t > end + 0.1) {
    if (D.over && !TOUCH) { ev(D.over, 'pointerout', x, y); ev(D.over, 'pointerleave', x, y); D.over = null; }
    D.done = true; D.el.style.opacity = '0';
  }
}

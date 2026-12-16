// Le carnet: three grounds behind the cards, behind ?vbg= (Sam, Nov 30: "The section Le carnet: I like
// the cards, but the background colour feels a little bit boring... propose three backgrounds behind that section").
// The cards, their motion and the way the section hands over to the last call stay exactly as they are. Only the ground
// under them changes, plus the head's colours where a light ground needs ink instead of paper.
//   ?vbg=survey   Survey sheet: the section is a printed survey of the four sites. Contour hairlines from one made-up
//                 terrain, the lake at Eau Dormante, the coast at Vent Salé, the road between them, each site marked with
//                 its card's own symbol, a north arrow, a scale bar and a title block. The contours draw themselves in
//                 as the section arrives.
//   ?vbg=spruce   Cabin wall: the notes hang on the cabin's oiled spruce lining. Boards made pixel by pixel (growth
//                 rings, fibres, a few small knots, V-grooved joints), the fine grain fading out where it would shimmer,
//                 a window's light lying across them from the left. The light comes out as the section arrives and then
//                 drifts very slowly, like the sun moving.
//   ?vbg=porch    Porch at dusk: a deep warm dark, string lights out of focus along the top and behind the cards, the
//                 fire bowl glowing from the lower left with warm air rising off it and a few sparks. The bulbs come on
//                 one by one as the section arrives, then the fire and the lights breathe.
// Round two (Dec 2, Sam ticked "make three new ones" on round one, no note). Clips and notes in demo/vbg2/:
//   ?vbg=dapple   Sun through spruce: a pale limewashed wall in the afternoon sun, the shadows of a spruce outside
//                 swaying across it, crisp near boughs and soft far ones, small sun spots opening and closing in the
//                 shade. The sun comes out from behind a cloud as the section arrives.
//   ?vbg=cyano    Cyanotype print: a hand-brushed blue sun print of the Lisière 50, the glazed gable and a section
//                 through the loft in the margins on one ground line, the levels across, a key plan by the score
//                 (drawn by plans.js). It comes up in the wash as the section arrives, then the blue deepens.
//   ?vbg=ink      Ink wash valley: far hills, two ridges of spruce and the lake in washes, tall brush-drawn spruces in
//                 the margins, mist drifting between the ridges, a red seal. The mist lifts as the section arrives and
//                 the layers slide past each other as it scrolls in.
// Without ?vbg= this file does nothing. Hooked from js/end-options.js by its import line. Its clock is the page clock: T
// from __frame under ?shoot (it wraps __frame as soon as main.js sets it), the frame time live, so stills and recordings
// agree. Canvas, SVG stroke, transforms and opacity only, and nothing runs while the section is off screen. The wood is
// made in slices of a few milliseconds a frame once the section is within a few screens. Reduced motion: the arrived
// state, still.
import { LAYOUTS, drawPlan } from './plans.js';
const QS = new URLSearchParams('');
// Sam's pick (review round fifteen, picks10, Nov 30): Cabin wall is the default. ?vbg=now for the flat charcoal,
// ?vbg=survey and ?vbg=porch keep the other two
export const KEY = QS.get('vbg') === 'now' || ((!QS.get('gl') || QS.get('gl') === 'table') && typeof matchMedia === 'function' && matchMedia('(min-width: 761px)').matches) ? null : ['survey', 'spruce', 'porch', 'dapple', 'cyano', 'ink'].includes(QS.get('vbg')) ? QS.get('vbg') : 'spruce';
export const on = !!KEY;
const SHOOT = QS.has('shoot');
const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3);
const f1 = (v) => v.toFixed(1), f3 = (v) => v.toFixed(3);
// write a style only when it changed, so a still layer costs nothing
const put = (el, prop, v) => { const m = el.__vb || (el.__vb = {}); if (m[prop] === v) return; m[prop] = v; el.style[prop] = v; };
// seeded random and a smooth value noise, so every build of a sheet or a wall comes out the same
const rng = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash2 = (x, y, s) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vnoise = (x, y, s = 0) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, y, s, o = 4) => { let a = 0.5, t = 0, n = 0; for (let i = 0; i < o; i++) { t += a * vnoise(x, y, s + i * 17); n += a; x = x * 2.03 + 3.1; y = y * 2.03 - 1.7; a *= 0.5; } return t / n; };
const NS = 'http://www.w3.org/2000/svg';

let sec = null, layer = null, O = null, arr = null, lastT = null, W = 0, H = 0, dirty = true;

function mount() {
  sec = document.getElementById('voices');
  if (!sec) return;
  document.body.classList.add('vb', `vb-${KEY}`);
  // the stylesheet is in index.html's head now that Cabin wall is the default; a page without it still gets it
  if (!document.querySelector('link[href$="css/vbg-options.css"]')) { const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/vbg-options.css'; document.head.append(css); }
  layer = document.createElement('div'); layer.className = `vb-bg vb-bg-${KEY}`; layer.setAttribute('aria-hidden', 'true');
  sec.prepend(layer);
  O = OPTIONS[KEY]; O.build(layer);
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => { dirty = true; }).observe(sec);
  addEventListener('resize', () => { dirty = true; });
  if (SHOOT) {
    // catch __frame as soon as main.js sets it (long before __ready), so even the first still is ours
    const hook = () => { const f = window.lsk_frame; if (!f) { setTimeout(hook, 15); return; } window.lsk_frame = (T, s) => { const r = f(T, s); tick(T); return r; }; };
    hook();
  } else {
    const loop = (now) => { tick(now / 1000); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    // the wall is made in the browser's idle time once the opening is over, so a fast flick down to the section finds it
    // ready (it was only made within four screens of it, a few ms a frame, and could fade in late)
    const idle = window.requestIdleCallback || ((f) => setTimeout(() => f({ timeRemaining: () => 6 }), 60));
    const go = (dl) => { if (O.idle && !O.idle(Math.max(2, Math.min(10, dl.timeRemaining() - 1)))) idle(go, { timeout: 3000 }); };
    const wait = () => { if (!window.lsk_ready || !W) { setTimeout(wait, 400); return; } setTimeout(() => idle(go, { timeout: 3000 }), 6000); };
    wait();
  }
}

function tick(T) {
  const dt = lastT === null ? 1 / 60 : clamp(T - lastT, 0, 0.1); lastT = T;
  if (dirty) {
    const w = document.documentElement.clientWidth, h = sec.offsetHeight; dirty = false;
    if (w && h && (Math.abs(w - W) > 1 || Math.abs(h - H) > 1)) { W = w; H = h; O.size(W, H); }
  }
  if (!W) return;
  const vh = innerHeight, r = sec.getBoundingClientRect();
  // it arrives once its top is a quarter of the way up the screen. Scroll back until it is barely in view and it
  // arrives again
  if (arr === null && r.top < vh * 0.75) arr = T;
  if (arr !== null && r.top > vh * 0.88) arr = null;
  const u = arr === null ? -1 : RM ? 99 : T - arr;
  const vis = r.top < vh && r.bottom > 0, near = r.top < vh * 4 && r.bottom > -vh;
  O.frame(RM ? 0 : T, u, vis, near, dt, r.top);
}

// ---- 01 Survey sheet --------------------------------------------------------------------------------------------------
// one terrain for the whole sheet: a long ridge rising to Haut Mélèze, a flat wet hollow at Grands Pins, a lake basin at
// Eau Dormante and the ground falling to the sea at Vent Salé. The contours are traced from it (marching squares, the
// pieces joined and smoothed), so they never cross and they close round the hills.
// on a wide screen the sites sit in the margins beside the cards. On a phone the cards fill the width, so two sites sit
// beside the head (Haut Mélèze by the score, Grands Pins after the eyebrow) and two in the gaps between the cards
let LAY = null;
function layout() {
  const top = (e) => { let y = 0; while (e && e !== sec) { y += e.offsetTop; e = e.offsetParent; } return y; };
  const cards = [...sec.querySelectorAll('.quotes > li')].map((li) => [top(li), top(li) + li.offsetHeight]);
  const sc = sec.querySelector('.vo-score');
  return { cards, score: sc ? top(sc) + sc.offsetHeight / 2 : 230, kick: (() => { const k = sec.querySelector('.kick'); return k ? top(k) + k.offsetHeight / 2 : 78; })() };
}
function sites(W, H) {
  if (W >= 760) return { tm: [0.072 * W, 0.47 * H], sw: [0.092 * W, 0.78 * H], hl: [0.925 * W, 0.58 * H], sa: [0.93 * W, 0.84 * H] };
  const L = LAY || { cards: [], score: 0.13 * H, kick: 0.045 * H }, gap = (i, f) => (L.cards[i + 1] ? (L.cards[i][1] + L.cards[i + 1][0]) / 2 : f * H);
  return { tm: [0.62 * W, L.kick], sw: [0.1 * W, gap(2, 0.58)], hl: [0.74 * W, L.score - 6], sa: [0.56 * W, gap(4, 0.86)] };
}
// where each site's name goes: under its mark, or after it on the same line
const LABEL = (W) => (W >= 760 ? { tm: 'b', sw: 'a', hl: 'b', sa: 'b' } : { tm: 'r', sw: 'r', hl: 'b', sa: 'r' });
function terrain(W, H) {
  const S = sites(W, H), sc = Math.max(320, Math.min(W, 1500) * 0.42), wide = W >= 760;
  const g = (x, y, p, r) => { const dx = x - p[0], dy = y - p[1]; return Math.exp(-(dx * dx + dy * dy) / (2 * r * r)); };
  const hlR = wide ? 0.13 * W : 0.42 * W, swR = wide ? 0.05 * W : 0.16 * W, tmR = wide ? 0.07 * W : 0.22 * W;
  const corner = wide ? [W * 1.04, H * 1.02] : [W * 1.08, H * 1.0], seaR = wide ? 0.26 * W : 0.6 * W;
  return (x, y) => {
    const wx = x + (fbm(x / sc, y / sc, 41, 3) - 0.5) * sc * 0.6, wy = y + (fbm(x / sc + 7, y / sc - 3, 43, 3) - 0.5) * sc * 0.6;
    let h = fbm(wx / sc, wy / sc, 7, 4) * 1.15 - 0.1;
    h += 1.15 * g(x, y, S.hl, hlR) + 0.35 * g(x, y, [S.hl[0] - hlR * 1.4, S.hl[1] - hlR * 0.8], hlR * 1.1);    // the hill and its shoulder
    h -= 0.55 * g(x, y, S.sw, swR);                                                                         // the lake basin
    const t = g(x, y, S.tm, tmR); h = h * (1 - t * 0.85) + 0.42 * t * 0.85;                                   // the flat moss
    const dc = Math.hypot(x - corner[0], y - corner[1]); h -= 1.05 * (1 - ss(seaR * 0.6, seaR * 1.6, dc));     // down to the sea
    return h;
  };
}
// marching squares on a grid of heights, the segments joined into lines through the edges they share
function trace(F, nx, ny, cell, lv) {
  const id = (i, j) => j * (nx + 1) + i, segs = [];
  const pH = (i, j) => { const a = F[id(i, j)], b = F[id(i + 1, j)], t = (lv - a) / (b - a); return [(i + t) * cell, j * cell]; };
  const pV = (i, j) => { const a = F[id(i, j)], b = F[id(i, j + 1)], t = (lv - a) / (b - a); return [i * cell, (j + t) * cell]; };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const a = F[id(i, j)], b = F[id(i + 1, j)], c = F[id(i + 1, j + 1)], d = F[id(i, j + 1)];
    const code = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
    if (code === 0 || code === 15) continue;
    const E = { t: [id(i, j) * 2, () => pH(i, j)], r: [id(i + 1, j) * 2 + 1, () => pV(i + 1, j)], b: [id(i, j + 1) * 2, () => pH(i, j + 1)], l: [id(i, j) * 2 + 1, () => pV(i, j)] };
    const add = (p, q) => segs.push({ e0: E[p][0], e1: E[q][0], p0: E[p][1](), p1: E[q][1]() });
    const up = (a + b + c + d) / 4 > lv;
    switch (code) {
      case 1: case 14: add('l', 'b'); break;
      case 2: case 13: add('b', 'r'); break;
      case 3: case 12: add('l', 'r'); break;
      case 4: case 11: add('t', 'r'); break;
      case 6: case 9: add('t', 'b'); break;
      case 7: case 8: add('l', 't'); break;
      case 5: if (up) { add('l', 't'); add('b', 'r'); } else { add('t', 'r'); add('l', 'b'); } break;
      case 10: if (up) { add('t', 'r'); add('l', 'b'); } else { add('l', 't'); add('b', 'r'); } break;
    }
  }
  const at = new Map();
  segs.forEach((s, k) => { for (const e of [s.e0, s.e1]) { const l = at.get(e); if (l) l.push(k); else at.set(e, [k]); } });
  const used = new Uint8Array(segs.length), lines = [];
  const walk = (e, out) => {
    for (;;) {
      const l = at.get(e), n = l && l.find((q) => !used[q]);
      if (n === undefined) return e;
      used[n] = 1; const t = segs[n];
      if (t.e0 === e) { out.push(t.p1); e = t.e1; } else { out.push(t.p0); e = t.e0; }
    }
  };
  for (let k = 0; k < segs.length; k++) {
    if (used[k]) continue; used[k] = 1;
    const s = segs[k], fwd = [s.p0, s.p1], back = [];
    const eF = walk(s.e1, fwd), eB = walk(s.e0, back);
    lines.push({ pts: back.reverse().concat(fwd), closed: eF === s.e0 || eB === s.e1 });
  }
  return lines;
}
const chaikin = (p, closed, n = 2) => {
  for (let k = 0; k < n; k++) {
    const q = closed ? [] : [p[0]], m = p.length;
    for (let i = 0; i < (closed ? m : m - 1); i++) { const a = p[i], b = p[(i + 1) % m]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); }
    if (!closed) q.push(p[m - 1]);
    p = q;
  }
  return p;
};
// drop points that sit within a third of a pixel of the line through their neighbours (Ramer-Douglas-Peucker)
const simplify = (p, eps = 0.33) => {
  if (p.length < 3) return p;
  const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1;
  const st = [[0, p.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(), [ax, ay] = p[a], [bx, by] = p[b], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1;
    let m = -1, md = eps;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((p[i][0] - ax) * dy - (p[i][1] - ay) * dx) / L; if (d > md) { md = d; m = i; } }
    if (m > 0) { keep[m] = 1; st.push([a, m], [m, b]); }
  }
  return p.filter((_, i) => keep[i]);
};
const plen = (p) => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return l; };
const dpath = (p, closed) => 'M' + simplify(p).map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L') + (closed ? 'Z' : '');
// a smooth curve through points (Catmull-Rom as cubic Béziers)
const curve = (P) => {
  let d = `M${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d;
};

function mapSVG(W, H) {
  const wide = W >= 760, k = wide ? clamp(W / 1728, 0.8, 1.2) : 1;
  const S = sites(W, H), h = terrain(W, H), R = rng(5);
  const cell = wide ? Math.max(9, W / 150) : 8, nx = Math.ceil(W / cell), ny = Math.ceil(H / cell);
  const F = new Float32Array((nx + 1) * (ny + 1));
  let lo = 9, hi = -9;
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const v = h(i * cell, j * cell); F[j * (nx + 1) + i] = v; lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const lake = h(S.sw[0], S.sw[1]) + 0.07, lakeR = (wide ? 0.07 * W : 0.2 * W);
  const wet = (x, y) => h(x, y) < 0 || (h(x, y) < lake && Math.hypot(x - S.sw[0], y - S.sw[1]) < lakeR);
  const dz = (hi - 0) / (wide ? 24 : 18);
  let svg = '', soft = '', draw = '', top = '';
  // the kilometre grid, faint, and its numbers along the frame
  const gs = wide ? 172 * k : 130, ins = wide ? 18 : 10;
  let grid = '', nums = '';
  for (let x = ((W / 2) % gs), n = 61; x < W; x += gs, n++) { grid += `M${f1(x)} 0V${f1(H)}`; if (x > ins + 14 && x < W - ins - 14) nums += `<text x="${f1(x)}" y="${ins + 12}" text-anchor="middle">${n}</text>`; }
  for (let y = gs * 0.62, n = 48; y < H; y += gs, n--) { grid += `M0 ${f1(y)}H${f1(W)}`; if (y > ins + 24 && y < H - ins - 10) nums += `<text x="${ins + 4}" y="${f1(y - 3)}">${n}</text>`; }
  svg += `<path class="vb-grid" d="${grid}"/>`;
  // water: hatched in the blue of the drawing sheets, then the shores
  let hatch = '';
  const step = wide ? 5 : 4.5, dx = 3;
  for (let y = step / 2; y < H; y += step) {
    let x0 = null;
    for (let x = 0; x <= W + dx; x += dx) {
      const w = x <= W && wet(x, y);
      if (w && x0 === null) x0 = x;
      if (!w && x0 !== null) { if (x - x0 > 4) hatch += `M${f1(x0)} ${f1(y)}H${f1(x - dx)}`; x0 = null; }
    }
  }
  soft += `<path class="vb-hatch" d="${hatch}"/>`;
  const shores = [];
  for (const ln of trace(F, nx, ny, cell, 0)) if (ln.pts.length > 4) shores.push(dpath(chaikin(ln.pts, ln.closed), ln.closed));
  for (const ln of trace(F, nx, ny, cell, lake)) { const c = ln.pts.reduce((a, p) => [a[0] + p[0] / ln.pts.length, a[1] + p[1] / ln.pts.length], [0, 0]); if (ln.pts.length > 4 && Math.hypot(c[0] - S.sw[0], c[1] - S.sw[1]) < lakeR) shores.push(dpath(chaikin(ln.pts, ln.closed), ln.closed)); }
  shores.forEach((d) => { draw += `<path class="vb-shore vb-c" pathLength="1" data-d="0.2" d="${d}"/>`; });
  // the contours, every fifth one heavier, the ones under water left out. Each draws in after the one below it
  const levels = [];
  for (let lv = dz, n = 1; lv < hi; lv += dz, n++) levels.push([lv, n]);
  levels.forEach(([lv, n], li) => {
    for (const ln of trace(F, nx, ny, cell, lv)) {
      if (ln.pts.length < (ln.closed ? 6 : 4)) continue;
      const p = chaikin(ln.pts, ln.closed), L = plen(p);
      if (L < 30) continue;
      const mid = p[p.length >> 1];
      if (wet(mid[0], mid[1])) continue;
      const delay = 0.15 + (li / levels.length) * 1.5 + R() * 0.25;
      draw += `<path class="vb-c ${n % 5 === 0 ? 'vb-ix' : ''}" pathLength="1" data-d="${delay.toFixed(2)}" d="${dpath(p, ln.closed)}"/>`;
    }
  });
  // the road from the moss to the lake and on round the hill to the coast, and the track up to Haut Mélèze
  const road = wide
    ? [[-20, 0.3 * H], [S.tm[0] + 26, S.tm[1] - 16], [S.tm[0] + 60, 0.62 * H], [S.sw[0] + 70, S.sw[1] - 10], [0.22 * W, 0.97 * H], [0.6 * W, 0.955 * H], [0.86 * W, 0.92 * H], [S.sa[0] - 50, S.sa[1] - 30], [W + 20, 0.8 * H]]
    : [[-20, 0.3 * H], [0.5 * W, 0.42 * H], [S.sw[0] + 40, S.sw[1] + 30], [0.62 * W, 0.74 * H], [S.sa[0] - 30, S.sa[1] + 24], [W + 20, 0.95 * H]];
  const rd = curve(road);
  draw += `<path class="vb-road vb-c" pathLength="1" data-d="1.4" d="${rd}"/><path class="vb-road-in vb-c" pathLength="1" data-d="1.4" d="${rd}"/>`;
  const track = wide ? [[0.86 * W, 0.92 * H], [S.hl[0] - 40, 0.8 * H], [S.hl[0] - 10, S.hl[1] + 30], S.hl] : [[0.5 * W, 0.42 * H], [0.36 * W, 0.26 * H], [S.hl[0] - 30, S.hl[1] + 60], S.hl];
  soft += `<path class="vb-track" d="${curve(track)}"/>`;
  // spot heights on two shoulders
  for (const [x, y] of wide ? [[0.32 * W, 0.08 * H], [0.7 * W, 0.98 * H]] : [[0.6 * W, 0.07 * H]]) soft += `<g class="vb-spot"><circle cx="${f1(x)}" cy="${f1(y)}" r="1.4"/><text x="${f1(x + 5)}" y="${f1(y + 4)}">${Math.round(120 + h(x, y) * 260)}</text></g>`;
  // the four sites, each with its card's own mark: triangle, dot, diamond, ring
  const mark = { tm: (x, y) => `<path d="M${x} ${y - 5.5}l5.2 9h-10.4z"/>`, sw: (x, y) => `<circle cx="${x}" cy="${y}" r="4.2"/>`, hl: (x, y) => `<path d="M${x} ${y - 5.6}l5.6 5.6l-5.6 5.6l-5.6 -5.6z"/>`, sa: (x, y) => `<circle cx="${x}" cy="${y}" r="4.4" class="vb-ring"/>` };
  const name = { tm: 'Grands Pins', sw: 'Eau Dormante', hl: 'Haut Mélèze', sa: 'Vent Salé' };
  Object.keys(S).forEach((key, i) => {
    const [x, y] = S[key].map((v) => Math.round(v));
    top += `<g class="vb-site" data-d="${(2.1 + i * 0.18).toFixed(2)}" style="transform-origin:${x}px ${y}px"><circle class="vb-halo" cx="${x}" cy="${y}" r="10"/>${mark[key](x, y)}${LABEL(W)[key] === 'r' ? `<text x="${x + 13}" y="${y + 4}">${name[key]}</text>` : `<text x="${x}" y="${y + (LABEL(W)[key] === 'a' ? -16 : 25)}" text-anchor="middle">${name[key]}</text>`}</g>`;
  });
  // the sheet: a double border with the grid numbers, a north arrow, a scale bar and a title block
  svg += `<g class="vb-sheet"><rect class="vb-edge" x="${ins}" y="${ins}" width="${W - ins * 2}" height="${H - ins * 2}"/><rect class="vb-edge2" x="${ins + 4}" y="${ins + 4}" width="${W - ins * 2 - 8}" height="${H - ins * 2 - 8}"/>${nums}`;
  const na = wide ? [0.062 * W, 0.2 * H] : [W - 30, sites(W, H).hl[1] + 4];
  svg += `<g class="vb-north" transform="translate(${f1(na[0])} ${f1(na[1])})"><path d="M0 -22L6 8L0 3L-6 8Z"/><path class="vb-north-r" d="M0 -22L0 3L-6 8Z"/><text y="22" text-anchor="middle">N</text></g>`;
  const sb = wide ? [ins + 26, H - ins - 26] : [ins + 14, H - ins - 22], u = wide ? 40 * k : 30;
  svg += `<g class="vb-scale" transform="translate(${f1(sb[0])} ${f1(sb[1])})"><path d="M0 0H${f1(u * 4)}M0 -4V4M${f1(u)} -3V3M${f1(u * 2)} -4V4M${f1(u * 3)} -3V3M${f1(u * 4)} -4V4"/><rect x="0" y="-2" width="${f1(u)}" height="4"/><rect x="${f1(u * 2)}" y="-2" width="${f1(u)}" height="4"/><text x="0" y="-9">0</text><text x="${f1(u * 2)}" y="-9" text-anchor="middle">1</text><text x="${f1(u * 4)}" y="-9" text-anchor="middle">2 km</text></g>`;
  if (wide) {
    const tw = 236, th = 44, tx = W - ins - 4 - tw, ty = H - ins - 4 - th;
    top += `<g class="vb-title"><rect x="${tx}" y="${ty}" width="${tw}" height="${th}"/><path d="M${tx} ${ty + 22}H${tx + tw}M${tx + 150} ${ty + 22}V${ty + th}"/><text class="vb-t1" x="${tx + 10}" y="${ty + 15}">Lisière · les quatre sites</text><text x="${tx + 10}" y="${ty + 37}">Survey · contours 10 m</text><text x="${tx + 160}" y="${ty + 37}">Sheet 01</text></g>`;
  }
  svg += '</g>';
  return { base: svg, soft, draw, top };
}

const survey = {
  // four layers, so a frame of the drawing repaints only the lines that move: the sheet (still), the water and the track
  // (faded in as one), the contours and the road (drawn), the sites (each pops in)
  build(L) {
    this.L = ['base', 'soft', 'draw', 'top'].map((n) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('class', `vb-map vb-map-${n}`); L.append(s); return s; });
    this.state = null;
  },
  size(W, H) {
    LAY = W < 760 ? layout() : null;
    const m = mapSVG(W, H);
    this.L.forEach((s, i) => { s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('preserveAspectRatio', 'none'); s.innerHTML = m[['base', 'soft', 'draw', 'top'][i]]; });
    this.lines = [...this.L[2].querySelectorAll('.vb-c')].map((el) => ({ el, d: +el.dataset.d }));
    this.sites = [...this.L[3].querySelectorAll('.vb-site')].map((el) => ({ el, d: +el.dataset.d }));
    this.soft = [this.L[1]];
    this.state = null;
  },
  frame(T, u, vis) {
    if (!vis || !this.lines) return;
    // all drawn and settled: nothing more to write until it arrives again
    const st = u < 0 ? 'off' : u > 4.2 ? 'done' : 'run';
    if (st !== 'run' && st === this.state) return;
    this.state = st;
    for (const l of this.lines) put(l.el, 'strokeDashoffset', st === 'off' ? '1' : f3(1 - out3((u - l.d) / 1.5)));
    for (const s of this.sites) { const k = st === 'off' ? 0 : out3((u - s.d) / 0.5); put(s.el, 'opacity', f3(k)); put(s.el, 'transform', `scale(${f3(1.6 - 0.6 * k)})`); }
    const sk = st === 'off' ? 0 : ss(1.0, 2.4, u);
    for (const el of this.soft) put(el, 'opacity', f3(sk));
  },
};

// ---- 02 Cabin wall ----------------------------------------------------------------------------------------------------
// The wall is made once per size into a canvas, a few rows at a time. Each board has its own seed: where the log's
// centre lies behind it (flat sawn boards show arches, rift sawn ones straight lines), how far apart the rings are, a
// slow wander along its length, a tone, and now and then a small knot that the grain bends round. Rings are traced from
// the distance to that centre, and where they crowd closer than a pixel or so they fade to their average, so nothing
// shimmers or makes a moire (3d-wood-material: each detail fades by its own footprint). Fibres are a fine noise
// stretched along the board. Joints are V grooves: the chamfer facing the window catches the light, the other one is
// in shade. The room's light is baked in (brighter by the window, falling off to the right and to the floor). The
// window's own patch of light is a second, soft layer that moves.
function woodJob(cv, W, H, dpr) {
  const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
  cv.width = cw; cv.height = ch;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(cw, ch), D = img.data;
  const k = clamp(W / 1728, 0.7, 1.15), bw = Math.round(W < 760 ? 88 : 122 * k);
  const off = ((W / 2) % bw) - bw;
  const nb = Math.ceil((W - off) / bw) + 1, R = rng(1129), boards = [];
  for (let b = 0; b < nb; b++) {
    const flat = R() < 0.42;
    boards.push({
      s: Math.floor(R() * 9000),
      u0: flat ? bw * (0.15 + R() * 0.7) : bw * (R() < 0.5 ? -2 - R() * 3 : 3 + R() * 3),
      d0: (flat ? 26 + R() * 110 : 12 + R() * 40) * k,
      slope: (R() - 0.5) * 0.05,
      wan: (14 + R() * 26) * k,
      sp: (2.4 + R() * 2.2) * k,
      tone: 0.9 + R() * 0.15, warm: (R() - 0.5) * 0.07,
      knot: R() < 0.36 ? { x: bw * (0.22 + R() * 0.56), y: H * (0.08 + R() * 0.84), r: (3 + R() * 4.2) * k } : null,
    });
  }
  const E = [229, 200, 155], Lt = [184, 134, 82], KN = [110, 64, 28];
  let row = 0;
  const dd = new Float32Array(nb);
  return {
    step(ms) {
      const t0 = performance.now(), r0 = row;
      while (row < ch) {
        const Y = row / dpr, fy = Y / H;
        for (let b = 0; b < nb; b++) { const B = boards[b]; dd[b] = B.d0 + B.slope * Y + (vnoise(Y * 0.0042, 0.5, B.s) - 0.5) * B.wan; }
        const lightY = 1.04 - 0.16 * fy * fy;
        for (let x = 0; x < cw; x++) {
          const X = x / dpr, bi = Math.floor((X - off) / bw), u = X - off - bi * bw, B = boards[bi], d = dd[bi];
          const xx = u - B.u0;
          let Rr = Math.sqrt(xx * xx + d * d) + (vnoise(u * 0.05, Y * 0.0035, B.s + 7) - 0.5) * 0.9 * B.sp;
          let kc = 0, kr = 0;
          if (B.knot) {
            const kx = u - B.knot.x, ky = (Y - B.knot.y) * 0.5, d2 = kx * kx + ky * ky, r = B.knot.r;
            if (d2 < r * r * 60) { Rr += r * 2.4 * Math.exp(-d2 / (r * r * 7)); const dk = Math.sqrt(kx * kx + (Y - B.knot.y) * (Y - B.knot.y) * 0.9); kc = 1 - ss(r * 0.7, r * 1.05, dk); kr = ss(r * 0.8, r * 1.0, dk) * (1 - ss(r * 1.0, r * 1.35, dk)); }
          }
          const ph = Rr / B.sp, fr = ph - Math.floor(ph);
          // rings per device pixel across the board: past about a third of a ring per pixel they fade to their average
          const fp = Math.abs(xx) / Math.max(1, Rr) / B.sp / dpr + 0.02, fade = 1 - ss(0.16, 0.42, fp);
          let late = ss(0.74, 0.9, fr) * (1 - ss(0.95, 1.0, fr));
          late = late * fade + 0.13 * (1 - fade);
          const fib = vnoise(u * 0.6, Y * 0.016, B.s + 3) * 0.6 + vnoise(u * 0.3, Y * 0.006, B.s + 5) * 0.4, broad = vnoise(u * 0.012, Y * 0.0017, B.s + 11);
          const m = clamp(late * 0.46 + (fib - 0.5) * 0.2 + (broad - 0.5) * 0.24, 0, 1);
          let r = E[0] + (Lt[0] - E[0]) * m, g = E[1] + (Lt[1] - E[1]) * m, bl = E[2] + (Lt[2] - E[2]) * m;
          if (kc > 0 || kr > 0) { const q = Math.max(kc * 0.85, kr); r += (KN[0] - r) * q; g += (KN[1] - g) * q; bl += (KN[2] - bl) * q; }
          // the V groove: the chamfer facing the window (left) lit, the other in shade, a dark line at the joint
          const e0 = u * dpr, e1 = (bw - u) * dpr, ch2 = 2.6 * dpr;
          let sm = 1;
          if (e0 < ch2) sm *= 1 + 0.16 * (1 - e0 / ch2);
          if (e1 < ch2) sm *= 0.74 + 0.26 * (e1 / ch2);
          if (e1 < 1.1 * dpr) sm *= 0.42 + 0.58 * (e1 / (1.1 * dpr));
          // the room: brighter by the window, falling off to the right, a little darker towards the floor
          const fx = X / W, light = (0.76 + 0.2 * Math.pow(1 - fx, 1.4)) * lightY * B.tone * sm;
          const i4 = (row * cw + x) * 4;
          D[i4] = clamp(r * light * (1 + B.warm), 0, 255); D[i4 + 1] = clamp(g * light, 0, 255); D[i4 + 2] = clamp(bl * light * (1 - B.warm * 1.6), 0, 255); D[i4 + 3] = 255;
        }
        row++;
        if (performance.now() - t0 > ms) break;
      }
      ctx.putImageData(img, 0, 0, 0, r0, cw, row - r0);
      return row >= ch;
    },
  };
}
// the window's light on the wall: two tall panes and a transom, thrown across the boards at a slant, drawn small and
// blurred (three box passes, a soft penumbra) and stretched to the section
function sunPatch(cv, W, H) {
  const q = 5, w = Math.max(8, Math.round(W / q)), h = Math.max(8, Math.round(H / q));
  cv.width = w; cv.height = h;
  const c = cv.getContext('2d'), wide = W >= 760;
  c.clearRect(0, 0, w, h);
  const x0 = wide ? 0.03 * w : -0.08 * w, pw = wide ? 0.16 * w : 0.42 * w, gap = wide ? 0.018 * w : 0.05 * w, sk = wide ? 0.13 * w : 0.2 * w;
  const y0 = wide ? 0.04 * h : 0.03 * h, y1 = wide ? 0.88 * h : 0.6 * h, tr = y0 + (y1 - y0) * 0.3, bar = wide ? 0.022 * h : 0.008 * h;
  c.fillStyle = '#fff';
  const pane = (a, b, top, bot) => { c.beginPath(); const s0 = sk * (top - y0) / (y1 - y0), s1 = sk * (bot - y0) / (y1 - y0); c.moveTo(a + s0, top); c.lineTo(b + s0, top); c.lineTo(b + s1, bot); c.lineTo(a + s1, bot); c.closePath(); c.fill(); };
  for (let i = 0; i < 2; i++) { const a = x0 + i * (pw + gap), b = a + pw; pane(a, b, y0, tr - bar / 2); pane(a, b, tr + bar / 2, y1); }
  const id = c.getImageData(0, 0, w, h), A = new Float32Array(w * h), T = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) A[i] = id.data[i * 4 + 3] / 255;
  const rad = wide ? 2 : 2;
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) { let s = 0; for (let x = -rad; x <= rad; x++) s += A[y * w + clamp(x, 0, w - 1)]; for (let x = 0; x < w; x++) { T[y * w + x] = s / (rad * 2 + 1); s += A[y * w + Math.min(w - 1, x + rad + 1)] - A[y * w + Math.max(0, x - rad)]; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -rad; y <= rad; y++) s += T[clamp(y, 0, h - 1) * w + x]; for (let y = 0; y < h; y++) { A[y * w + x] = s / (rad * 2 + 1); s += T[Math.min(h - 1, y + rad + 1) * w + x] - T[Math.max(0, y - rad) * w + x]; } }
  }
  for (let i = 0; i < w * h; i++) { const a = A[i]; id.data[i * 4] = 74; id.data[i * 4 + 1] = 58; id.data[i * 4 + 2] = 34; id.data[i * 4 + 3] = Math.round(a * 255); }
  c.putImageData(id, 0, 0);
}
const spruce = {
  build(L) {
    L.innerHTML = '<canvas class="vb-wood"></canvas><canvas class="vb-sun"></canvas><i class="vb-room"></i>';
    this.cv = L.querySelector('.vb-wood'); this.sun = L.querySelector('.vb-sun');
  },
  size(W, H) { this.job = woodJob(this.cv, W, H, Math.min(devicePixelRatio || 1, 1.5)); put(this.cv, 'opacity', '0'); sunPatch(this.sun, W, H); },
  // a few ms of the wall in idle time; true once it is made
  idle(ms) { if (this.job && this.job.step(ms)) { this.job = null; put(this.cv, 'opacity', '1'); } return !this.job; },
  frame(T, u, vis, near) {
    if (this.job && (near || SHOOT)) { if (this.job.step(SHOOT ? 1e9 : 6)) { this.job = null; put(this.cv, 'opacity', '1'); } }
    if (!vis) return;
    // the light comes out as the section arrives (a cloud moving off), then the sun moves a little and the light breathes
    const k = u < 0 ? 0.25 : 0.25 + 0.75 * out3(u / 2.6);
    const drift = Math.sin(T * 0.045) * 10 + Math.sin(T * 0.021 + 1.3) * 7, lift = Math.sin(T * 0.033 + 0.4) * 4;
    const br = 1 - 0.07 * (0.5 + 0.5 * Math.sin(T * 0.13 + 0.8)) * (0.5 + 0.5 * Math.sin(T * 0.071));
    put(this.sun, 'transform', `translate3d(${f1(drift - 46 * (1 - k))}px, ${f1(lift)}px, 0)`);
    put(this.sun, 'opacity', f3(k * br));
  },
};

// ---- 03 Porch at dusk -------------------------------------------------------------------------------------------------
// A deep warm dark that is a little cooler at the top, where the sky would be. Out of focus: one string of bulbs hanging
// across the top, a second further back and smaller behind the cards, two lanterns. The fire bowl sits low at the left:
// its glow and the warm air rising off it are drawn each frame into a small canvas (soft vertical folds that sway,
// added together, brightest at the bottom: atmosphere-background, tinted with the firelight), stretched to the section.
// A few sparks rise from it. Every bulb is a disc with a slightly brighter rim, as a lens draws a point of light.
function catenary(a, b, sag, n) {
  const P = [];
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; P.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + sag * 4 * t * (1 - t)]); }
  return P;
}
const porch = {
  build(L) {
    L.innerHTML = '<i class="vb-dusk"></i><canvas class="vb-air"></canvas><div class="vb-bulbs"></div>';
    this.air = L.querySelector('.vb-air'); this.box = L.querySelector('.vb-bulbs');
  },
  size(W, H) {
    const wide = W >= 760, k = wide ? clamp(W / 1728, 0.75, 1.2) : 0.62, R = rng(31);
    this.W = W; this.H = H; this.wide = wide;
    this.fire = wide ? [0.1 * W, H * 1.0] : [0.18 * W, H * 0.995];
    const near = catenary([-0.05 * W, wide ? -16 : -6], [1.05 * W, wide ? -34 : -10], wide ? 84 : 50, wide ? 13 : 6);
    const far = wide ? catenary([-0.03 * W, 0.6 * H], [1.03 * W, 0.47 * H], 0.13 * H, 22) : catenary([-0.05 * W, 0.47 * H], [1.05 * W, 0.4 * H], 0.06 * H, 6);
    const lan = wide ? [[0.955 * W, 0.72 * H, 120], [0.035 * W, 0.3 * H, 84]] : [[0.88 * W, 0.62 * H, 70]];
    const B = [];
    near.forEach(([x, y], i) => { const t = i / (near.length - 1); B.push({ x: x + (R() - 0.5) * (wide ? 30 : 14), y: y + (R() - 0.5) * 12, d: (wide ? 156 - 90 * t : 84 - 34 * t) * (0.75 + R() * 0.5), a: (0.34 + 0.26 * t) * (0.7 + R() * 0.6), on: 0.3 + t * 1.3, w: 0.25 + R() * 0.4, p: R() * 6.28, c: 0 }); });
    far.forEach(([x, y], i) => B.push({ x: x + (R() - 0.5) * 18, y, d: (wide ? 30 : 24) * (0.75 + R() * 0.5) * (wide ? k : 1), a: 0.42 + R() * 0.24, on: 0.55 + (i / far.length) * 1.3, w: 0.3 + R() * 0.5, p: R() * 6.28, c: 1 }));
    lan.forEach(([x, y, d], i) => B.push({ x, y, d: d * k, a: 0.3, on: 1.4 + i * 0.3, w: 0.18, p: i * 2, c: 2 }));
    this.box.innerHTML = '';
    this.bulbs = B.map((b) => { const el = document.createElement('i'); el.className = `vb-bk vb-bk${b.c}`; el.style.width = el.style.height = `${f1(b.d)}px`; el.style.left = `${f1(b.x - b.d / 2)}px`; el.style.top = `${f1(b.y - b.d / 2)}px`; el.style.opacity = '0'; this.box.append(el); return { ...b, el }; });
    // sparks: each loops on its own period, rising and swaying, out of focus
    this.sparks = Array.from({ length: wide ? 12 : 7 }, (_, i) => {
      const el = document.createElement('i'); el.className = 'vb-spark'; const s = 3 + R() * (i % 4 === 0 ? 9 : 4); el.style.width = el.style.height = `${f1(s)}px`; el.style.opacity = '0'; this.box.append(el);
      return { el, per: 5 + R() * 4, ph: R(), x: (R() - 0.5) * (wide ? 90 : 50), rise: (wide ? 0.5 : 0.22) * H * (0.6 + R() * 0.5), sw: 10 + R() * 22, s };
    });
    this.still = false;
    const q = 4; this.air.width = Math.max(8, Math.round(W / q)); this.air.height = Math.max(8, Math.round(H / q)); this.q = q;
    // one fold, made once: a soft bell across, brightest at its foot and gone by its top, in the firelight's colour
    if (!this.fold) {
      const fc = this.fold = document.createElement('canvas'); fc.width = 48; fc.height = 128;
      const x = fc.getContext('2d'), id = x.createImageData(48, 128);
      for (let j = 0; j < 128; j++) for (let i = 0; i < 48; i++) {
        const a = Math.exp(-Math.pow((i - 23.5) / 11, 2)) * Math.pow(j / 127, 1.6), o = (j * 48 + i) * 4;
        id.data[o] = 255; id.data[o + 1] = 142 + 30 * (1 - j / 127); id.data[o + 2] = 64; id.data[o + 3] = Math.round(a * 255 / 6);
      }
      x.putImageData(id, 0, 0);
    }
    this.folds = Array.from({ length: 7 }, (_, i) => ({ dx: (i - 3) * (wide ? 0.035 : 0.07) * W + (R() - 0.5) * 30, w: (wide ? 0.05 : 0.12) * W * (0.7 + R() * 0.8), h: H * (wide ? 0.5 + R() * 0.4 : 0.22 + R() * 0.16), sp: 0.12 + R() * 0.16, ph: R() * 6.28, a: 0.05 + R() * 0.06 }));
  },
  frame(T, u, vis) {
    if (!vis || !this.bulbs) return;
    if (RM) { if (this.still) return; this.still = true; }   // reduced motion: drawn once, lit, then left alone
    const on = (t) => (u < 0 ? 0 : ss(t, t + 0.35, u));
    // the fire: a slow swell when the section arrives, then a breathing glow (three slow waves, no flicker)
    const swell = u < 0 ? 0.35 : 0.35 + 0.65 * out3(u / 2.4);
    const fire = swell * (0.88 + 0.07 * Math.sin(T * 2.1) + 0.04 * Math.sin(T * 3.7 + 1.1) + 0.03 * Math.sin(T * 0.9 + 2.3));
    const c = this.air.getContext('2d'), q = this.q, w = this.air.width, h = this.air.height, [fx, fy] = this.fire.map((v) => v / q);
    c.clearRect(0, 0, w, h);
    c.globalCompositeOperation = 'lighter';
    let g = c.createRadialGradient(fx, fy, 0, fx, fy, (this.wide ? 0.62 : 1.1) * w);
    g.addColorStop(0, `rgba(255, 128, 46, ${f3(0.5 * fire)})`); g.addColorStop(0.22, `rgba(232, 96, 34, ${f3(0.26 * fire)})`); g.addColorStop(0.55, `rgba(150, 58, 22, ${f3(0.1 * fire)})`); g.addColorStop(1, 'rgba(80, 30, 10, 0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // the warm air rising off the bowl: tall soft folds that sway and add up where they cross
    for (const F of this.folds) {
      const x = fx + (F.dx + Math.sin(T * F.sp + F.ph) * 26 + Math.sin(T * F.sp * 0.43 + F.ph * 2) * 18) / q, fw = F.w / q, fh = F.h / q;
      c.globalAlpha = clamp(F.a * fire * (0.8 + 0.2 * Math.sin(T * F.sp * 1.7 + F.ph)) * 6);
      c.drawImage(this.fold, x - fw / 2, fy - fh, fw, fh + 2);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    // the bulbs: DOM discs over the canvas, each coming on in turn and then breathing on its own slow wave
    for (const b of this.bulbs) {
      const k = on(b.on), br = k * (0.86 + 0.14 * Math.sin(T * b.w + b.p)) * (b.c === 2 ? 0.9 + 0.1 * (fire / Math.max(0.01, swell)) : 1);
      put(b.el, 'opacity', f3(b.a * br));
    }
    for (const s of this.sparks) {
      const t = ((T / s.per + s.ph) % 1 + 1) % 1, live = u < 0 ? 0 : ss(0.8, 1.6, u);
      const x = this.fire[0] + s.x + Math.sin(t * 6.28 * 1.3 + s.ph * 9) * s.sw, y = this.fire[1] - 20 - t * s.rise;
      put(s.el, 'transform', `translate3d(${f1(x - s.s / 2)}px, ${f1(y - s.s / 2)}px, 0)`);
      put(s.el, 'opacity', f3(live * ss(0, 0.12, t) * (1 - ss(0.45, 1, t)) * 0.85));
    }
  },
};

// ---- round two (Dec 2, Sam ticked "make three new ones") -------------------------------------------------------------
// shared: a build cut into slices of a few ms (a generator that yields between pieces of work), and a blur that uses the
// canvas filter where there is one and a down-and-up scale where there isn't
const slicer = (gen) => ({ step(ms) { const t0 = performance.now(); for (;;) { if (gen.next().done) return true; if (performance.now() - t0 > ms) return false; } } });
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
let HASF = null;
function blurred(src, r, pad = Math.ceil(r * 2.5)) {
  if (HASF === null) { try { const x = canvas(2, 2).getContext('2d'); x.filter = 'blur(2px)'; HASF = x.filter === 'blur(2px)'; } catch { HASF = false; } }
  const c = canvas(src.width + 2 * pad, src.height + 2 * pad), x = c.getContext('2d');
  if (r < 0.3) { x.drawImage(src, pad, pad); return c; }
  if (HASF) { x.filter = `blur(${r}px)`; x.drawImage(src, pad, pad); x.filter = 'none'; return c; }
  const k = Math.max(1, r / 1.2), s = canvas(c.width / k, c.height / k), sx = s.getContext('2d');
  sx.imageSmoothingQuality = 'high'; sx.drawImage(src, pad / k, pad / k, src.width / k, src.height / k);
  x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, c.width, c.height);
  return c;
}
// where the head and the cards sit in the section, for grounds that keep their drawing out from under the type
function boxes() {
  const o = layer.getBoundingClientRect();
  const rr = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };
  return { cards: [...sec.querySelectorAll('.quotes > li')].map(rr), h2: rr(sec.querySelector('h2')), score: rr(sec.querySelector('.vo-score')), kick: rr(sec.querySelector('.kick')) };
}

// ---- 04 Sun through spruce --------------------------------------------------------------------------------------------
// A pale limewashed wall in the afternoon sun, and the shadows of a spruce standing just outside moving across it. The
// boughs are drawn once as sprites (a main axis, side shoots, hanging branchlets, needles on all of them) and blurred
// by how far each one hangs from the wall: the near ones crisp, the far ones soft and larger. Every frame they are laid
// into a half-size coverage canvas, each swaying on its own lever in a wind that crosses the wall from right to left,
// then small soft ellipses are cut out of the far foliage where the sun gets through (the round sun images you see
// under trees), and the whole coverage is tinted the cool grey of skylight and multiplied over the warm wall. Arrival:
// the sun comes out from behind a cloud, so the wall goes from a flat overcast to warm light and sharp shade.
const LIME = [249, 239, 220];
function drawBough(c, R, Lp, kind) {
  // origin at the base, the bough pointing along +x. kind 0: a long arching bough; 1: a shorter, heavier spray
  const arch = kind ? 0.03 : 0.05 + R() * 0.05, droop = kind ? 0.26 + R() * 0.16 : 0.1 + R() * 0.14;
  const P = (t) => [t * Lp * (1 - 0.08 * t * t), (-arch * Math.sin(Math.PI * Math.min(1, t * 1.4)) + droop * t * t) * Lp];
  const nd = [];
  // a shoot: a curved line from (x0, y0), needles all round it (a fuzz on both sides in the shadow), and, if it is
  // long enough, its own side shoots. Spruce shoots fork forward at 40 to 60 degrees and the shoots below hang a little
  const shoot = (x0, y0, ang, len, curl, depth) => {
    const n = Math.max(3, Math.round(len / 2)); let px = x0, py = y0;
    c.lineWidth = Math.max(0.8, Lp * (depth === 0 ? 0.007 : 0.0045)); c.beginPath(); c.moveTo(x0, y0);
    const pts = [];
    for (let i = 1; i <= n; i++) {
      const s = i / n, a = ang + curl * s * s, x = px + Math.cos(a) * len / n, y = py + Math.sin(a) * len / n;
      c.lineTo(x, y); pts.push([x, y, a, s]); px = x; py = y;
    }
    c.stroke();
    for (const [x, y, a, s] of pts) {
      const nl = Lp * (0.017 + 0.008 * R()) * (1 - 0.3 * s);
      for (const sd of [-1, 1]) if (R() < 0.92) { const na = a + sd * (0.7 + R() * 0.55); nd.push(x, y, x + Math.cos(na) * nl, y + Math.sin(na) * nl); }
    }
    if (depth < 1 && len > Lp * 0.06) {
      for (let s = 0.12; s < 0.9; s += 0.16 + R() * 0.12) {
        const [x, y, a] = pts[Math.min(pts.length - 1, Math.floor(s * pts.length))], sd = R() < 0.5 ? -1 : 1;
        shoot(x, y, a + sd * (0.6 + R() * 0.4) + 0.15, len * (0.32 + R() * 0.22) * (1 - s * 0.5), curl * 0.6 + 0.2, depth + 1);
      }
    }
  };
  // the main axis, tapering
  const N = 40;
  for (let i = 0; i < N; i++) { const a = P(i / N), b = P((i + 1) / N); c.lineWidth = Lp * (0.024 - 0.018 * i / N); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  // side shoots: sprays forward and up, longer ones forward and down that hang, thinning towards the tip
  for (let t = 0.05; t < 0.96; t += 0.035 + R() * 0.035) {
    const [x, y] = P(t), [x2, y2] = P(t + 0.01), dir = Math.atan2(y2 - y, x2 - x), f = 1 - 0.6 * t;
    if (R() < 0.75) shoot(x, y, dir - 0.6 - R() * 0.4, Lp * (0.1 + R() * 0.1) * f, 0.35, 0);
    shoot(x, y, dir + 0.7 + R() * 0.5, Lp * (kind ? 0.2 + R() * 0.14 : 0.13 + R() * 0.13) * f, 0.6 + R() * 0.5, 0);
  }
  for (let t = 0.4; t < 1; t += 0.01) { const [x, y] = P(t), [x2, y2] = P(t + 0.01), dir = Math.atan2(y2 - y, x2 - x), nl = 0.022 * Lp; for (const sd of [-1, 1]) { const na = dir + sd * (0.8 + R() * 0.4); nd.push(x, y, x + Math.cos(na) * nl, y + Math.sin(na) * nl); } }
  c.lineWidth = Math.max(0.75, Lp * 0.0036); c.beginPath();
  for (let i = 0; i < nd.length; i += 4) { c.moveTo(nd[i], nd[i + 1]); c.lineTo(nd[i + 2], nd[i + 3]); }
  c.stroke();
}
function boughSprite(seed, Lp, kind) {
  const R = rng(seed), c = canvas(Lp * 1.15, Lp * 0.95), x = c.getContext('2d');
  x.strokeStyle = '#000'; x.lineCap = 'round'; x.lineJoin = 'round';
  x.translate(Lp * 0.04, Lp * 0.3); drawBough(x, R, Lp, kind);
  return { c, ox: Lp * 0.04, oy: Lp * 0.3 };
}
// a soft disc, for the sun spots and the far canopy
const SOFT = (() => { let c = null; return () => { if (c) return c; c = canvas(64, 64); const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.45, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c; }; })();

const dapple = {
  build(L) {
    L.innerHTML = '<canvas class="vb-lime"></canvas><canvas class="vb-shade"></canvas><i class="vb-cloud"></i>';
    this.g = L.querySelector('.vb-lime'); this.s = L.querySelector('.vb-shade'); this.cloud = L.querySelector('.vb-cloud');
  },
  size(W, H) {
    this.W = W; this.H = H; this.wide = W >= 760; this.ready = false; this.still = false;
    put(this.s, 'opacity', '0');
    this.job = slicer(this.make(W, H));
  },
  *make(W, H) {
    const wide = this.wide, q = this.q = wide ? 0.5 : 0.75, R = rng(77);
    // the wall: limewash, cloudy and a little streaky where the brush went, brighter towards the sun at the upper left
    const gw = Math.ceil(W / 4), gh = Math.ceil(H / 4), g = this.g; g.width = gw; g.height = gh;
    const gx = g.getContext('2d'), img = gx.createImageData(gw, gh), D = img.data;
    for (let j = 0; j < gh; j++) {
      for (let i = 0; i < gw; i++) {
        const X = i * 4, Y = j * 4, cl = fbm(X / 340, Y / 340, 3, 4), br = vnoise((X * 0.8 + Y * 0.5) / 60, (Y * 0.9 - X * 0.4) / 210, 9);
        const sun = wide ? 1.03 - 0.07 * Math.hypot(X / W - 0.25, (Y / H - 0.15) * 0.7) : 1.02 - 0.04 * ((Y / H) % 1);
        const m = sun * (1 - 0.075 * (cl - 0.5) * 2 - 0.035 * (br - 0.5) * 2), warm = (cl - 0.5) * 0.04, o = (j * gw + i) * 4;
        D[o] = clamp(LIME[0] * m * (1 + warm), 0, 255); D[o + 1] = clamp(LIME[1] * m, 0, 255); D[o + 2] = clamp(LIME[2] * m * (1 - warm * 1.5), 0, 255); D[o + 3] = 255;
      }
      if (j % 24 === 0) yield;
    }
    gx.putImageData(img, 0, 0);
    yield;
    // the boughs, three depths. Sizes in screen px, sprites made at the coverage canvas's scale
    const Lw = wide ? clamp(W * 0.34, 420, 760) : W * 0.95;
    const TIERS = [{ blur: 5.5, s: 1.3, a: 0.42 }, { blur: 1.8, s: 1.08, a: 0.66 }, { blur: 0.35, s: 0.92, a: 0.9 }];
    const sprites = [];
    for (let i = 0; i < 6; i++) { sprites.push(boughSprite(311 + i * 97, Lw * q, i % 3 === 2 ? 1 : 0)); yield; }
    const tiered = TIERS.map(() => []);
    for (let ti = 0; ti < TIERS.length; ti++) for (const sp of sprites) { const b = blurred(sp.c, TIERS[ti].blur * q * 2), pad = (b.width - sp.c.width) / 2; tiered[ti].push({ c: b, ox: sp.ox + pad, oy: sp.oy + pad }); yield; }
    // where they hang. On a wide screen a tree stands off to the right: its boughs reach in from the right edge at
    // every height, one more hangs in from above between the headline and the score. On a phone they come in from
    // both sides down the long column
    const B = [];
    const add = (tier, x, y, ang, sc, flip, sp) => B.push({ tier, x, y, a: ang, s: TIERS[tier].s * sc, f: flip, al: TIERS[tier].a, sp: tiered[tier][sp % 6], amp: (tier === 2 ? 0.022 : tier === 1 ? 0.016 : 0.011) * (0.8 + R() * 0.5), ph: R() * 6.28 });
    if (wide) {
      const PL = [
        [0, 1.06, -0.06, 3.45, 1.1, 1, 0], [0, 1.08, 0.36, 3.0, 1.15, -1, 1], [0, 1.1, 0.95, 3.05, 1.1, 1, 3], [0, -0.05, 0.9, -0.3, 1.0, 1, 4],
        [1, 1.03, 0.16, 3.3, 1.0, 1, 4], [1, 1.04, 0.7, 3.2, 0.95, -1, 5], [1, 0.5, -0.1, 1.85, 0.7, 1, 2],
        [2, 1.0, 0.02, 3.1, 0.95, 1, 1], [2, 0.86, -0.07, 2.78, 0.8, -1, 5], [2, 1.01, 0.5, 3.35, 0.85, 1, 3],
      ];
      for (const [t, x, y, a, sc, f, sp] of PL) add(t, x * W, y * H, a, sc, f, sp);
    } else {
      let i = 0;
      for (let y = -40; y < H + 80; y += 170 + R() * 70, i++) {
        const left = i % 3 === 1, tier = [0, 1, 2, 0, 1][i % 5];
        add(tier, left ? -12 : W + 12, y, left ? -0.2 + R() * 0.3 : Math.PI - 0.15 + R() * 0.35, 0.8 + R() * 0.3, R() < 0.5 ? 1 : -1, i);
      }
    }
    this.boughs = B.sort((a, b) => a.tier - b.tier);
    yield;
    // the far canopy: one still layer of very soft foliage on the right, and the trunk's soft shadow
    const cw = Math.ceil(W * q), ch = Math.ceil(H * q), mass = canvas(cw + 40, ch + 40), mx = mass.getContext('2d');
    mx.translate(20, 20);
    const disc = SOFT();
    const blobs = wide
      ? [[1.0, 0.12, 0.13, 0.24], [0.95, 0.45, 0.1, 0.2], [1.02, 0.7, 0.14, 0.24], [0.88, 0.98, 0.12, 0.16], [0.0, -0.02, 0.08, 0.1]]
      : Array.from({ length: Math.ceil(H / 260) }, (_, i) => [i % 2 ? 0.0 : 1.0, (i + 0.5) * 260 / H, 0.42, 120 / H]);
    for (const [x, y, rx, ry] of blobs) { mx.globalAlpha = 0.34; mx.drawImage(disc, (x - rx) * W * q, (y - ry) * H * q, rx * 2 * W * q, ry * 2 * H * q); }
    if (wide) { mx.globalAlpha = 0.42; mx.save(); mx.translate(0.968 * W * q, 0); mx.rotate(0.035); mx.fillStyle = '#000'; mx.fillRect(-0.022 * W * q, -40, 0.044 * W * q, ch + 80); mx.restore(); }
    mx.globalAlpha = 1;
    this.mass = blurred(mass, 16 * q * 2, 0);
    yield;
    // the sun spots: where the far canopy is thick enough to make shade, a few dozen holes that open and close
    const md = mx.getImageData(0, 0, mass.width, mass.height).data, dots = [];
    for (let k = 0; k < 900 && dots.length < (wide ? 46 : 34); k++) {
      const x = R() * W, y = R() * H, a = md[((Math.round(y * q) + 20) * mass.width + Math.round(x * q) + 20) * 4 + 3] / 255;
      if (a > 0.22 && R() < a * 1.5) dots.push({ x, y, r: (wide ? 5 : 4) + R() * (wide ? 10 : 7), sd: R() * 50, a: 0.5 + R() * 0.45 });
    }
    this.dots = dots;
    // the coverage canvas
    this.s.width = cw; this.s.height = ch; this.sx = this.s.getContext('2d');
    this.ready = true;
  },
  idle(ms) { if (this.job && this.job.step(ms)) this.job = null; return !this.job; },
  frame(T, u, vis, near) {
    if (this.job && (near || SHOOT)) { if (this.job.step(SHOOT ? 1e9 : 6)) this.job = null; }
    if (!vis || !this.ready) return;
    // the sun comes out as the section arrives: the overcast lifts, the shade sharpens in
    const k = u < 0 ? 0 : out3(clamp((u - 0.15) / 2.3));
    put(this.cloud, 'opacity', f3(1 - k));
    put(this.s, 'opacity', f3(0.12 + 0.88 * k));
    if (RM) { if (this.still) return; this.still = true; }
    const c = this.sx, q = this.q, cw = this.s.width, ch = this.s.height;
    // the wind crosses the wall from the right, so a bough on the left answers a moment later. Two slow waves and a
    // slower swell, no flicker
    const wind = (x, ph) => { const t = T - (this.W - x) * 0.0012; return (Math.sin(t * 0.61 + ph * 0.2) * 0.55 + Math.sin(t * 1.29 + 1.2 + ph) * 0.28 + Math.sin(t * 0.23 + 2.1) * 0.45) * (0.7 + 0.3 * Math.sin(t * 0.093 + 0.5)); };
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, cw, ch);
    const w0 = wind(this.W * 0.9, 0);
    c.drawImage(this.mass, -20 + w0 * 4 * q, -20 + w0 * 1.5 * q);
    let holes = false;
    for (const b of this.boughs) {
      if (b.tier > 0 && !holes) { this.holes(c, T, w0); holes = true; }
      const a = b.a + wind(b.x, b.ph) * b.amp, ca = Math.cos(a), sa = Math.sin(a);
      c.setTransform(ca * b.s, sa * b.s, -sa * b.s * b.f, ca * b.s * b.f, b.x * q, b.y * q);
      c.globalAlpha = b.al; c.drawImage(b.sp.c, -b.sp.ox, -b.sp.oy);
    }
    if (!holes) this.holes(c, T, w0);
    // the coverage, tinted the cool grey of skylight
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-in';
    c.fillStyle = 'rgb(150, 160, 184)'; c.fillRect(0, 0, cw, ch);
    c.globalCompositeOperation = 'source-over';
  },
  holes(c, T, w0) {
    const q = this.q, disc = SOFT();
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-out';
    for (const d of this.dots) {
      const op = ss(0.38, 0.72, vnoise(T * 0.55 + d.sd, d.sd * 3.1, 5)) * d.a;
      if (op < 0.02) continue;
      c.globalAlpha = op;
      const x = (d.x + w0 * 4) * q, y = (d.y + w0 * 1.5) * q, rx = d.r * q * 1.5, ry = d.r * q;
      c.setTransform(Math.cos(0.5) * rx / 32, Math.sin(0.5) * rx / 32, -Math.sin(0.5) * ry / 32, Math.cos(0.5) * ry / 32, x, y);
      c.drawImage(disc, -32, -32);
    }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over';
  },
};

// ---- 05 Cyanotype ------------------------------------------------------------------------------------------------------
// The section is a sun print of the Lisière 50's drawings, brushed onto paper by hand: Prussian blue, cloudy where the
// emulsion went on thick or thin, streaky at the edges where the brush ran out, and the drawing standing in it as paper
// white with a faint halo (a contact print through tracing paper never comes out razor sharp). The glazed gable in the
// left margin, a section through the loft in the right one, both on one ground line with the floor, eaves and ridge
// levels running across the sheet between them (they show in the gaps between the cards), and a key plan between the
// headline and the score, drawn by the same routine as the plans on the cabin cards (plans.js). Arrival: the print
// comes up in the wash. The sheet starts pale, the drawing only faintly there, and a front of water runs across it
// turning it blue, with a wet sheen at its edge. The blue goes on deepening for a few seconds after, as a real print does.
// Only a small overlay canvas is redrawn while that happens (a sixth of the size, stretched), the print itself is still.
const PAPER = [242, 239, 231], CYD = [20, 52, 99], CYL = [52, 102, 158];
function cyanoGround(cv, W, H, q, m) {
  const gw = Math.ceil(W * q), gh = Math.ceil(H * q); cv.width = gw; cv.height = gh;
  const c = cv.getContext('2d'), img = c.createImageData(gw, gh), D = img.data;
  return (function* () {
    for (let j = 0; j < gh; j++) {
      const Y = j / q;
      const jl = m.side + (vnoise(Y / 46, 1.5, 21) - 0.5) * 10 + (vnoise(Y / 7, 2.5, 22) - 0.5) * 4, jr = W - m.side - (vnoise(Y / 46, 3.5, 23) - 0.5) * 10 - (vnoise(Y / 7, 4.5, 24) - 0.5) * 4;
      for (let i = 0; i < gw; i++) {
        const X = i / q, o = (j * gw + i) * 4;
        // where the emulsion is: inside the brushed edges, ragged, with dry streaks along the brush's run near them
        const jt = m.top + (vnoise(X / 60, 5.5, 25) - 0.5) * 8 + (vnoise(X / 9, 6.5, 26) - 0.5) * 3;
        const dl = m.side ? X - jl : 99, dr = m.side ? jr - X : 99, dt = m.top ? Y - jt : 99, de = Math.min(dl, dr, dt);
        let cov = ss(-1.2, 1.2, Math.min(dl, dr)) * ss(-1.2, 1.2, dt);
        if (m.side && Math.min(dl, dr) < 40) cov *= 1 - (1 - ss(2, 40, Math.min(dl, dr))) * ss(0.42, 0.7, vnoise(X / 30, Y / 2.6, 27));
        // density: big clouds, the brush's long streaks, a fine mottle, thinner near the edges
        const e = clamp(0.64 + 0.42 * (fbm(X / 300, Y / 300, 31, 3) - 0.5) + 0.2 * (vnoise(X / 520, Y / 13, 33) - 0.5) + 0.1 * (vnoise(X / 6, Y / 6, 35) - 0.5), 0, 1) * (0.72 + 0.28 * ss(0, 46, de));
        let r = CYL[0] + (CYD[0] - CYL[0]) * e, g = CYL[1] + (CYD[1] - CYL[1]) * e, b = CYL[2] + (CYD[2] - CYL[2]) * e;
        // a few specks: paper where a grain of dust kept the light off, a darker dot where the emulsion pooled
        const hs = hash2(i, j, 41);
        if (hs < 0.00016 * q * q * 4) { r = 170; g = 196; b = 220; } else if (hs > 1 - 0.0005) { r *= 0.8; g *= 0.8; b *= 0.85; }
        const pf = 1 - 0.025 * vnoise(X / 3, Y / 3, 43);
        D[o] = (PAPER[0] * pf) * (1 - cov) + r * cov; D[o + 1] = (PAPER[1] * pf) * (1 - cov) + g * cov; D[o + 2] = (PAPER[2] * pf) * (1 - cov) + b * cov; D[o + 3] = 255;
      }
      if (j % 12 === 11) yield;
    }
    c.putImageData(img, 0, 0);
  })();
}
// the drawings, as one SVG in the section's pixels. Metres up from the ground line, the gable's left wall at 0
function cyanoSVG(W, H, wide, B, keyURL, KP) {
  const c0 = B.cards[0], c2 = B.cards[2] || c0, cL = B.cards[B.cards.length - 1] || c0;
  const lm = c0 ? c0.x : 0.14 * W, rm = c2 ? W - (c2.x + c2.w) : 0.14 * W;
  const s = wide ? clamp(Math.min(lm, rm) / 9.4, 14, 28) : 40;
  const yg = wide ? cL.y + cL.h - 66 : (c0 ? c0.y - 24 : 0.2 * H);
  const ex = wide ? lm / 2 - 2.8 * s + 0.15 * s : W - 5.6 * s - 22, sx = wide ? (W - rm + 46 + W - 28) / 2 - 2.8 * s : 0.5 * W - 2.8 * s;
  const syg = wide ? yg : (B.cards[3] ? B.cards[3].y + B.cards[3].h - 40 : 0.6 * H);
  const P = (ox, oy) => (x, y) => `${f1(ox + x * s)} ${f1(oy - y * s)}`;
  const poly = (Pp, pts, close = true) => 'M' + pts.map(([x, y]) => Pp(x, y)).join('L') + (close ? 'Z' : '');
  const rect = (Pp, x0, y0, x1, y1) => poly(Pp, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  const roof = [[-0.3, 2.5], [2.8, 5.6], [5.9, 2.5], [5.6, 2.5], [2.8, 5.3], [0, 2.5]];
  // a spruce as an architect draws one: a trunk and tiers that droop at their tips, narrowing to a spire
  const spruce = (Pp, x, h, w, seed) => {
    const R = rng(seed), n = Math.max(9, Math.round(h / 0.62)), b = 1.2;
    let d = `M${Pp(x, 0)}L${Pp(x, h)}`;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.6) / n, y = h - t * (h - b), hw = w * Math.pow(t, 0.9) * (0.85 + R() * 0.3), dr = 0.25 + 0.55 * t;
      for (const sd of [-1, 1]) { const ex = x + sd * hw, ey = y - dr * (0.8 + R() * 0.4); d += `M${Pp(x, y + 0.05)}Q${Pp(x + sd * hw * 0.55, y + 0.02)} ${Pp(ex, ey)}`; }
    }
    return d;
  };
  const person = (Pp, x, y0) => `<circle cx="${Pp(x, y0 + 1.66).split(' ')[0]}" cy="${Pp(x, y0 + 1.66).split(' ')[1]}" r="${f1(0.13 * s)}"/><path d="M${Pp(x, y0 + 1.5)}L${Pp(x, y0 + 0.85)}M${Pp(x - 0.2, y0)}L${Pp(x, y0 + 0.85)}L${Pp(x + 0.18, y0)}M${Pp(x - 0.24, y0 + 1.0)}L${Pp(x, y0 + 1.42)}L${Pp(x + 0.26, y0 + 1.05)}"/>`;
  const label = (x, y, big, small, anchor = 'middle') => `<g class="vb-cy-lab"><circle cx="${f1(x)}" cy="${f1(y)}" r="9"/><text class="vb-cy-n" x="${f1(x)}" y="${f1(y + 3.6)}" text-anchor="middle">${big}</text><text x="${f1(x + 15)}" y="${f1(y + 3.6)}">${small}</text></g>`;
  let out = '';
  // the levels and the ground, right across the sheet (under the cards, showing in the gaps)
  const LV = [[0.4, '+0.400'], [2.5, '+2.500'], [5.6, '+5.600']];
  let lines = `M${f1(wide ? 22 : 0)} ${f1(yg)}H${f1(W - (wide ? 22 : 0))}`;
  out += `<path class="vb-cy-g1" d="${lines}"/>`;
  out += `<path class="vb-cy-dat" d="${LV.map(([v]) => `M${f1(wide ? 30 : 0)} ${f1(yg - v * s)}H${f1(W - (wide ? 30 : 0))}`).join('')}"/>`;
  if (wide && c2) { const lx = sx - 0.3 * s - 7; for (const [v, t] of LV) out += `<g class="vb-cy-lv"><path d="M${f1(lx)} ${f1(yg - v * s)}l-4 -6h8z"/><text x="${f1(lx - 7)}" y="${f1(yg - v * s - 4)}" text-anchor="end">${t}</text></g>`; }
  // A: the glazed gable (on a phone it stands behind the head, so it is drawn fainter there)
  out += wide ? '<g>' : '<g opacity=".4">';
  {
    const Pp = P(ex, yg);
    const sil = poly(Pp, [[-1.5, 0], [-1.5, 0.4], [0, 0.4], [0, 2.5], [-0.3, 2.5], [2.8, 5.6], [5.9, 2.5], [5.6, 2.5], [5.6, 0]]) + rect(Pp, 4.6, 3.5, 4.9, 6.45);
    const tw = wide ? 2.3 : 1.9;
    out += `<clipPath id="vbcyA"><path clip-rule="evenodd" d="M-10 -10H${W + 10}V${H + 10}H-10Z${sil}"/></clipPath>`;
    out += `<g clip-path="url(#vbcyA)" class="vb-cy-tree"><path d="${spruce(Pp, -0.7, wide ? 16.5 : 9, tw, 3)}"/><path d="${spruce(Pp, 6.9, wide ? 11.5 : 7.6, tw * 0.85, 4)}"/></g>`;
    let d = rect(Pp, -1.5, 0.2, 5.6, 0.4) + rect(Pp, 0.9, 0, 2.69, 0.135) + rect(Pp, 0.9, 0.135, 2.69, 0.27);
    for (const x of [-1.4, 1.2, 4.1, 5.45]) d += `M${Pp(x, 0)}L${Pp(x, 0.2)}`;
    d += rect(Pp, 0, 0.4, 0.3, 2.5) + rect(Pp, 5.3, 0.4, 5.6, 2.5);
    d += poly(Pp, [[0.42, 0.4], [5.18, 0.4], [5.18, 2.63], [2.8, 5.01], [0.42, 2.63]]);
    for (const x of [2.1, 3.92]) d += `M${Pp(x, 0.4)}L${Pp(x, x < 2.8 ? 2.5 + x - 0.37 : 2.5 + 5.6 - x - 0.37)}`;
    d += `M${Pp(0.42, 2.45)}L${Pp(5.18, 2.45)}M${Pp(3.0, 0.4)}L${Pp(3.0, 2.45)}`;
    d += rect(Pp, 4.65, 3.62, 4.85, 6.35) + rect(Pp, 4.58, 6.35, 4.92, 6.45);
    out += `<path class="vb-cy-l1" d="${d}"/>`;
    out += `<path class="vb-cy-l2" d="${rect(Pp, 0.02, 0.4, 0.22, 2.55)}${rect(Pp, 5.38, 0.4, 5.58, 2.55)}"/>`;
    out += `<path class="vb-cy-poche" d="${poly(Pp, roof)}"/>`;
    // glass: two short strokes of reflection in each bay
    let gl = '';
    for (const [x, y] of [[0.9, 1.3], [2.5, 1.0], [4.3, 1.5], [2.6, 3.4]]) gl += `M${Pp(x, y)}l${f1(0.35 * s)} ${f1(-0.35 * s)}M${Pp(x + 0.14, y - 0.2)}l${f1(0.22 * s)} ${f1(-0.22 * s)}`;
    out += `<path class="vb-cy-l3" d="${gl}"/>`;
    out += `<g class="vb-cy-l3">${person(Pp, -0.85, 0.4)}</g>`;
    // the width, dimensioned under the ground
    const dy = 0.55;
    out += `<path class="vb-cy-dim" d="M${Pp(0, -dy)}L${Pp(5.6, -dy)}M${Pp(0, -dy + 0.2)}L${Pp(0, -dy - 0.2)}M${Pp(5.6, -dy + 0.2)}L${Pp(5.6, -dy - 0.2)}M${Pp(-0.12, -dy - 0.12)}l${f1(0.24 * s)} ${f1(-0.24 * s)}M${Pp(5.48, -dy - 0.12)}l${f1(0.24 * s)} ${f1(-0.24 * s)}"/><text class="vb-cy-t" x="${f1(ex + 2.8 * s)}" y="${f1(yg + dy * s - 4)}" text-anchor="middle">5 600</text>`;
    out += label(ex + 0.1 * s, yg + (dy + 1.25) * s, 'A', 'Pignon vitré · 1:50', 'start');
  }
  out += '</g>';
  // B: the section through the loft
  {
    const Pp = P(sx, syg);
    out += `<path class="vb-cy-poche" d="${poly(Pp, roof)}${rect(Pp, 0, 0.4, 0.3, 2.5)}${rect(Pp, 5.3, 0.4, 5.6, 2.5)}${rect(Pp, 0, 0.18, 5.6, 0.4)}${rect(Pp, 0.3, 2.55, 5.3, 2.72)}"/>`;
    let d = '';
    for (const x of [2.1, 3.92]) d += `M${Pp(x, 0.4)}L${Pp(x, 2.55)}M${Pp(x, 2.72)}L${Pp(x, x < 2.8 ? 2.5 + x - 0.1 : 2.5 + 5.6 - x - 0.1)}`;
    d += `M${Pp(0.3, 2.45)}L${Pp(5.3, 2.45)}`;
    out += `<path class="vb-cy-l3" d="${d}"/>`;
    let e = `M${Pp(0.9, 2.72)}L${Pp(0.9, 2.94)}L${Pp(3.3, 2.94)}L${Pp(3.3, 2.72)}` + rect(Pp, 0.98, 2.94, 1.5, 3.04);
    e += `M${Pp(3.45, 0.4)}L${Pp(3.92, 2.55)}M${Pp(3.75, 0.4)}L${Pp(4.22, 2.55)}`;
    for (let i = 1; i < 7; i++) { const t = i / 7; e += `M${Pp(3.45 + 0.47 * t, 0.4 + 2.15 * t)}L${Pp(3.75 + 0.47 * t, 0.4 + 2.15 * t)}`; }
    out += `<path class="vb-cy-l1" d="${e}"/>`;
    out += `<path class="vb-cy-l2 vb-cy-dash" d="${rect(Pp, -0.1, -0.85, 0.4, 0)}${rect(Pp, 5.2, -0.85, 5.7, 0)}"/>`;
    let h = '';
    for (let x = -0.9; x < 6.5; x += 0.28) h += `M${Pp(x, 0)}l${f1(-0.22 * s)} ${f1(0.22 * s)}`;
    out += `<path class="vb-cy-l3" d="${h}"/>`;
    out += `<g class="vb-cy-l3">${person(Pp, 1.55, 0.4)}</g>`;
    if (!wide) out += `<path class="vb-cy-g1" d="M0 ${f1(syg)}H${f1(W)}"/>`;
    out += label(sx + 0.1 * s, syg + 1.8 * s, 'B', 'Coupe mezzanine · 1:50', 'start');
  }
  // the key plan between the headline and the score, the section's cut marked through it, and north
  if (keyURL && KP) {
    out += `<image href="${keyURL}" x="${f1(KP.x)}" y="${f1(KP.y)}" width="${f1(KP.w)}" height="${f1(KP.h)}"/>`;
    const zx = KP.x + KP.ox + (KP.zcut - KP.z0) * KP.f, y0 = KP.y + KP.oy - 12, y1 = KP.y + KP.oy + KP.span + 12;
    out += `<path class="vb-cy-cut" d="M${f1(zx)} ${f1(y0)}V${f1(y1)}"/><path class="vb-cy-l2" d="M${f1(zx)} ${f1(y0)}h10M${f1(zx)} ${f1(y1)}h10"/>`;
    out += `<text class="vb-cy-t" x="${f1(zx + 13)}" y="${f1(y0 + 4)}">B</text><text class="vb-cy-t" x="${f1(zx + 13)}" y="${f1(y1 + 4)}">B</text>`;
    const nx = KP.x + KP.w + 22, ny = KP.y + KP.h / 2;
    out += `<g class="vb-cy-north" transform="translate(${f1(nx)} ${f1(ny)})"><circle r="13"/><path d="M0 -19L5 6L0 2L-5 6Z"/><text y="-23" text-anchor="middle">N</text></g>`;
    out += `<text class="vb-cy-t" x="${f1(KP.x)}" y="${f1(KP.y + KP.h + 34)}">Plan de repérage · Lisière 50</text>`;
  }
  // the title block, bottom right
  if (wide) {
    const tw = Math.min(210, rm - 44), tx = W - 34 - tw, ty = H - 62;
    if (tw > 120) out += `<g class="vb-cy-tb"><rect x="${f1(tx)}" y="${f1(ty)}" width="${f1(tw)}" height="40"/><path d="M${f1(tx)} ${f1(ty + 20)}H${f1(tx + tw)}M${f1(tx + tw - 52)} ${f1(ty + 20)}V${f1(ty + 40)}"/><text class="vb-cy-t1" x="${f1(tx + 8)}" y="${f1(ty + 14)}">Lisière 50 · the cabin</text><text class="vb-cy-t" x="${f1(tx + 8)}" y="${f1(ty + 34)}">Cyanotype · 1:50</text><text class="vb-cy-t" x="${f1(tx + tw - 44)}" y="${f1(ty + 34)}">No. 07</text></g>`;
  }
  return `<defs><filter id="vbcyH" x="-2%" y="-2%" width="104%" height="104%"><feGaussianBlur stdDeviation="1.3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#vbcyH)">${out}</g>`;
}
// the key plan: plans.js draws it in ink on paper, then ink becomes light and paper becomes clear
function keyPlan(KPw, KPh) {
  const L = LAYOUTS.m50, dk = L.decks || [], sa = L.sauna ? [L.sauna] : [];
  const x0 = Math.min(0, ...dk.map((q) => q[0]), ...sa.map((q) => q[0])), x1 = Math.max(L.W, ...dk.map((q) => q[1]), ...sa.map((q) => q[2]));
  const z0 = Math.min(0, ...dk.map((q) => q[2]), ...sa.map((q) => q[1])), z1 = Math.max(L.L, ...dk.map((q) => q[3]));
  const f = Math.min(KPw / (z1 - z0), KPh / (x1 - x0)), w = (z1 - z0) * f, h = (x1 - x0) * f, d = 2;
  const cv = canvas(w * d, h * d), c = cv.getContext('2d');
  c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
  drawPlan(c, 'm50', (lx, lz) => [(lz - z0) * f * d, (lx - x0) * f * d], f * d, { paper: '#ffffff', deck: '#ffffff', mini: true, labels: false, sauna: true, lw: 1.5, red: '#171615' });
  const id = c.getImageData(0, 0, cv.width, cv.height), D = id.data;
  for (let i = 0; i < D.length; i += 4) { const a = 1 - (D[i] * 0.3 + D[i + 1] * 0.59 + D[i + 2] * 0.11) / 255; D[i] = 238; D[i + 1] = 243; D[i + 2] = 246; D[i + 3] = Math.round(clamp(a * 1.15) * 230); }
  c.putImageData(id, 0, 0);
  return { url: cv.toDataURL(), w, h, f, z0, x0, span: h };
}
const cyano = {
  build(L) {
    L.innerHTML = '<canvas class="vb-cy-g"></canvas><i class="vb-cy-deep"></i><svg class="vb-cy-l"></svg><canvas class="vb-cy-w"></canvas>';
    this.g = L.querySelector('.vb-cy-g'); this.deep = L.querySelector('.vb-cy-deep'); this.svg = L.querySelector('.vb-cy-l'); this.w = L.querySelector('.vb-cy-w');
  },
  size(W, H) {
    this.W = W; this.H = H; this.wide = W >= 760; this.ready = false; this.state = null;
    this.job = slicer(this.make(W, H));
  },
  *make(W, H) {
    const wide = this.wide, B = boxes();
    const m = { side: wide ? 22 : 0, top: wide ? 30 : 18 };
    this.deep.style.inset = `${m.top + 6}px ${m.side + 6}px 0`;
    yield* cyanoGround(this.g, W, H, wide ? 0.5 : 1, m);
    // the key plan's box: the space between the headline and the score, if there is a sensible one
    let KP = null;
    if (wide && B.h2 && B.score) {
      const x0 = B.h2.x + B.h2.w + 46, x1 = B.score.x - 76, y0 = B.kick ? B.kick.y + 4 : B.h2.y - 30, y1 = B.score.y + B.score.h - 22;
      if (x1 - x0 > 150 && y1 - y0 > 90) {
        const kp = keyPlan(Math.min(260, x1 - x0), y1 - y0 - 40);
        KP = { x: x0 + (x1 - x0 - kp.w) / 2, y: y0 + (y1 - y0 - 30 - kp.h) / 2, w: kp.w, h: kp.h, ox: 0, oy: 0, f: kp.f, z0: kp.z0, zcut: 4.1, span: kp.h, url: kp.url };
      }
    }
    yield;
    this.svg.setAttribute('viewBox', `0 0 ${W} ${H}`); this.svg.setAttribute('width', W); this.svg.setAttribute('height', H);
    this.svg.innerHTML = cyanoSVG(W, H, wide, B, KP && KP.url, KP);
    yield;
    // the wash: a small field of when each spot gets wet, a front that runs across a wide sheet and down a tall one
    const k = wide ? 6 : 4, ww = Math.ceil(W / k), wh = Math.ceil(H / k), F = new Float32Array(ww * wh), span = wide ? W : 1000;
    for (let j = 0; j < wh; j++) for (let i = 0; i < ww; i++) {
      const X = i * k, Y = j * k, along = wide ? X + 0.18 * Y : Y + 0.1 * X;
      F[j * ww + i] = along / span + 0.13 * (fbm(X / 240, Y / 240, 51, 3) - 0.5) + 0.035 * (vnoise(X / 34, Y / 34, 53) - 0.5);
    }
    // the paper margins stay paper
    const M = new Float32Array(ww * wh);
    for (let j = 0; j < wh; j++) for (let i = 0; i < ww; i++) { const X = i * k, Y = j * k; M[j * ww + i] = (m.side ? ss(m.side - 2, m.side + 16, X) * ss(m.side - 2, m.side + 16, W - X) : 1) * ss(m.top - 2, m.top + 10, Y); }
    this.M = M;
    this.F = F; this.w.width = ww; this.w.height = wh; this.wx = this.w.getContext('2d'); this.wimg = this.wx.createImageData(ww, wh);
    this.pEnd = (wide ? W * 1.18 : H + 0.1 * W) / span + 0.12; this.dur = wide ? 3.1 : Math.min(6, 2.3 * this.pEnd);
    this.ready = true; this.state = null;
  },
  idle(ms) { if (this.job && this.job.step(ms)) this.job = null; return !this.job; },
  frame(T, u, vis, near) {
    if (this.job && (near || SHOOT)) { if (this.job.step(SHOOT ? 1e9 : 6)) this.job = null; }
    if (!vis || !this.ready) return;
    // where the front is, eased; then the blue deepens over a few seconds
    const p = u < 0 ? -1 : -0.1 + (this.pEnd + 0.2) * (RM ? 1 : (() => { const t = clamp((u - 0.15) / this.dur); return t * t * (3 - 2 * t); })());
    put(this.deep, 'opacity', f3(u < 0 ? 0 : 0.85 * ss(0.4, 6.5, u)));
    const st = p < -0.5 ? 'off' : p > this.pEnd + 0.08 ? 'done' : 'run';
    if (st !== 'run' && st === this.state) return;
    this.state = st;
    const D = this.wimg.data, F = this.F, band = 0.05;
    for (let i = 0; i < F.length; i++) {
      const d = p - F[i], o = i * 4;
      // before: the dull olive-slate of a print that has been in the sun and not yet in the water, its drawing a pale
      // khaki (half of this over the blue and the white). At the front a wet sheen, behind it the fresh blue
      if (this.M[i] === 0) D[o + 3] = 0;
      else if (d <= 0) { D[o] = 132; D[o + 1] = 114; D[o + 2] = 50; D[o + 3] = Math.round(124 * this.M[i]); }
      else if (d < band) { const t = d / band, sh = Math.sin(t * Math.PI); D[o] = 132 + (170 - 132) * t; D[o + 1] = 114 + (214 - 114) * t; D[o + 2] = 50 + (236 - 50) * t; D[o + 3] = Math.round((124 * (1 - t) + 80 * sh) * this.M[i]); }
      else D[o + 3] = 0;
    }
    this.wx.putImageData(this.wimg, 0, 0);
  },
};

// ---- 06 Ink wash valley -------------------------------------------------------------------------------------------------
// The forest round the four sites as a brush and ink painting on the page's paper: far hills in a pale wash with
// Haut Mélèze rising behind the score, two ridges of spruce in darker washes below them, the lake under the cards, and
// tall spruces in full ink standing in the margins either side. Each wash is made pixel by pixel the way ink behaves on
// wet paper: darker where the pigment pools at its edge, fading down into the mist, the paper's grain catching it, the
// edge bleeding a little. Bands of mist drift across between the ridges. The layers sit at different depths, so they
// slide past each other as the section scrolls in. Arrival: the mist lifts off the valley and the ridges come up out of
// it, far to near. One red seal, the Lisière mark, where a painter would put his.
const INK = [[128, 134, 140], [98, 104, 110], [66, 70, 74], [33, 32, 31]];
// a wash under a ridge line: r(x) gives the ridge's y, the density pools at the edge and fades into mist below
function* washLayer(cv, W, y0, y1, q, r, o) {
  const cw = Math.ceil(W * q), ch = Math.ceil((y1 - y0) * q); cv.width = cw; cv.height = ch;
  const c = cv.getContext('2d'), img = c.createImageData(cw, ch), D = img.data, col = o.col;
  const R = new Float32Array(cw);
  for (let i = 0; i < cw; i++) R[i] = r(i / q);
  for (let j = 0; j < ch; j++) {
    const Y = y0 + j / q;
    for (let i = 0; i < cw; i++) {
      const X = i / q, e = Y - R[i] + (vnoise(X / 3.2, Y / 3.2, o.seed) - 0.5) * o.bleed * 2 + (vnoise(X / 22, Y / 22, o.seed + 1) - 0.5) * o.bleed * 3;
      if (e < -o.soft) { D[(j * cw + i) * 4 + 3] = 0; continue; }
      const edge = ss(-o.soft, o.soft, e), pool = 1 + o.rim * Math.exp(-Math.max(0, e) / o.rimw);
      const fade = Math.exp(-Math.max(0, e) / o.fade) * (0.75 + 0.25 * vnoise(X / 90, Y / 40, o.seed + 2)) + o.floor;
      const gran = 0.82 + 0.36 * vnoise(X / 1.8, Y / 1.8, o.seed + 3) * vnoise(X / 7, Y / 7, o.seed + 4) * 1.6 - 0.18 * (fbm(X / 60, Y / 60, o.seed + 5, 2) - 0.5);
      const a = clamp(o.d * edge * pool * Math.min(1, fade) * gran, 0, 1), k = (j * cw + i) * 4;
      D[k] = col[0]; D[k + 1] = col[1]; D[k + 2] = col[2]; D[k + 3] = Math.round(a * 255);
    }
    if (j % 10 === 9) yield;
  }
  c.putImageData(img, 0, 0);
}
// a skyline of spruce spires on a rolling base: trees in clumps with clearings between, of mixed heights
function spireLine(W, base, amp, h0, h1, wd, seed, gap = 1) {
  const R = rng(seed), trees = [];
  for (let x = -20; x < W + 20; x += (wd * 0.45 + R() * wd * 0.9) * gap) {
    const clump = vnoise(x / 140, 0.5, seed + 9);
    if (R() > 0.25 + clump * 1.1) { x += wd * 1.5 * R(); continue; }
    trees.push([x, (h0 + R() * (h1 - h0)) * (0.55 + clump * 0.8), wd * (0.55 + R() * 0.7)]);
  }
  const B = (x) => base + (fbm(x / 420, 0.5, seed, 3) - 0.5) * amp * 2 + Math.sin(x / 260 + seed) * amp * 0.3;
  return (x) => {
    let y = B(x);
    for (const [tx, th, tw] of trees) { const dx = Math.abs(x - tx); if (dx < tw) { const v = 1 - dx / tw, tier = 1 - 0.22 * (((th * v) / Math.max(3, th / 6)) % 1) * (1 - v * 0.5); y = Math.min(y, B(tx) - th * v * tier); } }
    return y;
  };
}
// a brush stroke: a curve from a to b bending through m, thick at its start and running out to a point, the brush's
// hairs left as fine ticks hanging under it (needles, at this size)
function brush(c, ax, ay, mx, my, bx, by, w0, hairs, R) {
  const N = 12, L = [], Rt = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * mx + t * t * bx, y = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * my + t * t * by;
    const dx = 2 * (1 - t) * (mx - ax) + 2 * t * (bx - mx), dy = 2 * (1 - t) * (my - ay) + 2 * t * (by - my), l = Math.hypot(dx, dy) || 1, w = w0 * Math.pow(1 - t, 0.75) + 0.25;
    L.push([x - dy / l * w * 0.5, y + dx / l * w * 0.5]); Rt.push([x + dy / l * w * 0.5, y - dx / l * w * 0.5]);
  }
  c.beginPath(); c.moveTo(L[0][0], L[0][1]); for (const p of L) c.lineTo(p[0], p[1]); for (let i = Rt.length - 1; i >= 0; i--) c.lineTo(Rt[i][0], Rt[i][1]); c.closePath(); c.fill();
  if (hairs) {
    c.beginPath();
    for (let i = 2; i < N; i++) { const t = i / N, x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * mx + t * t * bx, y = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * my + t * t * by, hl = hairs * (1 - t * 0.6) * (0.6 + R() * 0.8); c.moveTo(x, y); c.lineTo(x + (R() - 0.5) * hl * 0.6, y + hl); }
    c.stroke();
  }
}
// a tall spruce as a few hundred quick strokes: a thin trunk, tiers of drooping boughs, short near the top and longer
// further down, a stretch of bare trunk at the foot. Overlapping strokes come out darker, as ink does
function inkSpruce(c, x, yb, h, w, seed, a = 1) {
  const R = rng(seed), lean = (R() - 0.5) * 0.03;
  c.globalAlpha = a; c.lineWidth = 0.7;
  brush(c, x + lean * h, yb - h, x + lean * h * 0.5, yb - h * 0.5, x, yb, 1.2, 0, R);
  c.globalAlpha = a * 0.9; brush(c, x - 1.5, yb, x - 1, yb - h * 0.4, x + lean * h * 0.6, yb - h * 0.75, 4.5, 0, R);
  const n = Math.round(h / 13);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5 + (R() - 0.5) * 0.7) / n; if (t > 0.86 && R() < 0.75) continue;
    // the crown is uneven: whole stretches of a side thin out where a bough broke or the wind took it
    const gapL = vnoise(t * 7, 1.5, seed) < 0.3, gapR = vnoise(t * 7, 3.5, seed) < 0.3;
    const ty = yb - h + t * h * 0.95, tx = x + lean * (yb - ty), hw = w * Math.pow(t, 0.75) * (0.45 + R() * 0.75) + 3;
    for (const sd of [-1, 1]) {
      if ((sd < 0 ? gapL : gapR) && R() < 0.7) continue;
      const k = 1 + (R() < 0.55 ? 1 : 0) + (hw > 34 && R() < 0.6 ? 1 : 0);
      for (let j = 0; j < k; j++) {
        const len = hw * (0.55 + R() * 0.5), oy = j * (2 + R() * 3), drop = len * (0.25 + R() * 0.3 + t * 0.15);
        c.globalAlpha = a * (0.55 + R() * 0.45);
        brush(c, tx, ty + oy, tx + sd * len * 0.55, ty + oy - len * 0.06, tx + sd * len, ty + oy + drop, 1.6 + t * 3.2, 3 + t * 6, R);
      }
    }
  }
  c.globalAlpha = 1;
}
function* inkTrees(cv, x0, y0, w, h, q, list) {
  cv.width = Math.ceil(w * q); cv.height = Math.ceil(h * q);
  const c = cv.getContext('2d');
  c.setTransform(q, 0, 0, q, -x0 * q, -y0 * q); c.fillStyle = '#000';
  c.strokeStyle = '#000'; c.lineCap = 'round';
  for (const t of list) { inkSpruce(c, ...t); yield; }
  yield;
  // the brush: the ink is not flat. Granulation, a little dry at the tips, paler where the wash thinned
  c.setTransform(1, 0, 0, 1, 0, 0);
  const id = c.getImageData(0, 0, cv.width, cv.height), D = id.data;
  for (let j = 0; j < cv.height; j++) {
    for (let i = 0; i < cv.width; i++) {
      const k = (j * cv.width + i) * 4; if (!D[k + 3]) continue;
      const X = x0 + i / q, Y = y0 + j / q, g = 0.8 + 0.28 * vnoise(X / 1.6, Y / 1.6, 61) - 0.22 * (fbm(X / 40, Y / 70, 63, 2) - 0.5) * 2 - 0.12 * ss(0.6, 0.9, vnoise(X / 5, Y / 1.2, 65));
      D[k] = INK[3][0]; D[k + 1] = INK[3][1]; D[k + 2] = INK[3][2]; D[k + 3] = Math.round(D[k + 3] * clamp(g * 0.92, 0, 1));
    }
    if (j % 14 === 13) yield;
  }
  c.putImageData(id, 0, 0);
}
// a band of mist: soft, uneven, seamless across its width so it can drift for ever
function mistBand(cv, P, h, seed) {
  const q = 0.25, cw = Math.ceil(P * q), ch = Math.max(4, Math.ceil(h * q)); cv.width = cw * 2; cv.height = ch;
  const c = cv.getContext('2d'), img = c.createImageData(cw * 2, ch), D = img.data;
  for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) {
    const X = i / q, Y = j / q, v = (y) => Math.sin(Math.PI * clamp(y / h)) ** 1.6;
    // periodic in x: a blend of the noise at x and at x - P
    const t = X / P, n = fbm(X / 300, Y / 80, seed, 3) * (1 - t) + fbm((X - P) / 300, Y / 80, seed, 3) * t;
    const a = clamp(v(Y) * (0.35 + 1.1 * (n - 0.35)), 0, 1);
    for (const off of [0, cw]) { const k = (j * cw * 2 + i + off) * 4; D[k] = 244; D[k + 1] = 241; D[k + 2] = 233; D[k + 3] = Math.round(a * 235); }
  }
  c.putImageData(img, 0, 0);
}
const ink = {
  build(L) {
    L.innerHTML = '<div class="vb-ink-sc"></div><i class="vb-ink-veil"></i>';
    this.sc = L.querySelector('.vb-ink-sc'); this.veil = L.querySelector('.vb-ink-veil');
  },
  size(W, H) {
    this.W = W; this.H = H; this.wide = W >= 760; this.ready = false; this.still = false;
    this.job = slicer(this.make(W, H));
  },
  *make(W, H) {
    const wide = this.wide, B = boxes(), c0 = B.cards[0], cL = B.cards[B.cards.length - 1];
    const cy = c0 ? c0.y : 0.38 * H, lm = c0 ? c0.x : 0.14 * W, rm = c0 && B.cards[2] ? W - (B.cards[2].x + B.cards[2].w) : lm;
    this.sc.innerHTML = '';
    const el = (cls, tag = 'canvas') => { const e = document.createElement(tag); e.className = cls; this.sc.append(e); return e; };
    const L = [];
    // 1 the far hills, Haut Mélèze the high one behind the score
    const hl = wide && B.score ? B.score.x + B.score.w * 0.35 : 0.72 * W;
    const far = (x) => { const d = (x - hl) / (wide ? 0.16 * W : 0.42 * W); return cy - (wide ? 70 : 60) - (wide ? 150 : 150) * Math.exp(-d * d) - 60 * Math.exp(-Math.pow((x - (wide ? 0.25 * W : 0.1 * W)) / (wide ? 0.14 * W : 0.3 * W), 2)) + (fbm(x / 160, 3.3, 71, 4) - 0.5) * 46; };
    const y0a = cy - 300, y1a = cy + 140;
    let cv = el('vb-ink-l'); yield* washLayer(cv, W, y0a, y1a, 0.5, far, { col: INK[0], d: 0.34, soft: 3, bleed: 2.5, rim: 0.55, rimw: 7, fade: 70, floor: 0.04, seed: 81 });
    L.push({ el: cv, y: y0a, k: wide ? 0.24 : 0.12, i: 0 });
    // 2 the far ridge of spruce, its spires showing between the head and the cards
    const r2 = spireLine(W, cy - 6, 12, 8, 26, 7, 91, 1);
    const y0b = cy - 70, y1b = cy + 200;
    cv = el('vb-ink-l'); yield* washLayer(cv, W, y0b, y1b, 0.5, r2, { col: INK[1], d: 0.42, soft: 1.2, bleed: 1.2, rim: 0.5, rimw: 5, fade: 40, floor: 0.02, seed: 93 });
    L.push({ el: cv, y: y0b, k: wide ? 0.15 : 0.08, i: 1 });
    // 3 the near ridge, over the lake (mostly under the cards, showing in the gaps and the margins)
    const yr3 = wide ? cy + (cL.y + cL.h - cy) * 0.36 : cy + 420;
    const r3 = spireLine(W, yr3, 20, 16, 52, 12, 101, 1.05);
    const y0c = yr3 - 80, y1c = yr3 + 260;
    cv = el('vb-ink-l'); yield* washLayer(cv, W, y0c, y1c, 0.5, r3, { col: INK[2], d: 0.62, soft: 1, bleed: 1, rim: 0.4, rimw: 5, fade: 60, floor: 0.03, seed: 103 });
    L.push({ el: cv, y: y0c, k: wide ? 0.08 : 0.04, i: 2 });
    // the lake under it: a few strokes of the dry brush on the paper
    const lk = el('vb-ink-lake', 'canvas'), lw = W, ly = yr3 + 150, lh = 140;
    lk.width = Math.ceil(lw * 0.5); lk.height = Math.ceil(lh * 0.5);
    { const c = lk.getContext('2d'), R = rng(111); c.scale(0.5, 0.5); c.strokeStyle = `rgba(${INK[1].join(',')}, .35)`; c.lineCap = 'round';
      for (let k = 0; k < 16; k++) { const y = 10 + R() * (lh - 20), x = R() * lw, w = 40 + R() * 220; c.lineWidth = 0.8 + R() * 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + (R() - 0.5) * 2); c.stroke(); } }
    L.push({ el: lk, y: ly, k: wide ? 0.06 : 0.03, i: 2 });
    yield;
    // 4 the near spruces in the margins (on a phone, low down at both edges)
    const yb = H + 30, Ht = H;
    const list = wide
      ? [[lm * 0.78, yb, Ht * 0.56, Math.min(44, lm * 0.18), 122, 0.5], [lm * 0.34, yb, Ht * 0.97, Math.min(66, lm * 0.27), 121, 0.95], [W - rm * 0.82, yb, Ht * 0.48, Math.min(40, rm * 0.16), 124, 0.45], [W - rm * 0.38, yb, Ht * 0.9, Math.min(62, rm * 0.25), 123, 0.92]]
      : [[6, yb, 760, 54, 121, 0.9], [W - 4, yb, 640, 50, 123, 0.85], [W - 2, yb - 760, 520, 44, 125, 0.6]];
    // drawn in two canvases, one per side, each only as wide as its trees
    const nearEls = [];
    for (const side of [list.filter((t) => t[0] < W / 2), list.filter((t) => t[0] >= W / 2)]) {
      if (!side.length) continue;
      const xa = Math.max(0, Math.min(...side.map((t) => t[0] - t[3] * 1.6))), xb = Math.min(W, Math.max(...side.map((t) => t[0] + t[3] * 1.6)));
      cv = el('vb-ink-l vb-ink-near'); nearEls.push(cv);
      yield* inkTrees(cv, xa, 0, xb - xa, H + 40, wide ? 1 : 1.5, side);
      cv.style.left = `${f1(xa)}px`; cv.style.width = `${f1(xb - xa)}px`;
      L.push({ el: cv, y: 0, k: 0, i: 3 });
    }
    // mist between the ridges, drifting
    const P = Math.max(W, 900), M = [];
    for (const [y, h, sp, a] of [[cy - 110, 150, 7, 0.75], [cy + 20, 120, -5, 0.8], [yr3 + 70, 160, 4, 0.85]]) {
      const m = el('vb-ink-mist'); mistBand(m, P, h, 131 + M.length * 7);
      m.style.width = `${P * 2}px`; m.style.height = `${h}px`; m.style.top = `${f1(y)}px`;
      M.push({ el: m, P, sp, a, k: wide ? 0.14 : 0.06 }); yield;
    }
    this.mist = M;
    for (const e of nearEls) this.sc.append(e);   // the nearest trees stand in front of the mist
    // the seal: the Lisière mark in a red square, and the four sites in a column beside it
    if (wide && cL && H - (cL.y + cL.h) > 44) {
      const c2 = B.cards[2] || cL, sx = c2.x + c2.w - 26, sy = cL.y + cL.h + 16;
      const seal = el('vb-ink-seal', 'div');
      seal.innerHTML = '<svg viewBox="0 0 26 26"><defs><filter id="vbinks" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 2.0" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs><g filter="url(#vbinks)"><path d="M1.2 1.6L24.6 1.1L24.9 24.7L1.4 24.9Z" fill="#b5352b"/><path d="M5.5 5.5h6.5v6.5H5.5zM14 5.5h6.5v6.5H14zM5.5 14h6.5v6.5H5.5z" fill="none" stroke="#f2eee5" stroke-width="1.5"/><path d="M14 14l6.5 6.5" stroke="#f2eee5" stroke-width="1.5"/></g></svg>';
      seal.style.left = `${f1(sx)}px`; seal.style.top = `${f1(sy)}px`;
      const col = el('vb-ink-col', 'div'); col.textContent = 'Grands Pins · Eau Dormante · Haut Mélèze · Vent Salé';
      col.style.right = `${f1(W - sx + 12)}px`; col.style.top = `${f1(sy + 8)}px`;
      this.seal = [seal, col];
    } else this.seal = [];
    for (const l of L) { l.el.style.top = `${f1(l.y)}px`; l.el.style.height = `${f1(l.el.height / (l.el.classList.contains('vb-ink-near') ? (wide ? 1 : 1.5) : 0.5))}px`; }
    this.L = L;
    this.ready = true;
  },
  idle(ms) { if (this.job && this.job.step(ms)) this.job = null; return !this.job; },
  frame(T, u, vis, near, dt, top) {
    if (this.job && (near || SHOOT)) { if (this.job.step(SHOOT ? 1e9 : 6)) this.job = null; }
    if (!vis || !this.ready) return;
    // the depth: while the section scrolls in, the far layers lag behind the near ones
    const lag = clamp(top - 60, 0, innerHeight);
    // arrival: the mist lifts, the ridges come up out of it far to near
    put(this.veil, 'opacity', f3(u < 0 ? 0.8 : 0.8 * (1 - out3(u / 2.6))));
    for (const l of this.L) {
      const k = u < 0 ? 0 : out3((u - 0.1 - 0.28 * l.i) / 1.8);
      put(l.el, 'transform', `translate3d(0, ${f1(lag * l.k + (1 - k) * (14 + 6 * (3 - l.i)))}px, 0)`);
      put(l.el, 'opacity', f3(0.25 + 0.75 * k));
    }
    for (const s of this.seal) put(s, 'opacity', f3(u < 0 ? 0 : ss(1.6, 2.6, u)));
    if (RM && this.still) return;
    if (RM) this.still = true;
    for (const m of this.mist) {
      const x = -((((T * m.sp) % m.P) + m.P) % m.P);
      put(m.el, 'transform', `translate3d(${f1(x)}px, ${f1(lag * m.k)}px, 0)`);
      put(m.el, 'opacity', f3(u < 0 ? 1 : m.a + (1 - m.a) * (1 - out3(u / 3))));
    }
  },
};

const OPTIONS = { survey, spruce, porch, dapple, cyano, ink };
if (KEY) mount();

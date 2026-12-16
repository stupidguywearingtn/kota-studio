// The 50 m² section under the walk, three ways, behind ?plan= (round fifteen; Sam, Nov 24: "keep that same layout...
// the headline, 50 square metres, one line, and room by room... for each room a better presentation, maybe some
// animation. Just make it clean, consistent with the whole page"). Without the switch the section is as before.
//   ?plan=rows   Rows: numbered rows whose areas count up and draw a thin bar to scale as they arrive; the plan outlines
//                each room in red in turn, and hovering a row picks its room
//   ?plan=trace  Trace: the plan draws itself in under a red pen line, then a numbered marker drops on each room; the
//                list is a two-column index with the same numbers, the room in turn tinted on the plan
//   ?plan=cells  Cells: the rooms as six cells like a drawing's title block, areas large and counting up; the cell in turn
//                goes ink and its room lights up red on the plan
// Every animation runs from frame(T, sp): the page clock and where the section is on screen, so reels are frame-exact.
//
// r14, the scan (Sam, after r13: "it freezes for a moment... as we scroll, everything is fixed, and we have some
// scanning on each room, from top to bottom, and when the scan is done the section can go away"). Trace only, the
// default. On a desktop the whole section pins (body.px-pinned, css/plan-options.css) for 1.75 screens and the scroll
// drives a red scan line down the plan, from the back gable to the porch. The room under the line lights (its tint, its
// marker, its row, its area counting up) and the one before settles to a red hairline, so the plan reads as surveyed.
// The rooms are numbered in the order the scan meets them. Then the section holds one more screen while Stays slides
// over it from the right (js/stays-options.js). On a phone the section stacks and does not pin: the print scrolls under
// a still reading line instead. With reduced motion nothing pins and every room shows as surveyed.
import { ROOMS, AREAS, areaOf, W, L, T as WT, PORCH, APRON, LOFT, HX, HZ, A, B, DECKS } from './house.js';

const QS = new URLSearchParams('');
// Sam's pick, round fifteen (Nov 24): the default now, =now for the old one
export const KEY = QS.get('plan') === 'now' ? null : ['rows', 'trace', 'cells'].includes(QS.get('plan')) ? QS.get('plan') : 'trace';
export const on = !!KEY;
const SHOOT = QS.has('shoot');
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const SCAN = KEY === 'trace', PIN = SCAN && !STILL;   // the scan (r14), and the pin that carries it on a desktop
const SCAN_LEN = 1.75, SLIDE_LEN = 1;                 // screens: the scan, then Stays sliding over (css: --px-scan, --px-slide)
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3);
const el = (tag, cls, html) => { const d = document.createElement(tag); if (cls) d.className = cls; if (html !== undefined) d.innerHTML = html; return d; };
const m2 = (v) => v.toFixed(1);

// the six spaces: four rooms, the loft over the core, the porch and decks. Rectangles in the cabin's own metres.
const R = (x0, x1, z0, z1) => ({ x0, x1, z0, z1 });
const ITEMS = [
  ...ROOMS.map((r) => ({ key: r.key, name: r.name, dim: `${(r.x1 - r.x0).toFixed(1)} × ${(r.z1 - r.z0).toFixed(1)} m`, area: areaOf(r), rects: [r], mark: [(r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2] })),
  { key: 'loft', name: 'Mezzanine', dim: `${(W - 2 * WT).toFixed(1)} × ${(LOFT.z1 - LOFT.z0).toFixed(1)} m, sur le bloc central`, area: AREAS.loft, rects: [R(WT, W - WT, LOFT.z0, LOFT.z1)], dashed: true, mark: [2.35, (LOFT.z0 + LOFT.z1) / 2] },
  { key: 'deck', name: 'Auvent et terrasses', dim: `${m2(AREAS.porch)} m² sous le toit`, area: AREAS.deck, rects: DECKS.map(([x0, x1, z0, z1]) => R(x0, x1, z0, z1)), mark: [W / 2, L + PORCH / 2] },
];
// round four: each numbered marker sits beside its room's name on the print, not on it (the markers sat on the room
// centres and covered "LIVING, KITCHEN" and "BOOT ROOM"): left of the label where there is floor, above it where the
// wall is close. In the cabin's own metres, measured against the plan render.
const MARK = { living: [1.38, 7.73], bed: [1.17, 1.1], wet: [4.42, 3.86], boot: [1.0, 3.58], loft: [0.95, 5.47] };
ITEMS.forEach((it) => { if (MARK[it.key]) it.mark = MARK[it.key]; });
// round four: on a phone the names painted into the print come out about 4 px high. There the print carries each room's
// number and name as page type (11 px) on a patch of the print's own paper over the painted name, in place of the
// floating markers (css: .px-lab, the markers are hidden under 761 px); the areas are in the index under the print.
const LABS = [
  ...ROOMS.map((r) => ({ t: r.plan || r.name, at: r.at, w: r.x1 - r.x0, k: r.key })),
  { t: 'Mezzanine au-dessus', at: [2.05, 5.48], w: 3.4, k: 'loft' },
  { t: 'Auvent', at: [1.2, 11.75], w: 2.6, k: 'deck' },
  { t: 'Sauna', at: [-2.55, 1.85], w: 1.9, k: null },
];
// the scan meets the rooms from the back gable down: the bedroom, the core (boot room, wet room and the loft over them),
// the living room, the porch. They are numbered in that order, so the line lights 01 to 06 and the index reads with it.
const ORDER = ['bed', 'boot', 'wet', 'loft', 'living', 'deck'];
if (SCAN) ITEMS.sort((a, b) => ORDER.indexOf(a.key) - ORDER.indexOf(b.key));
// where each room is the one being scanned, in metres down the print (0 at its top edge, B at its foot). The bedroom runs
// to the core, and the core's three share one band, so it is cut in three (left room, right room, the loft over them)
// and they light one after another as the line crosses it. The living room runs to the glass, the porch to the steps.
const CORE = [HZ + LOFT.z0, HZ + LOFT.z1], C3 = (CORE[1] - CORE[0]) / 3;
const ZR = { bed: [HZ + WT, CORE[0]], boot: [CORE[0], CORE[0] + C3], wet: [CORE[0] + C3, CORE[0] + 2 * C3], loft: [CORE[0] + 2 * C3, CORE[1]],
  living: [CORE[1], HZ + L], deck: [HZ + L, HZ + L + PORCH + APRON] };
ITEMS.forEach((it, i) => { it.n = String(i + 1).padStart(2, '0'); it.short = { living: 'Séjour, cuisine', deck: 'Auvent, terrasses' }[it.key] || it.name; it.dimS = { loft: `${(W - 2 * WT).toFixed(1)} × ${(LOFT.z1 - LOFT.z0).toFixed(1)} m`, deck: `${m2(AREAS.porch)} m² roofed` }[it.key] || it.dim; });
const MAXA = Math.max(...ITEMS.map((it) => it.area));
// the line's place on the print through the pinned scroll (u, 0 to 1). Each room gets about the same share of the scroll,
// the three small rooms of the core a little less, the way in and out a third of one, and the last 6 % hold with
// everything surveyed before Stays comes in. A monotone cubic through the rooms' edges, so the line eases over the small
// rooms and runs over the big ones with no jolt where its pace changes.
const HOLD = 0.06, SHARE = [0.35, 1, 0.75, 0.75, 0.75, 1.15, 1, 0.35];
const ZK = [0, ...ORDER.map((k) => ZR[k][0]), ZR.deck[1], B];
const UK = SHARE.reduce((a, w) => [...a, a[a.length - 1] + w], [0]).map((v, _, a) => v / a[a.length - 1]);
const lineAt = (() => {
  const n = UK.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((ZK[i + 1] - ZK[i]) / (UK[i + 1] - UK[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {   // Fritsch and Butland's weighted harmonic mean keeps it monotone
    const h0 = UK[i] - UK[i - 1], h1 = UK[i + 1] - UK[i], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0;
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
  }
  return (u) => {
    u = clamp(u / (1 - HOLD)); let i = 0; while (i < n - 2 && u > UK[i + 1]) i++;
    const h = UK[i + 1] - UK[i], t = (u - UK[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ZK[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ZK[i + 1] + (t3 - t2) * h * m[i + 1];
  };
})();
// a rectangle in the cabin's metres as a box over the print, in % (the print is the plan panel, x 0..A, z 0..B)
const pct = (r) => ({ left: (HX + r.x0) / A * 100, top: (HZ + r.z0) / B * 100, width: (r.x1 - r.x0) / A * 100, height: (r.z1 - r.z0) / B * 100 });

let sec = null, print = null, host = null, list = null, marks = null, pen = null, units = [], rooms = [], pins = [], labs = [];
let tP = null, tL = null, hovered = null;
let pinEl = null, line = null, dones = [], vals = [], sbars = [];   // the scan: the pinned block, the line, the surveyed rooms

export function mount() {
  if (!KEY) return;
  sec = document.querySelector('.plan50'); if (!sec) return;
  document.body.classList.add('px-on', `px-is-${KEY}`);   // px-is-: px-rows and px-cells are the lists' own classes
  if (SCAN) document.body.classList.add('px-scan');
  if (PIN) document.body.classList.add('px-pinned');
  const link = el('link'); link.rel = 'stylesheet'; link.href = 'css/plan-options.css'; document.head.append(link);
  print = sec.querySelector('.print'); host = document.getElementById('planPrint');
  const h3 = sec.querySelector('h3'); h3.innerHTML = '50 m², <em>pièce par pièce.</em>';
  if (KEY === 'rows') {
    list = el('ol', 'px-rows');
    ITEMS.forEach((it, i) => {
      const li = el('li', 'px-row', `<b class="px-n">${it.n}</b><span class="px-name">${it.name}</span><span class="px-dim">${it.dim}</span><span class="px-a"><span class="v">0.0</span> m²</span><i class="px-bar"><i style="width:${(it.area / MAXA * 100).toFixed(2)}%"></i></i>`);
      list.append(li);
      if (i === 3) list.append(el('li', 'px-sum', `<span>Inside</span><span class="px-a"><span class="v">${m2(AREAS.inside)}</span> m²</span>`));
    });
  } else if (KEY === 'trace') {
    list = el('ol', 'px-index');
    // each row has a red rule under it that runs across while the scan crosses its room, and its area counts up from nothing
    ITEMS.forEach((it) => list.append(el('li', 'px-ent', `<b class="px-pin">${it.n}</b><span class="px-name">${it.short}</span><span class="px-a"><span class="v">${m2(STILL ? it.area : 0)}</span> m²</span><span class="px-dim">${it.dim}</span><i class="px-sbar"></i>`)));
  } else {
    list = el('ol', 'px-cells');
    ITEMS.forEach((it) => list.append(el('li', 'px-cell', `<b class="px-n">${it.n}</b><span class="px-a"><span class="v">0.0</span><small> m²</small></span><span class="px-name">${it.short}</span><span class="px-dim">${it.dimS}</span>`)));
  }
  h3.after(list);
  units = [...list.children].filter((li) => !li.classList.contains('px-sum'));
  if (SCAN) { vals = units.map((u) => u.querySelector('.px-a .v')); sbars = units.map((u) => u.querySelector('.px-sbar')); }
  // the pin: the print and the schedule go into one block that sticks while the section's extra height scrolls past
  if (PIN) { pinEl = el('div', 'px-hold'); sec.querySelector('.print').before(pinEl); pinEl.append(sec.querySelector('.print'), sec.querySelector('.sched')); }
  if (!SHOOT) units.forEach((u, i) => { u.addEventListener('pointerenter', () => { hovered = i; }); u.addEventListener('pointerleave', () => { if (hovered === i) hovered = null; }); });
}

// the room boxes (and the trace's pen and markers) over the print. page.js fills the print late and clears its host,
// so they are added once the plan's canvas is there, and again if it is ever replaced.
function ensureMarks() {
  if (marks && marks.isConnected) return true;
  if (!host || !host.querySelector('canvas')) return false;
  marks = el('div', 'px-marks'); rooms = []; pins = []; dones = [];
  const boxes = (g, it) => { for (const r of it.rects) { const b = pct(r), q = el('i'); Object.assign(q.style, { left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%` }); g.append(q); } };
  // the scan: each room once surveyed, a red hairline round it, under the room being scanned
  if (SCAN) ITEMS.forEach((it) => { const g = el('div', `px-room px-done${it.dashed ? ' dashed' : ''}`); boxes(g, it); marks.append(g); dones.push(g); });
  ITEMS.forEach((it, i) => {
    const g = el('div', `px-room${it.dashed ? ' dashed' : ''}`);
    boxes(g, it);
    if (!SHOOT) { g.addEventListener('pointerenter', () => { hovered = i; }); g.addEventListener('pointerleave', () => { if (hovered === i) hovered = null; }); }
    marks.append(g); rooms.push(g);
    if (KEY === 'trace') { const p = el('b', 'px-mk', it.n); p.style.left = `${(HX + it.mark[0]) / A * 100}%`; p.style.top = `${(HZ + it.mark[1]) / B * 100}%`; marks.append(p); pins.push(p); }
  });
  // the phone's room names, under the markers (shown by css under 761 px only)
  labs = LABS.map((L) => {
    // in the two small rooms the number stands over the name, so the name keeps one line inside the walls
    const li = ITEMS.findIndex((it) => it.key === L.k);
    const st = L.w < 3, d = el('span', `px-lab${st ? ' st' : ''}`, `${li >= 0 ? `<i>${ITEMS[li].n}</i>` : ''}<b>${L.t}</b>`), top = (HZ + L.at[1] - (st ? 0.88 : 0.22)) / B * 100;
    Object.assign(d.style, { left: `${(HX + L.at[0]) / A * 100}%`, top: `${top}%`, maxWidth: st ? '' : `${(L.w - 0.1) / A * 100}%` });
    d.dataset.top = top.toFixed(2); d.dataset.i = li; marks.insertBefore(d, pins[0] || null); return d;
  });
  if (KEY === 'trace') { pen = el('i', 'px-pen'); marks.append(pen); }
  // the scan line: a red hairline with a soft glow, a faint band behind it, a small square at each end (the loader's beam)
  if (SCAN) { line = el('div', 'px-line', '<i></i><i></i>'); marks.append(line); }
  host.append(marks);
  return true;
}

// which space is lit: the one under the pointer, or each in turn once everything has arrived
function active(t0) {
  if (hovered !== null) return { i: hovered, k: 1 };
  if (STILL || t0 < 0) return { i: -1, k: 0 };
  const c = t0 / 2.4, i = Math.floor(c) % ITEMS.length, f = c % 1;
  return { i, k: ss(0, 0.12, f) * (1 - ss(0.88, 1, f)) };
}

export function frame(T) {
  if (!KEY || !sec) return;
  const ok = ensureMarks(), vh = innerHeight;
  const pr = (print || sec).getBoundingClientRect(), lr = list.getBoundingClientRect();
  if (pr.top > vh) tP = null; else if (tP === null && pr.top < vh * 0.72) tP = T;
  if (lr.top > vh) tL = null; else if (tL === null && lr.top < vh * 0.82) tL = T;
  const p = STILL ? 99 : tP === null ? -1 : T - tP, l = STILL ? 99 : tL === null ? -1 : T - tL;
  const n = ITEMS.length;
  if (SCAN) { scan(p, l, ok, vh); return; }

  if (KEY === 'trace') {
    // the plan draws itself in from the back gable to the porch, a red pen line at the edge; then the markers drop
    const d = out3(clamp(p / 1.9)), cv = host && host.querySelector('canvas');
    if (cv) cv.style.clipPath = d >= 1 ? '' : `inset(0 0 ${((1 - d) * 100).toFixed(2)}% 0)`;
    if (pen) { pen.style.top = `${(d * 100).toFixed(2)}%`; pen.style.opacity = (d > 0 && d < 1 ? 1 : 0).toString(); }
    labs.forEach((L) => { L.style.opacity = clamp((d * 100 - +L.dataset.top) / 3).toFixed(3); });   // each name once the pen has passed it
    pins.forEach((m, i) => { const k = out3(clamp((p - 1.7 - i * 0.12) / 0.45)); m.style.opacity = k.toFixed(3); m.style.transform = `translate(-50%, -50%) scale(${(0.55 + 0.45 * k).toFixed(3)})`; });
  }
  // the list arrives row by row (or cell by cell), the areas count up
  units.forEach((u, i) => {
    const k = out3(clamp((l - i * 0.11) / 0.6)), a = out3(clamp((l - 0.15 - i * 0.11) / 0.9));
    u.style.opacity = k.toFixed(3); u.style.transform = `translateY(${((1 - k) * 14).toFixed(1)}px)`;
    const v = u.querySelector('.px-a .v'); if (v && KEY !== 'trace') { const txt = m2(ITEMS[i].area * a); if (v.textContent !== txt) v.textContent = txt; }
    const bar = u.querySelector('.px-bar i'); if (bar) bar.style.transform = `scaleX(${a.toFixed(4)})`;
  });
  const sum = list.querySelector('.px-sum'); if (sum) { const k = out3(clamp((l - 4 * 0.11) / 0.6)); sum.style.opacity = k.toFixed(3); }
  // one space at a time, on the plan and in the list
  const ref = KEY === 'trace' ? Math.min(p - 2.8, l - 0.3 - n * 0.11 - 0.6) : l - (0.3 + n * 0.11 + 0.9);
  const { i: ai, k: ak } = active(ref);
  units.forEach((u, i) => { u.classList.toggle('on', i === ai && ak > 0.5); u.style.setProperty('--k', i === ai ? ak.toFixed(3) : '0'); });
  if (ok) rooms.forEach((g, i) => { g.style.opacity = (i === ai ? ak : 0).toFixed(3); });
  labs.forEach((L) => L.classList.toggle('on', +L.dataset.i === ai && ak > 0.5));
}

// a style written only when it changes (the scan sets some sixty of them a frame)
const put = (e, k, v) => { const c = e._px || (e._px = {}); if (c[k] === v) return; c[k] = v; if (k[0] === '-') e.style.setProperty(k, v); else e.style[k] = v; };

// the scan (r14). Where the line is decides every state, so scrubbing back up runs it back. Each room is to
// come (its marker an outline, its row faint), being scanned (tint, marker filled and glowing, row lit, the rule under
// the row running, the area counting up) or surveyed (a red hairline round it, the marker filled, the row as before).
function scan(p, l, ok, vh) {
  const hr = host.getBoundingClientRect(), hh = Math.max(1, hr.height);
  let z, e = 0;   // z: the line, in metres down the print (0 to B). e: how far Stays has slid over the pinned plan (0 to 1)
  if (STILL) z = B + 1;
  else if (PIN && innerWidth > 760) {
    const y = -sec.getBoundingClientRect().top, S = SCAN_LEN * vh;
    z = y <= 0 ? 0 : lineAt(y / S); if (document.body.classList.contains('sx-journey')) e = clamp((y - S) / (SLIDE_LEN * vh));   // (only the Journey slides over)
  } else z = (vh * 0.55 - hr.top) / hh * B;   // a phone: the print passes under a still reading line just below the middle
  const zf = z / B;
  // the draw-in plays on the clock as before, but never lags the line: on a fast scroll the line draws the plan itself
  const dT = out3(clamp(p / 1.9)), d = Math.max(dT, clamp(zf)), cv = host.querySelector('canvas');
  if (cv) put(cv, 'clipPath', d >= 1 ? '' : `inset(0 0 ${((1 - d) * 100).toFixed(2)}% 0)`);
  if (pen) { put(pen, 'top', `${(dT * 100).toFixed(2)}%`); put(pen, 'opacity', dT > 0 && dT < 1 && dT > zf ? '1' : '0'); }
  if (line) {
    const o = zf > 0 && zf < 1 && (dT >= 1 || zf >= dT) ? ss(0, 0.015, zf) * (1 - ss(0.975, 1, zf)) : 0;
    put(line, 'opacity', o.toFixed(3)); put(line, 'transform', `translate3d(0, ${(clamp(zf) * hh).toFixed(1)}px, 0)`);
  }
  labs.forEach((L) => put(L, 'opacity', clamp((d * 100 - +L.dataset.top) / 3).toFixed(3)));   // each name once it is drawn
  let cur = -1, curK = 0;
  ITEMS.forEach((it, i) => {
    const [a, b] = ZR[it.key], f = Math.min(0.3, 0.3 * (b - a)), prog = clamp((z - a) / (b - a)), done = ss(b, b + f, z);
    let now = ss(a, a + f, z) * (1 - done), reach = ss(a, a + f, z);
    if (hovered !== null) { now = i === hovered ? 1 : 0; if (i === hovered) reach = 1; }   // the pointer picks a room, as before
    if (now > curK) { cur = i; curK = now; }
    if (ok) { put(rooms[i], 'opacity', now.toFixed(3)); put(dones[i], 'opacity', (done * (1 - now)).toFixed(3)); }
    // the marker drops on the clock after the draw-in, or as the line comes near it, whichever is first
    const m = pins[i];
    if (m) {
      const kd = Math.max(out3(clamp((p - 1.7 - i * 0.12) / 0.45)), ss(a - 0.8, a, z));
      put(m, 'opacity', kd.toFixed(3)); put(m, 'transform', `translate(-50%, -50%) scale(${((0.55 + 0.45 * kd) * (1 + 0.16 * now)).toFixed(3)})`);
      put(m, '--f', Math.max(now, done).toFixed(3)); put(m, '--g', now.toFixed(3));
    }
    // the row arrives on the clock as before, then waits faint for the line
    const u = units[i], k = out3(clamp((l - i * 0.11) / 0.6));
    put(u, 'opacity', (k * (0.42 + 0.58 * reach)).toFixed(3)); put(u, 'transform', `translateY(${((1 - k) * 14).toFixed(1)}px)`);
    put(u, '--f', now.toFixed(3)); u.classList.toggle('on', now > 0.5);
    const txt = m2(it.area * out3(prog)); if (vals[i].textContent !== txt) vals[i].textContent = txt;
    put(sbars[i], 'transform', `scaleX(${prog.toFixed(4)})`); put(sbars[i], 'opacity', (hovered === null ? now : 0).toFixed(3));
  });
  labs.forEach((L) => L.classList.toggle('on', +L.dataset.i === cur && curK > 0.5));
  // while Stays slides over, the plan gives way a little to the left and dims under it
  if (pinEl) { put(pinEl, 'transform', e > 0 ? `translate3d(${(-e * 0.05 * innerWidth).toFixed(1)}px, 0, 0)` : ''); put(pinEl, '--px-dim', (e * 0.14).toFixed(3)); }
}

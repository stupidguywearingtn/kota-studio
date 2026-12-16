// The three Lisière plans as data, and one drawing routine for every place they appear: the 30's and the 80's paper on
// the maquette, the three cabins on the forest sheet and the plans on the cabin cards. The 3D insides of the 30 and the
// 80 are built from the same data (cabins.js), so the plan you see drawn is the cabin you walk into. The 50's data is
// read off its model (house.js) so its card matches the cabin in the story.
// Local metres: lx across (0 = the left wall's outside face), lz along (0 = the back gable, L = the glazed gable).
// Heights in the window lists are from the ground (the floor is at 0.4).

export const T = 0.3, FFL = 0.4, PORCH = 1.8, APRON = 1.0;

// fixtures: [type, ...]. Boxes are x0, z0, x1, z1. A bed's head and a sofa's back name the side they sit against
// ('x0', 'x1', 'z0', 'z1'). A chair or a WC is its seat centre and the way the sitter faces ('x+', 'x-', 'z+', 'z-').
export const LAYOUTS = {
  m30: {
    name: 'Lisière 30', W: 4.6, L: 8.0, aframe: true, steps: 0.415,      // steps on the door's line
    deckset: { chairs: [[0.42, 9.5, 0.22, true], [3.5, 9.5, -0.22, false]], stump: [4.38, 9.3], logs: [-0.52, 0.12, 8.08] },
    decks: [[-0.6, 5.2, 8.0, 10.8]],
    win: { back: [[0.95, 1.3, 1.4, 1.9], [2.85, 3.75, 1.35, 2.25]], left: [], right: [] },
    parts: [[2.3, 0.3, 2.3, 2.35], [0.3, 2.3, 0.85, 2.3], [1.6, 2.3, 2.35, 2.3]],
    doors: [{ w: 'z', at: 2.3, a: 0.85, b: 1.6, hinge: 'a', into: -1 }],
    fx: [
      ['shower', 1.3, 0.35, 2.25, 1.25, 'z1'], ['wc', 1.93, 1.65, 'x-'], ['basin', 0.6, 0.35, 1.15, 0.8],
      ['bed', 2.6, 0.35, 4.0, 2.35, 'z0'], ['ward', 3.65, 2.55, 4.15, 3.7, 1.1],
      ['run', 0.55, 2.55, 1.15, 4.85, { fridge: [2.55, 3.15], sink: [3.35, 3.85], hob: [4.15, 4.7] }],
      ['table', 2.6, 3.55, 3.4, 4.35], ['chair', 3.0, 3.3, 'z+'], ['chair', 3.0, 4.6, 'z-'],
      ['rug', 2.0, 5.05, 3.3, 7.25], ['sofa', 3.35, 5.1, 4.2, 7.1, 'x1'], ['ctable', 2.3, 5.65, 2.95, 6.55],
      ['stove', 1.0, 6.2], ['arm', 0.75, 6.95, 1.5, 7.7, 'x0'],
    ],
    labels: [['Bain', 0.95, 1.2, 4.0], ['Nuit', 2.95, 2.8, 4.1], ['Cuisine', 1.95, 2.85, 10.2], ['Séjour', 2.65, 7.4, 12.4]],
  },
  m50: {
    name: 'Lisière 50', W: 5.6, L: 10.8, steps: 0.32,
    decks: [[-1.5, 5.6, 10.8, 13.6], [-1.5, 0, 0, 10.8], [-3.6, -1.5, 0, 2.8]], sauna: [-3.4, 0.3, -1.6, 2.4],
    win: { back: [[1.1, 4.5, 0.75, 2.45]], left: [[3.65, 4.55, 0.42, 2.42], [7.9, 10.0, 0.9, 1.75]], right: [[3.85, 4.35, 0.7, 2.5], [6.2, 8.4, 1.45, 2.05]] },
    parts: [[0.3, 3.15, 0.55, 3.15], [1.45, 3.15, 5.3, 3.15], [0.3, 5.05, 0.55, 5.05], [1.45, 5.05, 3.95, 5.05], [4.7, 5.05, 5.3, 5.05], [2.35, 3.2, 2.35, 5.0]],
    doors: [{ w: 'z', at: 3.15, a: 0.55, b: 1.45, hinge: 'a', into: -1 }, { w: 'z', at: 5.05, a: 3.95, b: 4.7, hinge: 'b', into: -1 }],
    fx: [
      ['bed', 1.9, 1.05, 3.7, 3.1, 'z1'], ['side', 1.4, 2.65, 1.85, 3.08], ['side', 3.75, 2.65, 4.2, 3.08], ['ward', 4.7, 0.3, 5.3, 3.08, 2.2],
      ['shower', 2.4, 3.2, 3.5, 4.3, 'x1'], ['basin', 4.78, 3.3, 5.3, 4.1], ['wc', 3.93, 3.55, 'z+'], ['bench', 1.85, 3.35, 2.3, 4.85],
      ['run', 4.68, 5.95, 5.3, 8.65, { sink: [6.65, 7.15], hob: [7.8, 8.4] }],
      ['table', 1.7, 5.9, 2.5, 7.3], ['chair', 1.64, 6.24, 'x+'], ['chair', 1.65, 6.67, 'x+'], ['chair', 2.64, 6.24, 'x-'], ['chair', 2.64, 6.95, 'x-'],
      ['rug', 1.7, 8.55, 4.3, 10.25], ['sofa', 1.9, 8.05, 4.1, 8.95, 'z0'], ['sofa', 0.3, 7.88, 1.12, 10.02, 'x0'],
      ['arm', 3.0, 9.45, 3.75, 10.2, 'z1'], ['stove', 4.75, 9.85], ['ladder', 3.33, 5.1, 3.77, 5.86],
    ],
    loft: [0.3, 3.1, 5.3, 5.1],
    labels: [['Chambre', 1.0, 0.85, 14.0], ['Vestiaire', 1.1, 4.3, 3.6], ['Salle d’eau', 3.05, 4.72, 5.2], ['Séjour, cuisine', 3.0, 7.75, 27.0]],
  },
  m80: {
    name: 'Lisière 80', W: 6.4, L: 15.0, steps: 0.4516, side: true,      // steps on the door's line
    deckset: { chairs: [[4.6, 16.45, 0.16, true], [5.9, 16.45, -0.16, false]], stump: [5.25, 16.15], logs: [-1.45, -0.45, 15.08] },
    decks: [[-1.6, 7.0, 15.0, 17.8], [-1.6, 0, 6.0, 15.0]],          // one clean L: the front deck runs out to the side deck's edge
    win: { back: [[1.0, 2.5, 1.4, 2.3], [4.2, 5.4, 1.4, 2.3]], left: [[7.2, 9.0, 1.3, 2.3], [9.8, 11.8, 0.45, 2.45], [12.7, 14.6, 1.25, 2.3]], right: [[7.0, 9.0, 1.3, 2.3], [11.2, 13.4, 0.75, 2.45]] },
    parts: [[0.3, 3.45, 2.2, 3.45], [3.0, 3.45, 3.4, 3.45], [4.2, 3.45, 6.1, 3.45], [3.2, 0.3, 3.2, 3.45],
      [0.3, 4.55, 1.2, 4.55], [2.0, 4.55, 3.15, 4.55], [3.85, 4.55, 4.6, 4.55], [3.0, 4.55, 3.0, 6.2], [4.6, 4.55, 4.6, 6.2], [0.3, 6.2, 4.6, 6.2]],
    doors: [{ w: 'z', at: 3.45, a: 2.2, b: 3.0, hinge: 'a', into: -1 }, { w: 'z', at: 3.45, a: 3.4, b: 4.2, hinge: 'b', into: -1 },
      { w: 'z', at: 4.55, a: 1.2, b: 2.0, hinge: 'b', into: 1 }, { w: 'z', at: 4.55, a: 3.15, b: 3.85, hinge: 'a', into: 1 }],
    fx: [
      ['bed', 0.95, 0.35, 2.55, 2.35, 'z0'], ['side', 0.42, 0.35, 0.88, 0.8], ['side', 2.62, 0.35, 3.08, 0.8], ['ward', 0.35, 2.85, 1.95, 3.4, 2.1],
      ['bed', 3.5, 0.35, 4.4, 2.35, 'z0'], ['bed', 5.15, 0.35, 6.05, 2.35, 'z0'], ['side', 4.6, 0.35, 4.95, 0.75], ['ward', 4.45, 2.85, 6.05, 3.4, 2.1],
      ['shower', 0.35, 5.25, 1.25, 6.15, 'x1'], ['basin', 1.45, 5.75, 2.3, 6.15], ['wc', 2.63, 5.2, 'x-'],
      ['wc', 4.23, 5.2, 'x-'], ['washer', 3.05, 5.55, 3.65, 6.15],
      ['tall', 0.35, 6.25, 0.95, 6.9], ['run', 0.95, 6.25, 2.9, 6.85, { sink: [1.5, 2.05], hob: [2.25, 2.8] }], ['ladder', 3.0, 6.2, 3.5, 6.95],
      ['island', 1.1, 7.7, 3.3, 8.6], ['stool', 1.55, 8.92], ['stool', 2.2, 8.92], ['stool', 2.85, 8.92],
      ['table', 2.6, 9.6, 3.7, 12.0], ['chair', 2.3, 10.0, 'x+'], ['chair', 2.3, 10.8, 'x+'], ['chair', 2.3, 11.6, 'x+'],
      ['chair', 4.0, 10.0, 'x-'], ['chair', 4.0, 10.8, 'x-'], ['chair', 4.0, 11.6, 'x-'], ['chair', 3.15, 9.3, 'z+'], ['chair', 3.15, 12.3, 'z-'],
      ['rug', 1.6, 12.7, 3.6, 14.75], ['sofa', 0.35, 12.55, 1.25, 14.75, 'x0'], ['ctable', 1.85, 13.1, 2.85, 14.2],
      ['arm', 3.65, 12.85, 4.4, 13.6, 'x1'], ['arm', 3.65, 13.9, 4.4, 14.65, 'x1'], ['stove', 5.45, 14.2],
    ],
    loft: [0.3, 3.45, 6.1, 6.2],
    labels: [['Chambre', 1.6, 2.56, 9.1], ['Chambre', 4.95, 2.56, 9.1], ['Entrée', 5.35, 4.15, null], ['Bain', 0.78, 5.0, 4.5], ['WC', 3.45, 5.35, 2.6],
      ['Cuisine', 4.35, 7.4, null], ['Repas', 5.15, 10.8, null], ['Séjour', 4.95, 12.3, 51.0]],
  },
};

// the same windows in the form the 3D wants (absolute heights), for each side
export const windowsOf = (k) => LAYOUTS[k].win;

// ---- drawing ---------------------------------------------------------------------------------------------------------
// c: a 2D context; P(lx, lz) -> [x, y] in pixels; m: pixels per metre. o.labels, o.dims, o.decks switch those on;
// o.mini draws only walls, glass and the main furniture (for the small plans on the forest sheet).
export function drawPlan(c, k, P, m, o = {}) {
  const Lk = LAYOUTS[k], { W, L } = Lk, ink = o.ink || '#171615', red = o.red || '#c8372d', paper = o.paper || '#fbf9f4';
  const R = (x0, z0, x1, z1) => { const [a, b] = P(x0, z0), [e, f] = P(x1, z1); return [Math.min(a, e), Math.min(b, f), Math.abs(e - a), Math.abs(f - b)]; };
  const fillR = (x0, z0, x1, z1, col) => { c.fillStyle = col; c.fillRect(...R(x0, z0, x1, z1)); };
  const strokeR = (x0, z0, x1, z1) => c.strokeRect(...R(x0, z0, x1, z1));
  const line = (x0, z0, x1, z1) => { c.beginPath(); c.moveTo(...P(x0, z0)); c.lineTo(...P(x1, z1)); c.stroke(); };
  const circ = (x, z, r, fill) => { c.beginPath(); c.arc(...P(x, z), r * m, 0, Math.PI * 2); fill ? c.fill() : c.stroke(); };
  const ell = (x, z, rx, rz) => { const [a, b] = P(x, z), [e, f] = P(x + rx, z + rz); c.beginPath(); c.ellipse(a, b, Math.abs(e - a), Math.abs(f - b), 0, 0, Math.PI * 2); c.stroke(); };
  const lw = o.lw || 1, thin = Math.max(0.7, m * 0.011) * lw, mid = Math.max(0.9, m * 0.016) * lw;   // o.lw: heavier lines for a plan shown small
  c.save(); c.lineJoin = 'miter'; c.lineCap = 'butt';
  // decks and the sauna deck, boards drawn along their length
  if (o.decks !== false) for (const [x0, x1, z0, z1] of Lk.decks) {
    fillR(x0, z0, x1, z1, o.deck || '#ece5d6'); c.strokeStyle = 'rgba(120,100,80,.3)'; c.lineWidth = thin * 0.8;
    if (!o.mini) { const along = (x1 - x0) > (z1 - z0); for (let u = 0.145; u < (along ? z1 - z0 : x1 - x0); u += 0.145) along ? line(x0, z0 + u, x1, z0 + u) : line(x0 + u, z0, x0 + u, z1); }
    c.strokeStyle = 'rgba(23,22,21,.45)'; c.lineWidth = thin; strokeR(x0, z0, x1, z1);
  }
  if (Lk.sauna && (!o.mini || o.sauna)) { const [x0, z0, x1, z1] = Lk.sauna; fillR(x0, z0, x1, z1, paper); c.fillStyle = ink; for (const q of [[x0, z0, x1, z0 + 0.12], [x0, z1 - 0.12, x1, z1], [x0, z0, x0 + 0.12, z1], [x1 - 0.12, z0, x1, z1]]) fillR(...q, ink); }
  if (Lk.steps && o.decks !== false) { const xm = W * Lk.steps, z0 = L + PORCH + APRON; c.strokeStyle = 'rgba(23,22,21,.45)'; c.lineWidth = thin; fillR(xm - 0.9, z0, xm + 0.9, z0 + 0.48, o.deck || '#ece5d6'); strokeR(xm - 0.9, z0, xm + 0.9, z0 + 0.24); strokeR(xm - 0.9, z0 + 0.24, xm + 0.9, z0 + 0.48); }
  // the porch roof's two posts
  for (const x of [0.02, W - 0.22]) fillR(x, L + PORCH - 0.24, x + 0.2, L + PORCH - 0.04, ink);
  // inside, then the shell: three solid walls with their windows cut out, the glazed gable as glass
  fillR(T, T, W - T, L, paper);
  fillR(0, 0, W, T, ink); fillR(0, 0, T, L, ink); fillR(W - T, 0, W, L, ink);
  const glass = (x0, z0, x1, z1, alongX, door) => {
    fillR(x0, z0, x1, z1, paper); c.strokeStyle = ink; c.lineWidth = thin;
    if (alongX) { line(x0, z0, x1, z0); line(x0, z1, x1, z1); c.lineWidth = door ? mid * 1.2 : thin; line(x0, (z0 + z1) / 2, x1, (z0 + z1) / 2); }
    else { line(x0, z0, x0, z1); line(x1, z0, x1, z1); c.lineWidth = door ? mid * 1.2 : thin; line((x0 + x1) / 2, z0, (x0 + x1) / 2, z1); }
  };
  for (const [u0, u1, y0] of Lk.win.back) glass(u0, 0, u1, T, true, y0 < 0.6);
  for (const [u0, u1, y0] of Lk.win.left) glass(0, u0, T, u1, false, y0 < 0.6);
  for (const [u0, u1, y0] of Lk.win.right) glass(W - T, u0, W, u1, false, y0 < 0.6);
  { c.strokeStyle = ink; c.lineWidth = mid; line(T, L - 0.2, W - T, L - 0.2); c.lineWidth = thin; line(T, L - 0.12, W - T, L - 0.12);
    fillR(0, L - 0.24, T, L, ink); fillR(W - T, L - 0.24, W, L, ink);
    const bays = Lk.aframe ? [0.33, 0.5, 0.67] : [0.375, 0.7]; for (const f of bays) fillR(W * f - 0.03, L - 0.24, W * f + 0.03, L - 0.08, ink);
    // the sliding leaf, parked open beside its bay
    const [a, b] = Lk.aframe ? [0.5, 0.67] : [0.375, 0.7]; c.lineWidth = mid; line(W * a, L - 0.04, W * b, L - 0.04); }
  if (Lk.aframe && !o.mini) {                                          // where the roof comes down to 1.8 m over the floor
    const d = (FFL + 1.8 - 0.95) / 1.75; c.save(); c.setLineDash([m * 0.1, m * 0.07]); c.strokeStyle = 'rgba(23,22,21,.5)'; c.lineWidth = thin;
    line(d, T, d, L - 0.25); line(W - d, T, W - d, L - 0.25); c.restore();
    if (o.labels !== false) { const [px, py] = P(W - d - 0.06, L - 0.75); c.save(); c.translate(px, py); c.rotate(Math.atan2(P(0, 1)[1] - P(0, 0)[1], P(0, 1)[0] - P(0, 0)[0]) - Math.PI); c.textAlign = 'left'; c.fillStyle = 'rgba(23,22,21,.6)'; c.font = `500 ${Math.round(m * 0.12)}px "Barlow Condensed", "Arial Narrow", sans-serif`; c.fillText('1.8 M CLEAR', 0, 0); c.restore(); }
  }
  // partitions, 100 mm
  for (const [x0, z0, x1, z1] of Lk.parts) fillR(Math.min(x0, x1) - (x0 === x1 ? 0.05 : 0), Math.min(z0, z1) - (z0 === z1 ? 0.05 : 0), Math.max(x0, x1) + (x0 === x1 ? 0.05 : 0), Math.max(z0, z1) + (z0 === z1 ? 0.05 : 0), ink);
  // doors: the leaf standing open and the arc it swings through
  if (!o.mini) for (const d of Lk.doors) {
    const w = d.b - d.a, h = d.hinge === 'a' ? d.a : d.b, other = d.hinge === 'a' ? d.b : d.a;
    c.strokeStyle = ink; c.lineWidth = mid;
    const [hx, hz] = d.w === 'z' ? [h, d.at] : [d.at, h], [lx, lz] = d.w === 'z' ? [h, d.at + d.into * w] : [d.at + d.into * w, h];
    line(hx, hz, lx, lz);
    c.lineWidth = thin; c.beginPath(); const [cx, cy] = P(hx, hz), [ax, ay] = P(lx, lz), [bx, by] = d.w === 'z' ? P(other, d.at) : P(d.at, other);
    const a0 = Math.atan2(ay - cy, ax - cx), a1 = Math.atan2(by - cy, bx - cx); let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    c.arc(cx, cy, w * m, a0, a0 + da, da < 0); c.stroke();
  }
  // the loft over the core, dashed in red, and its ladder
  if (Lk.loft && !o.mini) { c.save(); c.setLineDash([m * 0.14, m * 0.09]); c.strokeStyle = red; c.lineWidth = mid; strokeR(Lk.loft[0] + 0.06, Lk.loft[1] + 0.06, Lk.loft[2] - 0.06, Lk.loft[3] - 0.06); c.restore(); }
  // fixtures
  c.strokeStyle = ink; c.lineWidth = o.mini ? thin : mid * 0.85;
  const side = (s, x0, z0, x1, z1, d) => (s === 'x0' ? [x0, z0, x0 + d, z1] : s === 'x1' ? [x1 - d, z0, x1, z1] : s === 'z0' ? [x0, z0, x1, z0 + d] : [x0, z1 - d, x1, z1]);
  const MAIN = new Set(['bed', 'run', 'table', 'sofa', 'shower', 'island', 'ward', 'tall', 'stove']);
  for (const f of Lk.fx) {
    const t = f[0]; if (o.mini && !MAIN.has(t)) continue;
    if (t === 'bed') {
      const [, x0, z0, x1, z1, head] = f; fillR(x0, z0, x1, z1, paper); strokeR(x0, z0, x1, z1); if (o.mini) continue;
      const alongZ = head[0] === 'z', w = alongZ ? x1 - x0 : z1 - z0, n = w > 1.2 ? 2 : 1, pw = (w - 0.12 - (n - 1) * 0.08) / n;
      for (let i = 0; i < n; i++) { const u = (alongZ ? x0 : z0) + 0.06 + i * (pw + 0.08); const [hx0, hz0, hx1, hz1] = side(head, x0, z0, x1, z1, 0.45); alongZ ? strokeR(u, hz0 + 0.06, u + pw, hz1 - 0.06) : strokeR(hx0 + 0.06, u, hx1 - 0.06, u + pw); }
      const [qx0, qz0, qx1, qz1] = side(head === 'z0' ? 'z1' : head === 'z1' ? 'z0' : head === 'x0' ? 'x1' : 'x0', x0, z0, x1, z1, (alongZ ? z1 - z0 : x1 - x0) * 0.62);
      c.lineWidth = thin; alongZ ? line(x0, head === 'z0' ? qz0 : qz1, x1, head === 'z0' ? qz0 : qz1) : line(head === 'x0' ? qx0 : qx1, z0, head === 'x0' ? qx0 : qx1, z1);
      c.lineWidth = mid * 0.85;
    } else if (t === 'side' || t === 'table' || t === 'island' || t === 'bench' || t === 'ctable') { const [, x0, z0, x1, z1] = f; fillR(x0, z0, x1, z1, paper); strokeR(x0, z0, x1, z1); }
    else if (t === 'ward') { const [, x0, z0, x1, z1] = f; strokeR(x0, z0, x1, z1); c.lineWidth = thin; line(x0, z0, x1, z1); c.lineWidth = mid * 0.85; }
    else if (t === 'tall' || t === 'washer') { const [, x0, z0, x1, z1] = f; strokeR(x0, z0, x1, z1); c.lineWidth = thin; if (t === 'tall') { line(x0, z0, x1, z1); line(x0, z1, x1, z0); } else circ((x0 + x1) / 2, (z0 + z1) / 2, Math.min(x1 - x0, z1 - z0) * 0.32); c.lineWidth = mid * 0.85; }
    else if (t === 'run') {
      const [, x0, z0, x1, z1, o2] = f, alongZ = z1 - z0 > x1 - x0; strokeR(x0, z0, x1, z1); if (o.mini) continue; c.lineWidth = thin;
      const span = (a, b, fn) => (alongZ ? fn(x0, a, x1, b) : fn(a, z0, b, z1));
      if (o2.fridge) span(...o2.fridge, (a, b, e, g) => { line(a, b, e, g); line(a, g, e, b); });
      if (o2.sink) span(...o2.sink, (a, b, e, g) => { const ix = 0.08; c.beginPath(); c.roundRect(...R(a + ix, b + ix, e - ix, g - ix), m * 0.05); c.stroke(); circ((a + e) / 2, (b + g) / 2, 0.025); });
      if (o2.hob) span(...o2.hob, (a, b, e, g) => { for (const [u, v] of [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]]) circ(a + (e - a) * u, b + (g - b) * v, Math.min(e - a, g - b) * 0.15); });
      c.lineWidth = mid * 0.85;
    } else if (t === 'chair') {
      const [, x, z, face] = f, s = 0.21; fillR(x - s, z - s, x + s, z + s, paper); strokeR(x - s, z - s, x + s, z + s);
      const b = { 'x+': [x - s, z - s, x - s + 0.06, z + s], 'x-': [x + s - 0.06, z - s, x + s, z + s], 'z+': [x - s, z - s, x + s, z - s + 0.06], 'z-': [x - s, z + s - 0.06, x + s, z + s] }[face]; fillR(...b, ink);
    } else if (t === 'stool') { const [, x, z] = f; circ(x, z, 0.17); }
    else if (t === 'sofa' || t === 'arm') {
      const [, x0, z0, x1, z1, back] = f; fillR(x0, z0, x1, z1, paper); strokeR(x0, z0, x1, z1); if (o.mini) continue; c.lineWidth = thin;
      const [b0, b1, b2, b3] = side(back, x0, z0, x1, z1, 0.2); strokeR(b0, b1, b2, b3);
      const alongZ = back[0] === 'x', len = alongZ ? z1 - z0 : x1 - x0, arm = 0.16;
      if (alongZ) { strokeR(x0, z0, x1, z0 + arm); strokeR(x0, z1 - arm, x1, z1); } else { strokeR(x0, z0, x0 + arm, z1); strokeR(x1 - arm, z0, x1, z1); }
      const n = t === 'arm' ? 1 : Math.max(2, Math.round((len - 2 * arm) / 0.75)); for (let i = 1; i < n; i++) { const u = (alongZ ? z0 : x0) + arm + (len - 2 * arm) * i / n; alongZ ? line(back === 'x0' ? x0 + 0.2 : x0, u, back === 'x0' ? x1 : x1 - 0.2, u) : line(u, back === 'z0' ? z0 + 0.2 : z0, u, back === 'z0' ? z1 : z1 - 0.2); }
      c.lineWidth = mid * 0.85;
    } else if (t === 'rug') { if (o.mini) continue; const [, x0, z0, x1, z1] = f; c.save(); c.setLineDash([m * 0.06, m * 0.05]); c.lineWidth = thin; c.strokeStyle = 'rgba(23,22,21,.55)'; strokeR(x0, z0, x1, z1); c.restore(); }
    else if (t === 'shower') {
      const [, x0, z0, x1, z1, gl] = f; strokeR(x0, z0, x1, z1); c.lineWidth = thin; line(x0, z0, x1, z1); line(x0, z1, x1, z0); circ((x0 + x1) / 2, (z0 + z1) / 2, 0.04);
      c.lineWidth = mid * 1.4; const [g0, g1, g2, g3] = side(gl, x0, z0, x1, z1, 0); gl[0] === 'x' ? line(g0, z0, g0, z0 + (z1 - z0) * 0.6) : line(x0 + (x1 - x0) * 0.4, g1, x1, g1); c.lineWidth = mid * 0.85;
    } else if (t === 'wc') {
      const [, x, z, face] = f, dirs = { 'x+': [1, 0], 'x-': [-1, 0], 'z+': [0, 1], 'z-': [0, -1] }, [dx, dz] = dirs[face];
      const bx = x - dx * 0.26, bz = z - dz * 0.26;                       // the cistern against the wall behind
      dx ? strokeR(bx - 0.08, z - 0.2, bx + 0.08, z + 0.2) : strokeR(x - 0.2, bz - 0.08, x + 0.2, bz + 0.08);
      ell(x + dx * 0.06, z + dz * 0.06, dx ? 0.24 : 0.18, dx ? 0.18 : 0.24);
    } else if (t === 'basin') { const [, x0, z0, x1, z1] = f; strokeR(x0, z0, x1, z1); c.lineWidth = thin; ell((x0 + x1) / 2, (z0 + z1) / 2, (x1 - x0) * 0.32, (z1 - z0) * 0.3); c.lineWidth = mid * 0.85; }
    else if (t === 'stove') { const [, x, z] = f; c.fillStyle = 'rgba(23,22,21,.08)'; c.fillRect(...R(x - 0.5, z - 0.5, x + 0.5, z + 0.5)); circ(x, z, 0.26); c.fillStyle = red; circ(x, z, 0.08, true); }
    else if (t === 'ladder') { if (o.mini) continue; const [, x0, z0, x1, z1] = f; c.lineWidth = thin; line(x0, z0, x0, z1); line(x1, z0, x1, z1); for (let z = z0 + 0.12; z < z1; z += 0.2) line(x0, z, x1, z); c.lineWidth = mid * 0.85; }
  }
  // room names, with their areas under them
  if (o.labels !== false && !o.mini) {
    c.textAlign = 'center'; c.fillStyle = ink;
    for (const [n, x, z, a] of Lk.labels) {
      const [px, py] = P(x, z); c.font = `600 ${Math.round(m * 0.2)}px "Barlow Condensed", "Arial Narrow", sans-serif`;
      c.save(); c.translate(px, py); if (c.letterSpacing !== undefined) c.letterSpacing = `${(m * 0.025).toFixed(1)}px`; c.fillText(n.toUpperCase(), 0, 0);
      if (a) { c.font = `500 ${Math.round(m * 0.15)}px "Barlow Condensed", "Arial Narrow", sans-serif`; c.fillStyle = 'rgba(23,22,21,.6)'; c.fillText(`${a.toFixed(1)} m²`, 0, m * 0.2); c.fillStyle = ink; }
      c.restore();
    }
    if (Lk.loft) { const [px, py] = P(Lk.loft[0] + 0.5, Lk.loft[1] + 0.35); c.save(); c.textAlign = 'left'; c.fillStyle = red; c.font = `600 ${Math.round(m * 0.14)}px "Barlow Condensed", "Arial Narrow", sans-serif`; c.fillText('MEZZANINE', px, py); c.restore(); }
    c.textAlign = 'left';
  }
  c.restore();
}

// a plan on its own canvas, the glazed gable to the right, for the cabin cards: all three at the same scale
// Each card's plan is scaled to fill its frame (Sam, Nov 24: "Lisière 30 feels there's empty space on the floor plan, and
// Lisière 50 as well, Lisière 80 is more full, so make sure you scale that properly"): the cabin, its decks, the sauna and
// the steps, fitted with a small margin and centred, the length running across. The frame is the same for all three.
// Round five (page fixes): the room names and areas were painted at a fraction of a pixel in the card's small frame and
// read as smudges. The card now shows what reads at that size: the walls and the glass, the main furniture and the decks
// as a tone, with heavier lines, and two dimension lines in type the size of the page's labels, the cabin's width up the
// back gable and its length under the plan. The canvas is drawn near the size it is shown at, so the lines stay crisp.
export function planCard(k, ppm = 24) {
  const VW = 18.6, VH = 11.6, dpr = 2, mg = 0.55, dimL = 1.15, dimB = 1.15;
  const cv = document.createElement('canvas'); cv.width = Math.round(VW * ppm * dpr); cv.height = Math.round(VH * ppm * dpr);
  const Lk = LAYOUTS[k], dk = Lk.decks || [], sa = Lk.sauna ? [Lk.sauna] : [];
  const x0 = Math.min(0, ...dk.map((q) => q[0]), ...sa.map((q) => q[0])), x1 = Math.max(Lk.W, ...dk.map((q) => q[1]), ...sa.map((q) => q[2]));
  const z0 = Math.min(0, ...dk.map((q) => q[2]), ...sa.map((q) => q[1])), z1 = Math.max(Lk.L, ...dk.map((q) => q[3]), ...sa.map((q) => q[3]), Lk.steps ? Lk.L + PORCH + APRON + 0.5 : 0);
  const aw = VW - 2 * mg - dimL, ah = VH - 2 * mg - dimB;
  const f = Math.min(aw / (z1 - z0), ah / (x1 - x0));
  const ox = mg + dimL + (aw - (z1 - z0) * f) / 2, oy = mg + (ah - (x1 - x0) * f) / 2;
  const c = cv.getContext('2d'), m = ppm * dpr, P = (lx, lz) => [(ox + (lz - z0) * f) * m, (oy + (lx - x0) * f) * m];
  drawPlan(c, k, P, m * f, { paper: '#ffffff', mini: true, labels: false, sauna: true, lw: 2.4 });
  // the two dimension lines: hairline, a slash at each end, the figure on a gap in the line
  const ink = 'rgba(23, 22, 21, .78)', bg = '#faf8f2', fs = 0.8 * m, tk = 0.16 * m;
  c.save(); c.strokeStyle = ink; c.lineWidth = Math.max(1, m * 0.028); c.fillStyle = ink;
  c.font = `500 ${Math.round(fs)}px "Barlow Condensed", "Arial Narrow", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  if (c.letterSpacing !== undefined) c.letterSpacing = `${(fs * 0.06).toFixed(1)}px`;
  const dim = (ax, ay, bx, by, label) => {
    c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
    for (const [x, y] of [[ax, ay], [bx, by]]) { c.beginPath(); c.moveTo(x - tk, y + tk); c.lineTo(x + tk, y - tk); c.stroke(); }
    const mx = (ax + bx) / 2, my = (ay + by) / 2, vert = Math.abs(bx - ax) < 1, w = c.measureText(label).width + fs * 0.5;
    c.save(); c.translate(mx, my); if (vert) c.rotate(-Math.PI / 2);
    c.fillStyle = bg; c.fillRect(-w / 2, -fs * 0.55, w, fs * 1.1); c.fillStyle = ink; c.fillText(label, 0, fs * 0.04); c.restore();
  };
  const yb = (oy + (x1 - x0) * f + 0.55) * m, [la] = P(0, 0), [lb] = P(0, Lk.L);
  dim(la, yb, lb, yb, `${Lk.L.toFixed(1)} m`);
  const xl = (ox - 0.55) * m, [, wa] = P(0, 0), [, wb] = P(Lk.W, 0);
  dim(xl, wa, xl, wb, `${Lk.W.toFixed(1)} m`);
  c.restore();
  return cv;
}

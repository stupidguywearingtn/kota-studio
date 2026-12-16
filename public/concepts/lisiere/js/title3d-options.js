const _dbg = {};   // Kota : anciens outils de mise au point, gardés en local (aucun crochet global)
// "One way of building." on the forest sheet, with height, behind ?tdepth= (Sam, Dec 3: "is there a way to add some
// depth into the letters, so One way of building feels like it has some height to it, instead of lying flat on the
// map? Just that title"). Without the switch the title is painted flat in the sheet as before.
//   ?tdepth=card    Card: the letters cut from black card, 6 cm on letters about 1.8 m tall, crisp edges
//   ?tdepth=relief  Relief: the paper itself pushed up into the letters, a soft rounded edge, the ink on the faces that
//                   look up (coloured by the slope of each face, so the words still read from a low camera)
//   ?tdepth=timber  Timber: chunky larch blocks like a model maker's letters, 20 cm thick, sanded edges, grain
// Each sits in a soft contact shadow (a blurred copy of the letters under their feet): the sun's shadow box does not
// reach this corner of the sheet for most of the story.
// Procedural, no font files: cabins.js paints the title into a canvas of its own (same face, same place), this file
// traces the letters' outlines out of that canvas (every boundary between ink and paper, linked into loops, smoothed,
// thinned), tells the holes of a, b, d, e, g, o from the outsides by their winding, and extrudes them with THREE.
// The letters hang off the forest sheet's own mesh, so they fold, turn and appear with it.
import * as THREE from 'three';

// Sam's picks. picks21 (Dec 3): "relief for the text One way of building, and apply timber to Lisière 30, Lisière 50,
// Lisière 80" (?tdepth=pick21). Then, the same day: "since the text is so small, it's hard to read. On One way of
// building add the third option, and for the three models use option one instead": the title in timber, the names in
// card, the default now ('pick'). ?tdepth=now brings back the flat print; card|relief|timber show one treatment on the
// title alone, as in the round.
const QS = new URLSearchParams('');
const COMBO = { pick: { title: ['timber', 'timber'], names: ['namesCard', 'card'] }, pick21: { title: ['relief', 'relief'], names: ['names', 'timber'] } };
export const KEY = QS.get('tdepth') === 'now' ? null : ['card', 'relief', 'timber', 'pick21'].includes(QS.get('tdepth')) ? QS.get('tdepth') : 'pick';
export const NAMES = !!COMBO[KEY];                    // the three cabins' names in 3D too

const SPEC = {                                       // metres: the letters are about 1.8 m tall on the sheet
  card: { depth: 0.06, bevel: 0.004, segs: 1, ao: 5, aoA: 0.42 },
  relief: { depth: 0.06, bevel: 0.026, segs: 4, ao: 9, aoA: 0.3 },
  timber: { depth: 0.2, bevel: 0.014, segs: 3, ao: 12, aoA: 0.5 },
  names: { depth: 0.07, bevel: 0.006, segs: 2, ao: 4, aoA: 0.42, sc: 4 },   // the cabins' names, about 0.5 m tall: timber in proportion
  namesCard: { depth: 0.022, bevel: 0.002, segs: 1, ao: 3, aoA: 0.36, sc: 4 },   // and card in proportion: thin, so the small words stay crisp
};

// every boundary between ink and paper as directed unit edges, inside on the left (y down), linked into closed loops
function loopsOf(img, W, H) {
  const A = img.data, inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H && A[(y * W + x) * 4 + 3] > 127;
  const out = new Map(), key = (x, y) => y * (W + 2) + x;
  const add = (x0, y0, x1, y1) => { const k = key(x0, y0); let a = out.get(k); if (!a) out.set(k, (a = [])); a.push([x1, y1]); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!inside(x, y)) continue;
    if (!inside(x, y - 1)) add(x + 1, y, x, y);
    if (!inside(x - 1, y)) add(x, y, x, y + 1);
    if (!inside(x, y + 1)) add(x, y + 1, x + 1, y + 1);
    if (!inside(x + 1, y)) add(x + 1, y + 1, x + 1, y);
  }
  const loops = [];
  for (const [k0, list] of out) {
    while (list.length) {
      const x0 = k0 % (W + 2), y0 = Math.floor(k0 / (W + 2)), pts = [[x0, y0]];
      let [cx, cy] = list.pop(), dx = cx - x0, dy = cy - y0;
      while (!(cx === x0 && cy === y0)) {
        pts.push([cx, cy]);
        const c = out.get(key(cx, cy)); if (!c || !c.length) break;   // never expected: every corner has as many ways out as in
        // where two pieces touch at a corner, keep turning the way a corner of the same piece turns
        let best = 0;
        if (c.length > 1) { let bs = 9; c.forEach(([nx, ny], i) => { const ex = nx - cx, ey = ny - cy, cr = dx * ey - dy * ex, sc = cr < 0 ? 0 : cr === 0 ? 1 : 2; if (sc < bs) { bs = sc; best = i; } }); }
        const [nx, ny] = c.splice(best, 1)[0];
        dx = nx - cx; dy = ny - cy; cx = nx; cy = ny;
      }
      if (pts.length >= 8) loops.push(pts);
    }
  }
  return loops;
}
// the staircase to a smooth line: the middle of every step, relaxed twice, then thinned (Douglas-Peucker)
function smooth(pts) {
  const n = pts.length; let p = pts.map((a, i) => { const b = pts[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; });
  for (let it = 0; it < 2; it++) p = p.map((a, i) => { const b = p[(i + n - 1) % n], c = p[(i + 1) % n]; return [(b[0] + 2 * a[0] + c[0]) / 4, (b[1] + 2 * a[1] + c[1]) / 4]; });
  const keep = new Uint8Array(n), eps = 0.28;
  const rdp = (i, j) => {
    const [ax, ay] = p[i], [bx, by] = p[j % n], lx = bx - ax, ly = by - ay, L = Math.hypot(lx, ly) || 1; let m = -1, md = 0;
    for (let k = i + 1; k < j; k++) { const [qx, qy] = p[k % n], d = Math.abs((qx - ax) * ly - (qy - ay) * lx) / L; if (d > md) { md = d; m = k; } }
    if (md > eps) { keep[m % n] = 1; rdp(i, m); rdp(m, j); }
  };
  keep[0] = 1; const h = Math.floor(n / 2); keep[h] = 1; rdp(0, h); rdp(h, n);
  return p.filter((_, i) => keep[i]);
}
const area = (p) => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const inPoly = (pt, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };

// a small procedural larch: warm stripes along x, drifting, with darker latewood lines
function larch() {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const c = cv.getContext('2d');
  c.fillStyle = '#a58c6e'; c.fillRect(0, 0, 512, 512);              // natural larch, pale and a little grey, like the cabins' boards
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < 512; y += 1) {
    const w = Math.sin(y * 0.09) * 0.5 + Math.sin(y * 0.023 + 2) * 0.5, a = 0.04 + 0.16 * Math.pow(Math.max(0, Math.sin(y * 0.31 + w * 3)), 6);
    c.fillStyle = `rgba(86, 62, 40, ${a.toFixed(3)})`; c.fillRect(0, y, 512, 1);
  }
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(70, 50, 32, ${(rnd() * 0.07).toFixed(3)})`; c.fillRect(rnd() * 512, rnd() * 512, 6 + rnd() * 40, 1); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.repeat.set(1.2, 1.2);
  return t;
}

// title, names: { draw(ctx), box: [x0, y0, x1, y1] in sheet pixels, PXM, FWk, D }. A group in the sheet mesh's own frame
export function build(title, names) {
  if (!KEY) return null;
  const g = new THREE.Group(); g.name = `title in 3D (${KEY})`;
  const C = COMBO[KEY], a = C ? one(title, ...C.title) : one(title, KEY, KEY); g.add(a);
  if (C && names) g.add(one(names, ...C.names));
  g.userData = { title: a.userData, names: NAMES && names ? g.children[1].userData : null };
  _dbg.title3d = g.userData; _dbg.title3dGroup = g;   // for the checks
  return g;
}
function one(t, specKey, look) {
  const S = SPEC[specKey], SC = S.sc || 2, [bx0, by0, bx1, by1] = t.box, W = Math.ceil((bx1 - bx0) * SC), H = Math.ceil((by1 - by0) * SC);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  c.scale(SC, SC); c.translate(-bx0, -by0); c.fillStyle = '#000'; t.draw(c);
  const loops = loopsOf(c.getImageData(0, 0, W, H), W, H).map(smooth).filter((p) => p.length >= 4);
  // to the sheet's plane: x across, y up the sheet, in metres from its middle
  const toM = (p) => p.map(([x, y]) => new THREE.Vector2((x / SC + bx0) / t.PXM - t.FWk / 2, t.D / 2 - (y / SC + by0) / t.PXM));
  const outers = [], holes = [];
  for (const p of loops) (area(p) < 0 ? outers : holes).push(p);   // traced inside-left in y down: outsides wind one way, holes the other
  const shapes = outers.map((p) => ({ p, s: new THREE.Shape(toM(p)), a: Math.abs(area(p)) }));
  for (const h of holes) {
    const home = shapes.filter((o) => inPoly(h[0], o.p)).sort((a, b) => a.a - b.a)[0];
    if (home) home.s.holes.push(new THREE.Path(toM(h)));
  }
  const geo = new THREE.ExtrudeGeometry(shapes.map((o) => o.s), { depth: S.depth, bevelEnabled: true, bevelThickness: S.bevel, bevelSize: S.bevel, bevelOffset: -S.bevel, bevelSegments: S.segs, curveSegments: 4 });
  geo.computeVertexNormals();
  const INK = new THREE.Color('#1b1a18'), PAPER = new THREE.Color('#efebe2');
  let mats;
  if (look === 'card') mats = [new THREE.MeshStandardMaterial({ color: INK, roughness: 0.82, metalness: 0 }), new THREE.MeshStandardMaterial({ color: new THREE.Color('#3b3834'), roughness: 0.9 })];
  else if (look === 'relief') {
    // one material, the colour by the slope of each face: the faces that look up take the ink, the walls stay paper
    const nz = geo.attributes.normal, col = new Float32Array(nz.count * 3), cl = new THREE.Color();
    for (let i = 0; i < nz.count; i++) { const k = Math.min(1, Math.max(0, (nz.getZ(i) - 0.3) / 0.35)); cl.copy(PAPER).lerp(INK, k * k * (3 - 2 * k)); col.set([cl.r, cl.g, cl.b], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    mats = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, envMapIntensity: 0.36 });
  } else { const g = larch(); g.repeat.set(0.9, 0.9); mats = [new THREE.MeshStandardMaterial({ map: g, roughness: 0.74 }), new THREE.MeshStandardMaterial({ map: g, color: new THREE.Color('#cdbca6'), roughness: 0.82 })]; }
  const mesh = new THREE.Mesh(geo, mats); mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.position.z = S.bevel + 0.002;                               // its foot on the paper (the bevel reaches below z = 0)
  const g = new THREE.Group(); g.name = `letters (${specKey})`; g.add(mesh);
  // the contact shadow: the letters again, blurred, dark, just above the paper under them
  { const k = 0.5, aw = Math.ceil((bx1 - bx0) * k), ah = Math.ceil((by1 - by0) * k), pad = S.ao * 3;
    const ac = document.createElement('canvas'); ac.width = aw + 2 * pad; ac.height = ah + 2 * pad; const x = ac.getContext('2d');
    x.filter = `blur(${S.ao}px)`; x.translate(pad, pad); x.scale(k, k); x.translate(-bx0, -by0); x.fillStyle = '#000'; t.draw(x);
    const tx = new THREE.CanvasTexture(ac); tx.colorSpace = THREE.SRGBColorSpace;
    const wM = ac.width / k / t.PXM, hM = ac.height / k / t.PXM, cx = (bx0 - pad / k) / t.PXM + wM / 2 - t.FWk / 2, cy = t.D / 2 - ((by0 - pad / k) / t.PXM + hM / 2);
    const ao = new THREE.Mesh(new THREE.PlaneGeometry(wM, hM), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: S.aoA, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -20 }));
    ao.position.set(cx, cy, 0.002); ao.renderOrder = 3; g.add(ao); }
  g.userData = { loops: loops.length, outers: outers.length, holes: holes.length, verts: geo.attributes.position.count };
  return g;
}

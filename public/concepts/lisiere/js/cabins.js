// The Lisière 30 and the Lisière 80, the two cabins of the maquette that wait behind the paper walls, and their paper.
// Built like the 50 (house.js) from closed solids in the house materials, from a short spec, so each has its own shape
// and colour: the 30 is an A-frame in silver larch under a bronze roof, the 80 a long, low gable in natural larch under
// a graphite roof (the 50 stays charred larch under black steel). Rooms and furniture follow the plans on the page.
// Each is laid out where the 50 stands (its "front position") and turned a quarter turn about the corner of the walls:
// the 80 behind the section wall, the 30 behind the elevation wall. The story turns the camera and the sun by the same
// angle to show one, so each is seen the way the 50 is, in the same light. Each is built by its own scan as it comes
// round (a box in the house shader hides it above the scan height), and its paper slides out as the walls rise.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { K, A, B, H, HX, HZ } from './house.js';
import { LAYOUTS, drawPlan } from './plans.js';
import { SMAX, PMAX } from './paper.js';
import * as PROPS from './props.js';
import * as T3 from './title3d-options.js';
let TITLE3D = null, NAMES3D = null;   // the title's and the cabins' names' own drawing and place, for js/title3d-options.js to lift off the sheet

export const CORNER = new THREE.Vector3(A, 0, 0);       // the vertical line where the two paper walls meet
const FFL = 0.4, T = 0.3, PORCH = 1.8, APRON = 1.0, Y0 = 0.22, DY = FFL - 0.02;
const INK = '#171615', RED = '#c8372d', PAPER = '#f4f1e9', GREY = 'rgba(23,22,21,.55)';

// a turn about the corner: front-position coordinates (x, z) to the world, for a quarter turn +90, -90 or 180 degrees
export const toWorld = (x, z, turn) => { const dx = x - A, dz = z, c = Math.cos(turn), s = Math.sin(turn); return [A + dx * c + dz * s, -dx * s + dz * c]; };

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
function finish(g, smooth = false) {
  if (g.index) g = g.toNonIndexed();
  if (g.attributes.uv) g.deleteAttribute('uv');
  const p = g.attributes.position, n = g.attributes.normal; let vol = 0;
  for (let i = 0; i < p.count; i += 3) { _a.fromBufferAttribute(p, i); _b.fromBufferAttribute(p, i + 1); _c.fromBufferAttribute(p, i + 2); vol += _a.dot(_b.cross(_c)); }
  if (vol < 0) for (let i = 0; i < p.count; i += 3) {
    _b.fromBufferAttribute(p, i + 1); _c.fromBufferAttribute(p, i + 2); p.setXYZ(i + 1, _c.x, _c.y, _c.z); p.setXYZ(i + 2, _b.x, _b.y, _b.z);
    if (smooth && n) { _b.fromBufferAttribute(n, i + 1); _c.fromBufferAttribute(n, i + 2); n.setXYZ(i + 1, _c.x, _c.y, _c.z); n.setXYZ(i + 2, _b.x, _b.y, _b.z); }
  }
  if (!smooth || !n) g.computeVertexNormals();                          // props keep their own smooth normals
  return g;
}
const box = (x0, x1, y0, y1, z0, z1) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };
const cyl = (cx, cz, r, y0, y1, seg = 20) => { const g = new THREE.CylinderGeometry(r, r, y1 - y0, seg); g.translate(cx, (y0 + y1) / 2, cz); return g; };
const pathOf = (pts, P = THREE.Path) => { const s = new P(); pts.forEach((q, i) => (i ? s.lineTo(q[0], q[1]) : s.moveTo(q[0], q[1]))); s.closePath(); return s; };
const prismX = (pts, x0, x1) => { const g = prismZ(pts, x0, x1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i); p.setX(i, p.getZ(i)); p.setZ(i, a); } return g; };   // profile in (z, y), along x
const prismZ = (pts, z0, z1, holes = []) => { const s = pathOf(pts, THREE.Shape); holes.forEach((h) => s.holes.push(pathOf(h))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, z0); return g; };
const rect = (u0, u1, y0, y1) => [[u0, y0], [u1, y0], [u1, y1], [u0, y1]];

// ---- the two cabins ------------------------------------------------------------------------------------------------
// local frame: lx across (0 = left wall), lz along (0 = back gable, L = glazed gable). Tints over 10 multiply the
// material's own colour (look.js): the 30's spruce boards turn silver, its roof bronze, the 80's roof graphite.
export const SPECS = {
  m30: { key: 'm30', name: 'Lisière 30', W: 4.6, L: 8.0, ox: 5.2, oz: 1.4, turn: -Math.PI / 2, HE: FFL + 0.55, pitch: 1.75, aframe: true,
    clad: K.SPRUCE, cladTint: [10.56, 0.58, 0.63], roofTint: [12.0, 1.55, 1.2],                     // dark bronze, against the pale deck (Sam, Nov 23)
    ...LAYOUTS.m30.win, side: false,
    trees: [[11.5, 2.4, 8.8, 'pine'], [11.7, 6.8, 7.0, 'birch'], [4.2, 11.0, 7.4, 'birch'], [12.3, 10.6, 8.6, 'pine'], [4.2, 0.7, 8.0, 'pine'], [3.4, 6.2, 6.6, 'birch'], [3.5, 3.4, 8.2, 'pine'], [3.3, 9.2, 7.0, 'birch'], [12.4, 4.6, 7.6, 'birch']] },
  m80: { key: 'm80', name: 'Lisière 80', W: 6.4, L: 15.0, ox: 3.8, oz: 1.8, turn: Math.PI / 2, HE: 2.6, pitch: 0.58, aframe: false,
    clad: K.LINING, cladTint: null, roofTint: [12.6, 2.6, 2.75],
    ...LAYOUTS.m80.win, side: true,
    trees: [[12.3, 3.2, 8.6, 'pine'], [12.4, 8.4, 7.2, 'birch'], [12.2, 13.8, 9.2, 'pine'], [0.8, 4.0, 8.2, 'pine'], [-1.0, 1.6, 7.0, 'birch'], [-1.8, 7.2, 9.0, 'pine'], [-3.2, 10.4, 8.2, 'pine'], [-2.4, 13.6, 7.6, 'birch'], [7.0, 0.7, 6.8, 'birch'], [0.6, 14.2, 7.8, 'pine'], [1.4, 18.9, 6.9, 'birch'], [-1.6, 16.8, 8.8, 'pine']] },
};
// the fourth quarter: a stand of trees at the back and the three cabins printed in front of it
export const FOREST = { turn: Math.PI, trees: [[2.0, 1.0, 9.4, 'pine'], [5.0, 0.9, 7.4, 'birch'], [8.2, 1.3, 9.0, 'pine'], [11.4, 1.0, 7.0, 'birch'], [3.4, 2.2, 6.8, 'birch'], [6.8, 2.0, 8.6, 'pine'], [10.2, 2.3, 9.6, 'pine']] };
const shape = (S) => {
  const ru = (lx) => S.HE + (S.W / 2 - Math.abs(lx - S.W / 2)) * S.pitch;
  return { ru, rt: (lx) => ru(lx) + 0.3, ridge: ru(S.W / 2) + 0.3, ang: Math.atan(S.pitch) };
};

function buildOne(S) {
  const { W, L, HE } = S, { ru: roofUnder, rt: roofTop, ridge: RIDGE, ang } = shape(S);
  const SIDES = { front: { o: [0, L], u: [1, 0], d: [0, -1] }, back: { o: [0, 0], u: [1, 0], d: [0, 1] }, left: { o: [0, 0], u: [0, 1], d: [1, 0] }, right: { o: [W, 0], u: [0, 1], d: [-1, 0] } };
  const wprism = (side, pts, d0, d1, holes = []) => {
    const sd = SIDES[side], g = prismZ(pts, d0, d1, holes), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i), d = p.getZ(i); p.setXYZ(i, sd.o[0] + sd.u[0] * u + sd.d[0] * d, p.getY(i), sd.o[1] + sd.u[1] * u + sd.d[1] * d); }
    return g;
  };
  const wbox = (side, u0, u1, y0, y1, d0, d1) => wprism(side, rect(u0, u1, y0, y1), d0, d1);
  const wbar = (side, p, q, wd, d0, d1) => { const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), nx = -dy / len * wd / 2, ny = dx / len * wd / 2; return wprism(side, [[p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny], [p[0] + nx, p[1] + ny]], d0, d1); };
  const parts = [];
  const add = (g, kind, tint = 0xffffff, smooth = false) => {
    g = finish(g, smooth); g.translate(S.ox, 0, S.oz);
    const c = Array.isArray(tint) ? tint : (() => { const k = new THREE.Color(tint); return [k.r, k.g, k.b]; })();
    const n = g.attributes.position.count, arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) arr.set(c, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); parts.push({ g, kind });
    return g;
  };
  // codex: Exterior larch darkens at the plinth and below sill ends. The sheltered upper boards stay warmer.
  const clad = (geometry, side) => {
    const g = add(geometry, S.clad, S.cladTint || [11, 1, 1]);
    const positions = g.attributes.position, colors = g.attributes.color;
    const base = S.cladTint || [11, 1, 1], exposure = side === 'back' ? 1 : side === 'right' ? 0.72 : 0.32;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i) - S.ox, y = positions.getY(i), z = positions.getZ(i) - S.oz;
      const u = side === 'back' ? x : z, eave = side === 'back' ? roofUnder(x) : HE;
      const shelter = Math.max(0, 1 - Math.max(0, eave - y) / 0.65);
      let drip = 0;
      for (const [a, b, sill] of S[side]) {
        const below = sill - y, edge = Math.min(Math.abs(u - a), Math.abs(u - b));
        if (below >= -0.002 && below < 0.52) drip = Math.max(drip, (1 - Math.max(0, below) / 0.52) * Math.max(0, 1 - edge / 0.08));
      }
      const splash = Math.max(0, 1 - Math.max(0, y - Y0) / 0.28);
      const value = 1 - 0.20 * splash - 0.09 * drip;
      const grey = exposure * (1 - shelter);
      colors.setXYZ(i, 10 + (base[0] - 10) * value * (1 - 0.052 * grey + 0.038 * shelter),
        base[1] * value, base[2] * value * (1 + 0.09 * grey - 0.07 * shelter));
    }
  };
  const rod = (start, end, radius, sides = 8, tint = 0xffffff) => {
    const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end), axis = b.clone().sub(a);
    const g = new THREE.CylinderGeometry(radius, radius, axis.length(), sides);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize()));
    const mid = a.add(b).multiplyScalar(0.5);
    add(g.translate(mid.x, mid.y, mid.z), K.METAL, tint, true);
  };
  const win = (side, u0, u1, y0, y1) => {
    const fw = 0.05, d0 = 0.08, d1 = 0.2;
    add(wbox(side, u0, u1, y0, y0 + fw, d0, d1), K.METAL); add(wbox(side, u0, u1, y1 - fw, y1, d0, d1), K.METAL);
    add(wbox(side, u0, u0 + fw, y0, y1, d0, d1), K.METAL); add(wbox(side, u1 - fw, u1, y0, y1, d0, d1), K.METAL);
    add(wbox(side, u0 + 0.02, u1 - 0.02, y0 + 0.02, y1 - 0.02, (d0 + d1) / 2 - 0.011, (d0 + d1) / 2 + 0.011), K.GLASS);
    // codex: Recessed jambs seat the glazed frame behind a folded sill with a downturned drip.
    for (const u of [u0, u1]) add(wbox(side, u - 0.025, u + 0.025, y0, y1 + 0.028, -0.048, d0), K.METAL);
    add(wbox(side, u0 - 0.04, u1 + 0.04, y1, y1 + 0.032, -0.071, d0), K.METAL);
    add(wbox(side, u0 - 0.045, u1 + 0.045, y0 - 0.022, y0 + 0.003, -0.090, d0), K.METAL);
    add(wbox(side, u0 - 0.045, u1 + 0.045, y0 - 0.047, y0 - 0.020, -0.090, -0.076), K.METAL);
  };

  // platform and shell: spruce walls inside, the cladding as a skin outside
  const ring = (x0, x1, z0, z1, y1, w = 0.24) => { add(box(x0, x1, 0, y1, z0, z0 + w), K.DARK); add(box(x0, x1, 0, y1, z1 - w, z1), K.DARK); add(box(x0, x0 + w, 0, y1, z0 + w, z1 - w), K.DARK); add(box(x1 - w, x1, 0, y1, z0 + w, z1 - w), K.DARK); };
  ring(0.14, W - 0.14, 0.14, L - 0.14, Y0);
  add(box(T - 0.005, W - T + 0.005, Y0, FFL, T - 0.005, L - 0.05), K.FLOOR);
  const backPts = [[0, Y0], [W, Y0], [W, HE], [W / 2, roofUnder(W / 2)], [0, HE]];
  add(wprism('back', backPts, 0, T, S.back.map((w) => rect(...w))), K.WALL);
  for (const side of ['left', 'right']) {
    add(wprism(side, rect(T, L, Y0, HE), 0, T, S[side].map((w) => rect(...w))), K.WALL);
  }
  // codex: Batten ends follow the gable pitch and break independently around each window casing.
  for (const side of ['back', 'left', 'right']) {
    const back = side === 'back', span = back ? W : L, limit = u => back ? roofUnder(u) : HE;
    const base = Y0 + 0.035, lower = 0.436;
    clad(wbox(side, 0, span, base, lower, -0.022, 0), side);
    const top = back ? [[0, lower], [W, lower], [W, HE], [W / 2, RIDGE - 0.30], [0, HE]] : rect(0, L, lower, HE);
    clad(wprism(side, top, -0.022, 0, S[side].map(w => rect(...w))), side);
    add(wbox(side, 0, span, Y0 + 0.002, Y0 + 0.022, -0.049, 0), K.METAL);
    const batten = (a, b) => {
      const cap = Math.max(limit(a), limit(b)), ranges = [];
      let bottom = base;
      for (const [u0, u1, y0, y1] of S[side]) {
        if (b <= u0 - 0.047 || a >= u1 + 0.047) continue;
        if (bottom < y0 - 0.048) ranges.push([bottom, y0 - 0.048]);
        bottom = Math.max(bottom, y1 + 0.036);
      }
      if (bottom < cap) ranges.push([bottom, cap]);
      for (const [lo, hi] of ranges) {
        const roofA = Math.min(hi, limit(a)), roofB = Math.min(hi, limit(b));
        if (Math.min(roofA, roofB) <= lo) continue;
        const points = [], index = [0,1,2,0,2,3, 4,7,6,4,6,5, 3,2,6,3,6,7];
        const face = SIDES[side];
        const point = (u, y, d) => points.push(face.o[0] + face.u[0] * u + face.d[0] * d, y, face.o[1] + face.u[1] * u + face.d[1] * d);
        for (const upper of [false, true]) {
          point(a, upper ? roofA : lo, -0.045); point(b, upper ? roofB : lo, -0.045);
          point(b, upper ? roofB : lo, -0.022); point(a, upper ? roofA : lo, -0.022);
        }
        if (lo === base && lower < Math.min(roofA, roofB)) {
          // codex: Only the exposed face needs a mid-height row to stop the splash at the foot.
          point(a, lower, -0.045); point(b, lower, -0.045);
          index.push(0,8,9,0,9,1, 8,4,5,8,5,9, 3,7,4,3,4,8,3,8,0, 2,1,9,2,9,5,2,5,6);
        } else {
          index.push(0,4,5,0,5,1, 0,3,7,0,7,4, 1,5,6,1,6,2);
        }
        const strip = new THREE.BufferGeometry();
        strip.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
        strip.setIndex(index); clad(strip, side);
      }
    };
    const bays = Math.round(span / (S.aframe ? 0.28 : 0.36));
    batten(0, 0.079); batten(span - 0.079, span);
    for (let i = 1; i < bays; i++) {
      const u = span * i / bays;
      batten(u - 0.020, u + 0.020);
    }
  }
  add(prismZ([[0, HE], [T, HE], [T, roofUnder(T)]], T, L), K.WALL); add(prismZ([[W - T, HE], [W, HE], [W - T, roofUnder(W - T)]], T, L), K.WALL);
  // roof: the chevron, standing seams every 480 mm, the ridge cap
  const o = S.aframe ? 0.3 : 0.45, zb = -0.3, zf = L + PORCH + 0.08;
  add(prismZ([[-o, roofTop(-o)], [W / 2, RIDGE], [W + o, roofTop(W + o)], [W + o, roofUnder(W + o)], [W / 2, roofUnder(W / 2)], [-o, roofUnder(-o)]], zb, zf), K.ROOF, S.roofTint);
  const sl = (W / 2 + o) / Math.cos(ang), nSeam = Math.round((zf - zb) / 0.48);
  for (const sg of [-1, 1]) for (let k = 0; k <= nSeam; k++) {
    const g = new THREE.BoxGeometry(sl - (S.aframe ? 0.12 : 0.05), 0.032, 0.022); g.rotateZ(-sg * ang);   // r4: stop short of the eave (on the steep A-frame they ran past it, a comb of fins)
    const mx = W / 2 + sg * (W / 2 + o) / 2;
    g.translate(mx + sg * Math.sin(ang) * 0.016, roofTop(mx) + Math.cos(ang) * 0.016, zb + 0.06 + k * ((zf - zb - 0.12) / nSeam));
    add(g, K.ROOF, S.roofTint);
  }
  // codex: Folded caps lap the standing seams. Verge flashings return down the cut roof ends.
  const ridgeX = W / 2, halfCap = 0.12;
  const cap = [[ridgeX - halfCap, roofTop(ridgeX - halfCap) + 0.017], [ridgeX, RIDGE + 0.052],
    [ridgeX + halfCap, roofTop(ridgeX + halfCap) + 0.017], [ridgeX + halfCap, roofTop(ridgeX + halfCap) + 0.046],
    [ridgeX, RIDGE + 0.081], [ridgeX - halfCap, roofTop(ridgeX - halfCap) + 0.046]];
  add(prismZ(cap, zb - 0.028, zf + 0.028), K.ROOF, S.roofTint);
  for (const sign of [-1, 1]) {
    const edge = sign < 0 ? -o : W + o;
    const profile = [[edge, roofTop(edge) - 0.09], [ridgeX, RIDGE - 0.09],
      [ridgeX, RIDGE + 0.017], [edge, roofTop(edge) + 0.017]];
    for (const z of [zb - 0.026, zf]) add(prismZ(profile, z, z + 0.026), K.ROOF, S.roofTint);
    const ex = edge + sign * 0.013;
    add(box(ex - 0.014, ex + 0.014, roofTop(edge) - 0.075, roofTop(edge) + 0.010, zb - 0.026, zf + 0.026), K.ROOF, S.roofTint);
    if (!S.aframe) for (const offset of [0.58, 1.14]) {
      const x = edge - sign * offset, h = roofTop(x);
      rod([x, h + 0.115, zb + 0.14], [x, h + 0.115, zf - 0.14], 0.023);
      for (let i = 1; i < nSeam; i += 4) {
        const z = zb + 0.06 + i * (zf - zb - 0.12) / nSeam;
        add(prismZ([[x - 0.065, roofTop(x - 0.065) + 0.02], [x + 0.065, roofTop(x + 0.065) + 0.02], [x, h + 0.12]], z - 0.021, z + 0.021), K.METAL);
      }
    }
  }
  if (!S.aframe) {
    const x = W + o + 0.055, y = roofTop(W + o) - 0.025, trough = [];
    for (const radius of [0.071, 0.059]) for (let i = 0; i <= 10; i++) {
      const a = (radius > 0.065 ? i : 10 - i) * Math.PI / 10;
      trough.push([x + radius * Math.cos(a), y - radius * Math.sin(a)]);
    }
    add(prismZ(trough, zb + 0.018, zf - 0.018), K.METAL);
    for (let z = zb + 0.30; z < zf; z += 1.20) add(box(x - 0.077, x + 0.025, y - 0.083, y - 0.068, z - 0.021, z + 0.021), K.METAL);
    const pipeX = W + 0.11, z = 0.35;
    const path = [[x,y - 0.056,z], [x,y - 0.24,z], [pipeX,y - 0.49,z], [pipeX,0.29,z], [pipeX + 0.13,0.17,z]];
    // codex: Straight pipe lengths meet short offsets. Collar bands hold the pipe off the larch.
    for (let i = 1; i < path.length; i++) rod(path[i - 1], path[i], 0.041, 12);
    for (const h of [0.68, 1.78]) {
      add(box(W + 0.045, pipeX, h - 0.016, h + 0.016, z - 0.018, z + 0.018), K.METAL);
      add(cyl(pipeX, z, 0.048, h - 0.018, h + 0.018, 12), K.METAL, 0xffffff, true);
    }
  }
  // the porch frame in one charred piece, larch lining under the porch roof, spruce lining under the vault
  { const z1 = L + PORCH, z0 = z1 - 0.24, fw = 0.2, dv = fw / Math.cos(ang);
    add(prismZ([[0, FFL - 0.02], [fw, FFL - 0.02], [fw, roofUnder(fw) - dv], [W / 2, roofUnder(W / 2) - dv], [W - fw, roofUnder(W - fw) - dv], [W - fw, FFL - 0.02], [W, FFL - 0.02], [W, HE], [W / 2, roofUnder(W / 2)], [0, HE]], z0, z1), K.CHAR);
    add(prismZ([[0, HE], [W / 2, roofUnder(W / 2)], [W, HE], [W, HE - 0.03], [W / 2, roofUnder(W / 2) - 0.03], [0, HE - 0.03]], L - 0.17, z0), K.LINING); }
  add(prismZ([[T, roofUnder(T)], [W / 2, roofUnder(W / 2)], [W - T, roofUnder(W - T)], [W - T, roofUnder(W - T) - 0.04], [W / 2, roofUnder(W / 2) - 0.04], [T, roofUnder(T) - 0.04]], T, L - 0.17), K.SPRUCE);
  add(box(W / 2 - 0.07, W / 2 + 0.07, roofUnder(W / 2) - 0.36, roofUnder(W / 2) - 0.04, T, L + PORCH - 0.24), K.SPRUCE, [0.86, 0.77, 0.66]);
  // the glazed gable: on the A-frame one pane to the roof line, on the gable a transom; each with a solid oak front
  // door with a black pull (Sam, Nov 23: no more glass doors), closed: nobody walks into these two
  { const GD = 0.16, top = (lx) => roofUnder(lx) - 0.04, TR = FFL + 2.25, M1 = W * 0.375, M2 = W * 0.7;
    const gbar = (p, q, wd = 0.055) => add(wbar('front', p, q, wd, GD - 0.05, GD + 0.05), K.METAL);
    const oakDoor = (u0, u1, y1) => {
      add(wbox('front', u0 + 0.015, u1 - 0.015, FFL + 0.03, y1 - 0.015, GD - 0.03, GD + 0.03), K.OAKY);
      for (let k = 1; k < 5; k++) { const u = u0 + (u1 - u0) * k / 5; add(wbox('front', u - 0.003, u + 0.003, FFL + 0.05, y1 - 0.035, GD - 0.032, GD - 0.029), K.METAL); }
      const px = u1 - 0.13; add(wbox('front', px, px + 0.03, FFL + 0.8, FFL + 1.62, GD - 0.09, GD - 0.065), K.METAL);
      for (const y of [FFL + 0.84, FFL + 1.56]) add(wbox('front', px, px + 0.03, y, y + 0.04, GD - 0.065, GD - 0.03), K.METAL);
      add(wbox('front', u0, u1, FFL, FFL + 0.025, GD - 0.14, GD + 0.12), K.OAK);
      const center = (u0 + u1) / 2, jamb = u1 + 0.025, lampY = FFL + 1.60;
      add(box(center - 0.42, center + 0.42, DY + 0.001, DY + 0.016, L + 0.05, L + 0.56), K.FABRIC, 0x9f886a);
      add(wbox('front', jamb - 0.036, jamb + 0.036, lampY - 0.14, lampY + 0.18, GD - 0.085, GD - 0.042), K.METAL);
      const lampZ = L - GD + 0.154;
      add(box(jamb - 0.028, jamb + 0.028, lampY + 0.106, lampY + 0.14, L - GD + 0.063, lampZ), K.METAL);
      add(cyl(jamb, lampZ, 0.068, lampY - 0.11, lampY - 0.083, 12), K.METAL);
      add(cyl(jamb, lampZ, 0.069, lampY + 0.078, lampY + 0.116, 12), K.METAL);
      add(cyl(jamb, lampZ, 0.049, lampY - 0.085, lampY + 0.081, 16), K.GLOW, [20.83, 0.53, 0.26], true);
      for (const dx of [-0.058, 0.058]) add(box(jamb + dx - 0.005, jamb + dx + 0.005, lampY - 0.086, lampY + 0.085, lampZ - 0.006, lampZ + 0.006), K.METAL);
    };
    if (S.aframe) {
      const D0 = W * 0.33, D1 = W * 0.5;
      add(wprism('front', [[T, FFL + 0.02], [W - T, FFL + 0.02], [W - T, top(W - T)], [W / 2, top(W / 2)], [T, top(T)]], GD - 0.011, GD + 0.011, [[[D0, FFL + 0.03], [D1, FFL + 0.03], [D1, FFL + 2.1], [D0, FFL + 2.1]]]), K.GLASS);
      oakDoor(D0 + 0.028, D1 - 0.028, FFL + 2.1 - 0.028);
      gbar([T, FFL], [W - T, FFL], 0.04); gbar([T, top(T)], [W / 2, top(W / 2)]); gbar([W / 2, top(W / 2)], [W - T, top(W - T)]);
      for (const m of [W * 0.33, W * 0.5, W * 0.67]) gbar([m, FFL], [m, top(m)]);
      gbar([W * 0.33, FFL + 2.1], [W * 0.67, FFL + 2.1]);
    } else {
      add(wprism('front', [[T, TR], [W - T, TR], [W - T, top(W - T)], [W / 2, top(W / 2)], [T, top(T)]], GD - 0.011, GD + 0.011), K.GLASS);
      add(wbox('front', T + 0.02, M1 - 0.02, FFL + 0.04, TR - 0.02, GD - 0.011, GD + 0.011), K.GLASS);
      add(wbox('front', M2 + 0.02, W - T - 0.02, FFL + 0.04, TR - 0.02, GD - 0.011, GD + 0.011), K.GLASS);
      const FD = M1 + 0.98;                                           // the door, then a fixed pane to M2
      oakDoor(M1 + 0.028, FD - 0.028, TR - 0.028);
      add(wbox('front', FD + 0.02, M2 - 0.02, FFL + 0.04, TR - 0.02, GD - 0.011, GD + 0.011), K.GLASS);
      gbar([T, FFL], [W - T, FFL], 0.04); gbar([T, TR], [W - T, TR]); gbar([T + 0.025, FFL], [T + 0.025, top(T)]); gbar([W - T - 0.025, FFL], [W - T - 0.025, top(W - T)]);
      gbar([M1, FFL], [M1, top(M1)]); gbar([M2, FFL], [M2, top(M2)]); gbar([FD, FFL], [FD, TR]); gbar([T, top(T)], [W / 2, top(W / 2)]); gbar([W / 2, top(W / 2)], [W - T, top(W - T)]);
    } }
  for (const w of S.back) win('back', ...w);
  for (const w of S.left) win('left', ...w);
  for (const w of S.right) win('right', ...w);
  // codex: Deck planks land on bearers over individual concrete pads. Rows follow the shader's grain through both quarter turns.
  for (const [x0, x1, z0, z1] of decksOf(S)) {
    const pitch = 0.145, origin = A - S.ox, first = Math.floor((x0 - origin) / pitch);
    for (let i = first; origin + i * pitch < x1; i++) {
      const a = Math.max(x0, origin + i * pitch + 0.003), b = Math.min(x1, origin + (i + 1) * pitch - 0.003);
      if (b > a) add(box(a, b, DY - 0.045, DY, z0, z1), K.DECK);
    }
    for (const x of [x0, x1 - 0.027]) add(box(x, x + 0.027, DY - 0.139, DY - 0.046, z0, z1), K.OAKZ, 0xa78c6c);
    if (z1 > L) add(box(x0, x1, DY - 0.139, DY - 0.046, z1 - 0.027, z1), K.OAK, 0xa78c6c);
    const nx = Math.max(1, Math.ceil((x1 - x0 - 0.46) / 2.8));
    const nz = Math.max(1, Math.ceil((z1 - z0 - 0.46) / 2.2));
    for (let j = 0; j <= nz; j++) {
      const z = z0 + 0.23 + j * (z1 - z0 - 0.46) / nz;
      add(box(x0 + 0.06, x1 - 0.06, DY - 0.15, DY - 0.045, z - 0.046, z + 0.046), K.OAK, 0x95826b);
      for (let k = 0; k <= nx; k++) {
        const x = x0 + 0.23 + k * (x1 - x0 - 0.46) / nx;
        add(box(x - 0.125, x + 0.125, 0.002, 0.11, z - 0.125, z + 0.125), K.STONE, 0x897e71);
        add(box(x - 0.060, x + 0.060, 0.11, DY - 0.149, z - 0.060, z + 0.060), K.DARK);
      }
    }
  }
  { const z = L + PORCH + APRON, x = W * LAYOUTS[S.key].steps;
    for (const [offset, depth, h, tint] of [[0, 0.30, 0.25, 0x8f8a83], [0.30, 0.32, 0.12, 0x99948c]]) {
      add(box(x - 0.77, x + 0.77, 0.002, h - 0.043, z + offset, z + offset + depth - 0.035), K.STONE, tint);
      add(box(x - 0.80, x + 0.80, h - 0.043, h, z + offset, z + offset + depth), K.STONE, tint);
    }
  }
  // the deck set for the evening: two safari chairs with sheepskins either side of the way to the steps, a larch stump
  // with a lantern and mugs, a stack of split logs (props.js, the same pieces as on the 50)
  { const put = (parts, cx, cz, ry) => { for (const q of parts) { const g = q.g; if (ry) { g.translate(-cx, 0, -cz); g.rotateY(ry); g.translate(cx, 0, cz); } add(g, q.glow ? K.GLOW : q.kind, q.glow ? [1.0 + 20, 0.69, 0.38] : q.tint, !!q.smooth || !!q.glow); } };
    const D = LAYOUTS[S.key].deckset;
    if (D) {
      for (const [x, z, ry, b] of D.chairs) put(PROPS.lounge(K, x, DY, z, { blanket: b }), x, z, ry);
      put(PROPS.stump(K, D.stump[0], DY, D.stump[1], { lantern: true, mugs: true }), D.stump[0], D.stump[1], 0.5);
      put(PROPS.logStack(K, D.logs[0], D.logs[1], DY, D.logs[2], 3, Math.round(S.W * 7)), 0, 0, 0);
    } }
  // inside, from the plan (plans.js): partitions under the roof, door heads, the loft and its ladder, every fixture
  const Lk = LAYOUTS[S.key], Y = FFL, PH = Lk.loft ? FFL + 2.15 : FFL + 2.3, under = (x) => Math.min(PH, roofUnder(x) - 0.05);
  for (const [x0, z0, x1, z1] of Lk.parts) {
    if (z0 === z1) {
      const a = Math.min(x0, x1), b = Math.max(x0, x1), pts = [[a, FFL], [b, FFL], [b, under(b)]];
      if (a < W / 2 && b > W / 2) pts.push([W / 2, under(W / 2)]);
      pts.push([a, under(a)]); add(prismZ(pts, z0 - 0.05, z0 + 0.05), K.SPRUCE);
    } else add(box(x0 - 0.05, x0 + 0.05, FFL, under(x0), Math.min(z0, z1), Math.max(z0, z1)), K.SPRUCE);
  }
  for (const d of Lk.doors) { const h = Math.min(under(d.a), under(d.b)), top = FFL + 2.05; if (h > top + 0.03) d.w === 'z' ? add(box(d.a, d.b, top, h, d.at - 0.05, d.at + 0.05), K.SPRUCE) : add(box(d.at - 0.05, d.at + 0.05, top, h, d.a, d.b), K.SPRUCE); }
  if (Lk.loft) {
    const [lx0, lz0, lx1, lz1] = Lk.loft, ly = FFL + 2.15, lad = Lk.fx.find((f) => f[0] === 'ladder');
    add(box(T, W - T, ly, ly + 0.17, lz0, lz1), K.OAK);
    // the rail only where the roof leaves room for it (the 80's low pitch brings the roof down to the loft floor at the walls)
    const room = (x) => roofUnder(x) - 0.06 >= ly + 1.04; let xa = T + 0.1, xb = W - T - 0.1; while (!room(xa) && xa < W / 2) xa += 0.05; while (!room(xb) && xb > W / 2) xb -= 0.05;
    const runs = lad ? [[xa, lad[1] - 0.02], [lad[3] + 0.02, xb]] : [[xa, xb]];
    for (const [a, b] of runs) { add(box(a, b, ly + 1.0, ly + 1.04, lz1 - 0.06, lz1), K.OAK); for (let x = a + 0.05; x < b; x += 0.12) add(box(x - 0.008, x + 0.008, ly + 0.17, ly + 1.0, lz1 - 0.035, lz1 - 0.02), K.METAL); }
  }
  const sideOf = (s2, x0, z0, x1, z1, d) => (s2 === 'x0' ? [x0, z0, x0 + d, z1] : s2 === 'x1' ? [x1 - d, z0, x1, z1] : s2 === 'z0' ? [x0, z0, x1, z0 + d] : [x0, z1 - d, x1, z1]);
  const opp = { x0: 'x1', x1: 'x0', z0: 'z1', z1: 'z0' };
  // codex: At maquette scale three rounded courses describe a hem, a full shoulder and a seat crown.
  const fixturePad = (x0, z0, x1, z1, y0, y1, bevel, crown = 0) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const hx = (x1 - x0) / 2, hz = (z1 - z0) / 2, height = y1 - y0;
    const corner = Math.min(bevel * 1.8, hx * 0.46, hz * 0.46);
    const rim = [[-hx+corner,-hz], [hx-corner,-hz], [hx,-hz+corner], [hx,hz-corner],
      [hx-corner,hz], [-hx+corner,hz], [-hx,hz-corner], [-hx,-hz+corner]];
    const vertices = [], indices = [];
    for (const [inset, lift] of [[bevel, 0.035], [0, 0.46], [bevel * 0.72, 0.92]]) {
      for (const [x, z] of rim) {
        vertices.push(cx + x * (1 - Math.min(inset / hx, 0.26)), y0 + height * lift,
          cz + z * (1 - Math.min(inset / hz, 0.26)));
      }
    }
    vertices.push(cx, y0, cz, cx, y1 + crown, cz);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      indices.push(24, i, j, 25, j + 16, i + 16);
      for (const row of [0, 8]) indices.push(row+i, row+8+i, row+j, row+j, row+8+i, row+8+j);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  };
  const legs = (x0, z0, x1, z1, y1, t = 0.05, k = K.OAKY) => {
    for (const x of [x0 + t / 2, x1 - t / 2]) for (const z of [z0 + t / 2, z1 - t / 2]) {
      const g = box(-t / 2, t / 2, Y, y1, -t / 2, t / 2), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const cap = p.getY(i) > (Y + y1) / 2;
        p.setXYZ(i, x + p.getX(i) * (cap ? 1 : 0.66) + (cap ? Math.sign((x0+x1)/2-x) * 0.018 : 0),
          p.getY(i), z + p.getZ(i) * (cap ? 1 : 0.66) + (cap ? Math.sign((z0+z1)/2-z) * 0.018 : 0));
      }
      add(g, k);
    }
  };
  const upholstered = (x0, z0, x1, z1, back, col, arm = 0.16) => {
    const acrossZ = back[0] === 'x', b = sideOf(back, x0, z0, x1, z1, 0.17);
    add(box(x0+0.033, x1-0.033, Y+0.08, Y+0.215, z0+0.033, z1-0.033), acrossZ ? K.OAKZ : K.OAK);
    add(fixturePad(b[0], b[1], b[2], b[3], Y+0.206, Y+0.8, 0.044), K.FABRIC, col, true);
    const a = acrossZ ? z0 : x0, end = acrossZ ? z1 : x1;
    const seat = (lo, hi, y0, y1, inset) => {
      const g = acrossZ ? fixturePad(x0 + (back==='x0'?inset:0),lo,x1 - (back==='x1'?inset:0),hi,y0,y1,0.041)
        : fixturePad(lo,z0 + (back==='z0'?inset:0),hi,z1 - (back==='z1'?inset:0),y0,y1,0.041);
      add(g, K.FABRIC, col, true);
    };
    seat(a, a+arm, Y+0.19, Y+0.62, 0.14);
    seat(end-arm, end, Y+0.19, Y+0.62, 0.14);
    const count = end - a > 1.45 ? 2 : 1, span = (end - a - 2*arm) / count;
    for (let i=0; i<count; i++) seat(a+arm+i*span+0.004, a+arm+(i+1)*span-0.004, Y+0.21, Y+0.435, 0.15);
    legs(x0+0.03,z0+0.03,x1-0.03,z1-0.03,Y+0.08,0.044);
  };
  for (const f of Lk.fx) {
    const t = f[0];
    if (t === 'bed') {
      const [, x0, z0, x1, z1, head] = f, alongZ = head[0] === 'z';
      add(box(x0+0.10,x1-0.10,Y,Y+0.116,z0+0.10,z1-0.10), K.OAKZ, 0xb49d85);
      add(box(x0,x1,Y+0.116,Y+0.3,z0,z1), K.OAKZ);
      add(fixturePad(x0+0.025,z0+0.025,x1-0.025,z1-0.025,Y+0.3,Y+0.52,0.038), K.FABRIC, 0xf0ebe1, true);
      const [h0,h1,h2,h3] = sideOf(head,x0,z0,x1,z1,0.06);
      add(box(h0,h2,Y+0.095,Y+0.95,h1,h3), alongZ ? K.OAK : K.OAKZ);
      const width = alongZ ? x1-x0 : z1-z0, n = width > 1.2 ? 2 : 1, pw = (width-0.16-(n-1)*0.06)/n;
      const [p0,p1,p2,p3] = sideOf(head,x0,z0,x1,z1,0.5);
      for (let i=0; i<n; i++) {
        const u = (alongZ ? x0 : z0) + 0.08 + i*(pw+0.06);
        const pillow = alongZ ? fixturePad(u,p1+0.08,u+pw,p3-0.04,Y+0.508,Y+0.64,0.064)
          : fixturePad(p0+0.08,u,p2-0.04,u+pw,Y+0.508,Y+0.64,0.064);
        add(pillow,K.FABRIC,0xf6f2ea,true);
      }
      const [q0,q1,q2,q3] = sideOf(opp[head],x0,z0,x1,z1,0.55);
      add(fixturePad(q0+0.01,q1+0.01,q2-0.01,q3-0.01,Y+0.484,Y+0.55,0.018), K.FABRIC,0x9a6a4a,true);
    } else if (t === 'side') { const [, x0, z0, x1, z1] = f; add(box(x0, x1, Y, Y + 0.5, z0, z1), K.OAK); }
    else if (t === 'ward') { const [, x0, z0, x1, z1, h] = f; add(box(x0, x1, Y, Y + h, z0, z1), K.LACQ, 0xd8d1c4); }
    else if (t === 'tall') { const [, x0, z0, x1, z1] = f; add(box(x0, x1, Y, Y + 2.0, z0, z1), K.LACQ, 0xe2ddd3); }
    else if (t === 'washer') { const [, x0, z0, x1, z1] = f; add(box(x0, x1, Y, Y + 0.85, z0, z1), K.LACQ, 0xf2efe8); }
    else if (t === 'run' || t === 'island') {
      const [, x0, z0, x1, z1, o2 = {}] = f, alongZ = z1 - z0 > x1 - x0;
      add(box(x0 + 0.05, x1 - 0.05, Y, Y + 0.1, z0 + 0.05, z1 - 0.05), K.DARK); add(box(x0, x1, Y + 0.1, Y + 0.86, z0, z1), K.OAK, 0x4a3324);
      add(box(x0 - 0.02, x1 + 0.02, Y + 0.86, Y + 0.9, z0 - 0.02, z1 + 0.02), K.STONE, 0xd9d4ca);
      const span = (a, b) => (alongZ ? [x0 + 0.1, a + 0.05, x1 - 0.1, b - 0.05] : [a + 0.05, z0 + 0.1, b - 0.05, z1 - 0.1]);
      if (o2.sink) { const [a, b, e, g] = span(...o2.sink); add(box(a, e, Y + 0.885, Y + 0.905, b, g), K.METAL); }
      if (o2.hob) { const [a, b, e, g] = span(...o2.hob); add(box(a, e, Y + 0.9, Y + 0.907, b, g), K.METAL); }
    } else if (t === 'table' || t === 'ctable') {
      const [, x0,z0,x1,z1] = f, top = t === 'table' ? 0.75 : 0.4;
      add(fixturePad(x0,z0,x1,z1,Y+top-0.04,Y+top,0.012), z1-z0>x1-x0 ? K.OAKZ : K.OAK, 0xffffff, true);
      legs(x0+0.04,z0+0.04,x1-0.04,z1-0.04,Y+top-0.04,t==='table' ? 0.055 : 0.04);
    } else if (t === 'chair') {
      const [,x,z,face] = f, yaw = {'z+':0,'x+':Math.PI/2,'z-':Math.PI,'x-':-Math.PI/2}[face];
      const placed = (g,kind,smooth) => { g.rotateY(yaw); g.translate(x,0,z); add(g,kind,0xffffff,smooth); };
      placed(fixturePad(-0.2,-0.2,0.2,0.2,Y+0.429,Y+0.465,0.023,-0.013),K.OAK,true);
      legs(x-0.18,z-0.18,x+0.18,z+0.18,Y+0.432,0.03);
      for (const side of [-0.15,0.15]) placed(box(side-0.012,side+0.012,Y+0.445,Y+0.815,-0.169,-0.145),K.OAKY,false);
      const rail = new THREE.BoxGeometry(0.358,0.086,0.021,4,1,1), p = rail.attributes.position;
      for (let i=0; i<p.count; i++) {
        const u = p.getX(i)/0.179;
        p.setXYZ(i,p.getX(i),Y+0.805+p.getY(i)-0.012*u*u,-0.183+p.getZ(i)+0.039*u*u);
      }
      rail.computeVertexNormals();
      placed(rail,face[0]==='z' ? K.OAK : K.OAKZ,true);
    } else if (t === 'stool') { const [, x, z] = f; add(cyl(x, z, 0.17, Y + 0.62, Y + 0.66, 18), K.OAK); add(cyl(x, z, 0.025, Y, Y + 0.62, 8), K.METAL); add(cyl(x, z, 0.16, Y, Y + 0.015, 18), K.METAL); }
    else if (t === 'sofa') { const [, x0, z0, x1, z1, back] = f; upholstered(x0, z0, x1, z1, back, 0xbdb3a2); }
    else if (t === 'arm') { const [, x0, z0, x1, z1, back] = f; upholstered(x0, z0, x1, z1, back, 0x7a4528, 0.1); }
    else if (t === 'rug') { const [, x0, z0, x1, z1] = f; add(box(x0, x1, Y, Y + 0.012, z0, z1), K.FABRIC, 0xd8cfbf); }
    else if (t === 'bench') { const [, x0, z0, x1, z1] = f; add(box(x0, x1, Y + 0.42, Y + 0.46, z0, z1), K.OAK); legs(x0 + 0.03, z0 + 0.03, x1 - 0.03, z1 - 0.03, Y + 0.42, 0.04); }
    else if (t === 'shower') {
      const [, x0, z0, x1, z1, gl] = f; add(box(x0, x1, Y, Y + 0.03, z0, z1), K.STONE, 0x8d8a84);
      const [g0, g1, g2, g3] = sideOf(gl, x0, z0, x1, z1, 0.02); gl[0] === 'x' ? add(box(g0, g2, Y + 0.03, Y + 2.0, z0, z0 + (z1 - z0) * 0.6), K.GLASS) : add(box(x0 + (x1 - x0) * 0.4, x1, Y + 0.03, Y + 2.0, g1, g3), K.GLASS);
      add(cyl((x0 + x1) / 2, (z0 + z1) / 2, 0.11, Y + 2.06, Y + 2.08, 18), K.METAL); add(cyl((x0 + x1) / 2, (z0 + z1) / 2, 0.012, Y + 2.08, Math.min(Y + 2.4, under((x0 + x1) / 2)), 8), K.METAL);
    } else if (t === 'wc') {
      const [, x, z, face] = f, [dx, dz] = { 'x+': [1, 0], 'x-': [-1, 0], 'z+': [0, 1], 'z-': [0, -1] }[face];
      const bx = x - dx * 0.26, bz = z - dz * 0.26;
      dx ? add(box(bx - 0.08, bx + 0.08, Y, Y + 0.8, z - 0.19, z + 0.19), K.LACQ, 0xf2efe8) : add(box(x - 0.19, x + 0.19, Y, Y + 0.8, bz - 0.08, bz + 0.08), K.LACQ, 0xf2efe8);
      dx ? add(box(Math.min(x - dx * 0.18, x + dx * 0.3), Math.max(x - dx * 0.18, x + dx * 0.3), Y, Y + 0.42, z - 0.18, z + 0.18), K.LACQ, 0xf2efe8) : add(box(x - 0.18, x + 0.18, Y, Y + 0.42, Math.min(z - dz * 0.18, z + dz * 0.3), Math.max(z - dz * 0.18, z + dz * 0.3)), K.LACQ, 0xf2efe8);
    } else if (t === 'basin') {
      const [, x0, z0, x1, z1] = f; add(box(x0, x1, Y + 0.2, Y + 0.8, z0, z1), K.OAK, 0x6b4a32); add(box(x0, x1, Y + 0.8, Y + 0.83, z0, z1), K.STONE, 0xd9d4ca);
      add(cyl((x0 + x1) / 2, (z0 + z1) / 2, Math.min(x1 - x0, z1 - z0) * 0.34, Y + 0.83, Y + 0.95, 22), K.STONE, 0xe3ded4);
    } else if (t === 'stove') {
      const [, x, z] = f; add(box(x - 0.5, x + 0.5, Y, Y + 0.04, z - 0.5, z + 0.5), K.STONE, 0x6e6c68);
      add(cyl(x, z, 0.25, Y + 0.04, Y + 0.96, 28), K.METAL);
      // the flue: black steel, a storm collar where it leaves the roof, a conical rain cap on three stays (Sam: "more premium")
      const rt = roofTop(x), top = rt + 0.95; add(cyl(x, z, 0.09, Y + 0.96, top, 24), K.METAL, 0xffffff, true);
      // codex: A pitched apron follows the roof up to the upright storm collar.
      { const apron = new THREE.CylinderGeometry(0.119, 0.247, 0.070, 16);
        const pos = apron.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const dx = pos.getX(i), band = (pos.getY(i) + 0.035) / 0.07;
          pos.setY(i, (roofTop(x + dx) - rt + 0.009) * (1 - band) + (0.10 + S.pitch * 0.12) * band);
        }
        apron.computeVertexNormals(); apron.translate(x, rt, z); add(apron, K.METAL, 0xffffff, true); }
      add(cyl(x, z, 0.127, rt + 0.094 + S.pitch * 0.12, rt + 0.127 + S.pitch * 0.12, 16), K.METAL, 0xffffff, true);
      for (const a of [0, 2.09, 4.19]) add(cyl(x + Math.cos(a) * 0.07, z + Math.sin(a) * 0.07, 0.006, top, top + 0.1, 6), K.METAL);
      { const g = new THREE.CylinderGeometry(0.02, 0.2, 0.1, 24); g.translate(x, top + 0.14, z); add(g, K.METAL, 0xffffff, true); }
    } else if (t === 'ladder') {
      const [, x0, zt, x1, zb] = f, y1 = Math.min(FFL + 2.32 + 0.9, roofUnder((x0 + x1) / 2) - 0.1), zAt = (y) => zb + (zt - zb) * (y - Y) / (y1 - Y);
      for (const x of [x0, x1 - 0.03]) add(prismX([[zb, Y], [zb - 0.07, Y], [zt - 0.07, y1], [zt, y1]], x, x + 0.03), K.OAK);
      for (let y = Y + 0.27; y < FFL + 2.1; y += 0.26) { const z = zAt(y); add(box(x0 + 0.03, x1 - 0.03, y - 0.03, y, z - 0.11, z + 0.01), K.OAK); }
    }
  }

  const byKind = new Map();
  for (const p of parts) { if (!byKind.has(p.kind)) byKind.set(p.kind, []); byKind.get(p.kind).push(p.g); }
  const geoms = new Map(); for (const [k, l] of byKind) geoms.set(k, mergeGeometries(l, false));
  return geoms;
}
const decksOf = (S) => LAYOUTS[S.key].decks;

// ---- hiding parts of the house materials: the 50's sauna and shower (the configurator) and the 30 and 80 (their scan)
// Each box hides everything inside it above a height. 9e3 hides nothing, -1 hides all of it.
export const HIDE = {
  HB: [new THREE.Vector4(HX - 3.66, HZ - 0.1, HX - 1.46, HZ + 2.85), new THREE.Vector4(HX - 1.47, HZ + 0.2, HX - 0.5, HZ + 1.62), new THREE.Vector4(), new THREE.Vector4()],
  HY: [9e3, 9e3, 9e3, 9e3],
};
// Build with us: the picked cabin builds itself in construction order (the Sequence Sheet's idea, Architects/12): each
// material has its own height inside BUILD.box, so piles, floor, walls, roof, glass and fit-out rise one after another.
export const BUILD = { box: new THREE.Vector4(1e4, 1e4, 1e4, 1e4), ky: new Map() };
export const PHASES = [[K.DARK], [K.FLOOR, K.DECK], [K.WALL, K.CHAR, K.SPRUCE, K.LINING], [K.ROOF], [K.GLASS, K.METAL], [K.OAK, K.OAKZ, K.OAKY, K.FABRIC, K.LACQ, K.STONE, K.GLOW, K.LOG]];
// r16 package 03 (judges: "the build jumps from piles to finished cladding with no frame stage"; 3d-construction-sequence:
// the wire leads, the solid settles). While the walls rise, the first 55 cm under the rising line are only the timber
// frame (studs every 60 cm and the top plate), the next 55 cm are plain sheathing board, and the cladding comes after.
const WALLS = new Set([K.WALL, K.CHAR, K.SPRUCE, K.LINING]);
const FRAME_CUT = `
  if (vWp.x > uKb.x && vWp.x < uKb.z && vWp.z > uKb.y && vWp.z < uKb.w && uKy < 8e3 && vWp.y <= uKy) {
    float bd = uKy - vWp.y, stud = abs(fract((vWp.x + vWp.z) / 0.6) - 0.5);
    if (bd < 0.55 && bd > 0.05 && stud < 0.42) discard;
  }`;
const FRAME_TINT = `
  if (vWp.x > uKb.x && vWp.x < uKb.z && vWp.z > uKb.y && vWp.z < uKb.w && uKy < 8e3 && vWp.y <= uKy) {
    float bd = uKy - vWp.y, flake = fract(sin(dot(floor(vWp.xy * 38.0 + vWp.zz * 17.0), vec2(12.9898, 78.233))) * 43758.5453);
    vec3 lit = vec3(dot(gl_FragColor.rgb, vec3(0.3, 0.55, 0.15)));
    if (bd < 0.55) gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.74, 0.55) * (0.55 + 0.9 * lit), 0.9);                    // the frame: pale spruce studs
    else if (bd < 1.1) gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.74, 0.61, 0.42) * (0.82 + 0.3 * flake) * (0.5 + 0.9 * lit), 0.88);   // sheathing board
  }`;
export function installHide(mats, depthMat) {
  const uni = { uHb: { value: HIDE.HB }, uHy: { value: HIDE.HY }, uKb: { value: BUILD.box } };
  const decl = 'uniform vec4 uHb[4]; uniform float uHy[4]; uniform vec4 uKb; uniform float uKy;';
  const build = 'if (vWp.x > uKb.x && vWp.x < uKb.z && vWp.z > uKb.y && vWp.z < uKb.w && (vWp.y > uKy || (uKy < 8e3 && !gl_FrontFacing))) discard;';
  // while the 30 or the 80 is being scanned its back faces go too: the cut walls read as clean shells over the plan,
  // not as black boxes (the inside of a cut solid)
  const code = 'for (int i = 0; i < 4; i++) { if (vWp.x > uHb[i].x && vWp.x < uHb[i].z && vWp.z > uHb[i].y && vWp.z < uHb[i].w && (vWp.y > uHy[i] || (i > 1 && uHy[i] < 8e3 && !gl_FrontFacing))) discard; }';
  const kindOf = new Map([...mats.entries()].map(([k, m]) => [m, k]));
  for (const m of [...mats.values(), depthMat]) {
    const prev = m.onBeforeCompile, key = m.customProgramCacheKey, ky = { value: 9e3 };
    BUILD.ky.set(kindOf.has(m) ? kindOf.get(m) : 'depth', ky);
    m.onBeforeCompile = (sh, r) => {
      prev.call(m, sh, r); Object.assign(sh.uniforms, uni, { uKy: ky });
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + decl).replace('#include <clipping_planes_fragment>', code + build + (WALLS.has(kindOf.get(m)) ? FRAME_CUT : '') + '\n#include <clipping_planes_fragment>');
      if (WALLS.has(kindOf.get(m))) sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', FRAME_TINT + '\n#include <dithering_fragment>');
    };
    m.customProgramCacheKey = () => key.call(m) + '|hide4|build';
    m.needsUpdate = true;
  }
}

// the cabins as meshes, each in a pivot turned about the corner; their world boxes go into HIDE slots 2 (80) and 3 (30)
export function buildCabins(mats, depthMat) {
  const group = new THREE.Group(); group.name = 'other cabins';
  const list = [];
  let tris = 0;
  for (const S of [SPECS.m80, SPECS.m30]) {
    const pivot = new THREE.Group(); pivot.position.copy(CORNER); pivot.rotation.y = S.turn;
    const inner = new THREE.Group(); inner.position.set(-CORNER.x, 0, -CORNER.z); pivot.add(inner);
    for (const [kind, g] of buildOne(S)) {
      const m = new THREE.Mesh(g, mats.get(kind)); m.castShadow = kind !== K.GLASS; m.receiveShadow = true; m.customDepthMaterial = depthMat;
      if (kind === K.GLASS) m.renderOrder = 5;
      inner.add(m); tris += g.attributes.position.count / 3;
    }
    group.add(pivot);
    // the world box around the cabin, its decks and steps
    const xs = [], zs = [];
    for (const [lx, lz] of [[-1.8, -0.4], [S.W + 0.8, -0.4], [-1.8, S.L + PORCH + APRON + 0.7], [S.W + 0.8, S.L + PORCH + APRON + 0.7]]) { const [x, z] = toWorld(S.ox + lx, S.oz + lz, S.turn); xs.push(x); zs.push(z); }
    const slot = S.key === 'm80' ? 2 : 3;
    HIDE.HB[slot].set(Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs));
    list.push({ S, slot, top: shape(S).ridge + 1.3, box: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)] });
  }
  group.userData = { tris, list };
  return group;
}

// ---- the paper: drawings on the floors under the hidden cabins and on the backs of the walls ---------------------------
// A floor covers one quarter (A + 4 by B + 3 metres from the corner) and is drawn in front-position coordinates, then
// turned with its cabin. It slides out from under the wall as that wall rises (a clipping plane in world space).
const FW = A + 4, FD = B + 3, PXM = 92;                                 // floor size in metres, pixels per metre
// The 30's and the forest's paper is one sheet the size of the strip that folds up (the elevation and the section):
// stuck to the back of the walls as they rise, it falls flat behind them, flush with the plan sheet (Sam, Nov 23:
// "another paper stuck to the back of it, then it falls on the floor, straight with the edge of number 3").
const DS = SMAX - 0.08;                                                // the strip's depth behind the fold line
const depthOf = (kind) => (kind === 'm30' ? A : kind === 'forest' ? DS : FD);
const widthOf = (kind) => (kind === 'm30' ? DS : kind === 'forest' ? PMAX - A : FW);
function canvas(w, h, clear = false) { const cv = document.createElement('canvas'); cv.width = Math.round(w); cv.height = Math.round(h); const c = cv.getContext('2d'); if (!clear) { c.fillStyle = PAPER; c.fillRect(0, 0, cv.width, cv.height); } return { cv, c }; }
let _hatch = null;                             // cut walls: thin 45 degree lines, the way the 50's plan is cut
const hatch = (c) => { if (!_hatch) { const h = document.createElement('canvas'); h.width = h.height = 10; const x = h.getContext('2d'); x.strokeStyle = 'rgba(23,22,21,.7)'; x.lineWidth = 1.3; x.beginPath(); x.moveTo(-2, 12); x.lineTo(12, -2); x.moveTo(-2, 2); x.lineTo(2, -2); x.moveTo(8, 12); x.lineTo(12, 8); x.stroke(); _hatch = h; } return c.createPattern(_hatch, 'repeat'); };
const caps = (c, px, w = 500) => { c.font = `${w} ${px}px "Barlow Condensed", "Arial Narrow", sans-serif`; };
const tex = (cv) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function treeSym(c, x, y, r, kind) {           // the plan symbols: a ring of needles for a pine, a scalloped crown for a birch
  c.save(); c.strokeStyle = GREY; c.lineWidth = 1.4; c.beginPath();
  if (kind === 'pine') { for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; c.moveTo(x + Math.cos(a) * r * 0.25, y + Math.sin(a) * r * 0.25); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } }
  else { for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI * 2, rr = r * (0.86 + 0.14 * Math.cos(i * 2.3)); i ? c.arc(x + Math.cos(a) * rr * 0.8, y + Math.sin(a) * rr * 0.8, r * 0.28, a - 1.2, a + 1.2) : c.moveTo(x + rr, y); } }
  c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(x, y, 2.6, 0, Math.PI * 2); c.fill(); c.restore();
}
function titleBlock(c, x, y, title, sub) {
  c.save(); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x, y, 420, 150);
  caps(c, 54, 600); c.fillStyle = INK; c.fillText(title.toUpperCase(), x + 22, y + 66);
  c.strokeStyle = RED; c.beginPath(); c.moveTo(x, y + 88); c.lineTo(x + 420, y + 88); c.stroke();
  caps(c, 22, 500); c.fillStyle = 'rgba(23,22,21,.72)'; c.fillText(sub.toUpperCase(), x + 22, y + 124); c.restore();
}
function planOf(c, S, P) {                     // the cabin's plan at its front position; P maps front metres to pixels
  const px = (lx, lz) => P(S.ox + lx, S.oz + lz), m = PXM;
  drawPlan(c, S.key, px, m, { paper: '#fbf9f4' });                   // the same drawing as the cards (plans.js)
  c.save();
  // dimension strings along the front and one side
  c.strokeStyle = INK; c.lineWidth = 1.2; c.textAlign = 'center'; caps(c, 24, 500);
  { const zf = S.oz + S.L + PORCH + APRON + 1.3 < depthOf(S.key) - 0.6 ? S.L + PORCH + APRON + 1.3 : -0.9, [a, y] = px(0, zf), [e] = px(S.W, 0);
    c.beginPath(); c.moveTo(a, y); c.lineTo(e, y); for (const x of [a, e]) { c.moveTo(x - 8, y + 8); c.lineTo(x + 8, y - 8); } c.stroke(); c.fillText(String(Math.round(S.W * 1000)).replace(/(\d)(\d{3})$/, '$1 $2'), (a + e) / 2, y - 12); }
  { const [x, b] = px(S.W + 0.8, 0), [, f] = px(0, S.L);
    c.beginPath(); c.moveTo(x, b); c.lineTo(x, f); for (const y of [b, f]) { c.moveTo(x - 8, y + 8); c.lineTo(x + 8, y - 8); } c.stroke();
    c.save(); c.translate(x - 12, (b + f) / 2); c.rotate(-Math.PI / 2); c.fillText(String(Math.round(S.L * 1000)).replace(/(\d)(\d{3})$/, '$1 $2'), 0, 0); c.restore(); }
  c.textAlign = 'left'; c.restore();
}
function northArrow(c, x, y) { c.save(); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 34, 0, Math.PI * 2); c.stroke(); c.fillStyle = INK; c.beginPath(); c.moveTo(x, y - 44); c.lineTo(x + 12, y + 10); c.lineTo(x, y); c.lineTo(x - 12, y + 10); c.closePath(); c.fill(); caps(c, 24, 600); c.fillText('N', x + 40, y - 30); c.restore(); }
function floorSheet(kind) {
  const FWk = widthOf(kind), { cv, c } = canvas(FWk * PXM, depthOf(kind) * PXM);
  let ink = null;
  const P = (x, z) => [(x - A + FWk) * PXM, (z + 0.02) * PXM];       // front-position metres to pixels (the sheet's far edge at x = A - width)
  c.strokeStyle = 'rgba(23,22,21,.5)'; c.lineWidth = 2; c.strokeRect(28, 28, cv.width - 56, cv.height - 56);
  if (kind === 'forest') {
    for (const [x, z, h, k] of FOREST.trees) { const [a, b] = P(x, z); treeSym(c, a, b, 0.9 * PXM, k); }
    // Sam, Nov 24: "on the left side, on two lines, One way / of building, in big, and on its right side the three
    // models, so you use all the spacing of the paper". Clear of the trees' band along the far edge.
    const [L0, T0] = P(-3.2, 3.6), [L1] = P(4.9, 0), [R0] = P(5.9, 0), [R1] = P(12.7, 0), [, B0] = P(0, depthOf('forest') - 0.5);
    const serif = (w, px) => { c.font = `${w} ${px}px "Barlow", "Helvetica Neue", sans-serif`; };
    serif(300, 240); const wide = Math.max(c.measureText('Une façon').width, c.measureText('de bâtir.').width);
    const fs = Math.min(240, Math.floor(240 * (L1 - L0) / wide));
    const blockH = 44 + fs * 2.05 + 120, top = T0 + Math.max(0, (B0 - T0 - blockH) / 2);
    caps(c, 34, 600); c.fillStyle = RED; c.fillText('LISIÈRE · TROIS CABANES', L0, top + 34);
    const title = (cx) => { serif.call(null, 300, fs); cx.font = c.font; cx.fillText('Une façon', L0 - fs * 0.04, top + 44 + fs * 0.98); cx.fillText('de bâtir.', L0 - fs * 0.04, top + 44 + fs * 1.98); };
    serif(300, fs); c.fillStyle = INK;
    // ?tdepth= (Sam, Dec 3: the title with some height): not painted, lifted off the sheet in 3D instead
    if (T3.KEY) TITLE3D = { draw: title, box: [L0 - fs * 0.14, top + 44 - fs * 0.06, L0 + wide * fs / 240 + fs * 0.12, top + 44 + fs * 2.3], PXM, FWk, D: depthOf('forest') };
    else title(c);
    serif(400, 32); c.fillStyle = 'rgba(23,22,21,.72)';
    ['Trois tailles dans le même mélèze brûlé, l’acier noir', 'et l’épicéa, bâties par une seule équipe.'].forEach((t, i) => c.fillText(t, L0, top + 44 + fs * 2.05 + 52 + i * 44));
    c.strokeStyle = 'rgba(23,22,21,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo((L1 + R0) / 2, T0); c.lineTo((L1 + R0) / 2, B0); c.stroke();
    // the three cabins down the right, one row each, the plans on their side at one scale so the sizes compare
    const rh = (B0 - T0) / 3, mm = PXM * 0.13, tx = R0 + 2.55 * PXM, names = [];
    [['Lisière 30', 'Cabane en A, pour un ou deux', '31 m² · 2 couchages', 'm30'], ['Lisière 50', 'Le pignon, pour une famille', '50 m² · 4 couchages', 'm50'], ['Lisière 80', 'Long pignon bas, pour un groupe', '82 m² · 8 couchages', 'm80']].forEach(([n, d, k, key], i) => {
      const y = T0 + i * rh, Lk = LAYOUTS[key], dk = Lk.decks || [];
      const x0 = Math.min(0, ...dk.map((q) => q[0])), x1 = Math.max(Lk.W, ...dk.map((q) => q[1])), z0 = Math.min(0, ...dk.map((q) => q[2])), z1 = Math.max(Lk.L, ...dk.map((q) => q[3]));
      c.strokeStyle = INK; c.lineWidth = i ? 1.4 : 2.5; c.beginPath(); c.moveTo(R0, y); c.lineTo(R1, y); c.stroke();
      const py = y + (rh - (x1 - x0) * mm) / 2 + 6;
      drawPlan(c, key, (lx, lz) => [R0 + (lz - z0) * mm, py + (lx - x0) * mm], mm, { mini: true, paper: '#fbf9f4' });
      serif(300, 64); c.fillStyle = INK; if (T3.NAMES) names.push([n, tx, y + 84, c.measureText(n).width]); else c.fillText(n, tx, y + 84);   // picks21: in timber, in 3D
      serif(400, 30); c.fillStyle = 'rgba(23,22,21,.75)'; c.fillText(d, tx, y + 128);
      caps(c, 26, 600); c.fillStyle = INK; c.fillText(k.toUpperCase(), tx, y + 168);
    });
    if (names.length) NAMES3D = { draw: (cx) => { cx.font = '300 64px "Barlow", "Helvetica Neue", sans-serif'; names.forEach(([n, x, y]) => cx.fillText(n, x, y)); },
      box: [tx - 14, names[0][2] - 72, tx + Math.max(...names.map((q) => q[3])) + 14, names[2][2] + 22], PXM, FWk, D: depthOf('forest') };
  } else {
    const S = SPECS[kind];
    for (const [x, z, h, k] of S.trees) { const [a, b] = P(x, z); treeSym(c, a, b, 0.85 * PXM, k); }
    ink = canvas(FWk * PXM, depthOf(kind) * PXM, true); planOf(ink.c, S, P); ink = ink.cv;
    if (kind === 'm30') {                                              // the back sheet is small: a north arrow and a compact title clear of the cabin
      northArrow(c, cv.width - 120, 130);
      c.save(); c.translate(cv.width - 320, cv.height - 150); c.scale(0.62, 0.62); titleBlock(c, 0, 0, S.name, 'Sheet F30-101 · Plan 1:50'); c.restore();
    } else {
      caps(c, 64, 600); c.fillStyle = INK; c.fillText('03', 90, 140); caps(c, 30, 500); c.fillText('PLAN', 180, 120); c.fillStyle = 'rgba(23,22,21,.6)'; caps(c, 22, 500); c.fillText('ÉCHELLE 1:50', 180, 152);
      c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(80, 176); c.lineTo(520, 176); c.stroke();
      titleBlock(c, 60, cv.height - 200, S.name, 'Sheet F80-101 · Plan 1:50');
    }
  }
  return { base: cv, ink };
}
// the cabin's two elevations, drawn on the back of the wall it stands in front of (width by height in metres)
function elevSheet(S, wm, hm) {
  const m = 100, { cv, c } = canvas(wm * m, hm * m, true), { ru, rt, ridge, ang } = shape(S);
  const o = S.aframe ? 0.3 : 0.45, g = hm * m - 120;                    // the ground line, 1.2 m up from the bottom edge
  c.strokeStyle = 'rgba(23,22,21,.5)'; c.lineWidth = 2; c.strokeRect(24, 24, cv.width - 48, cv.height - 48);
  const head = (x, n, t) => { caps(c, 60, 600); c.fillStyle = INK; c.fillText(n, x, 110); caps(c, 28, 500); c.fillText(t, x + 90, 92); caps(c, 20, 500); c.fillStyle = 'rgba(23,22,21,.6)'; c.fillText('ÉCHELLE 1:50', x + 90, 122); c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 10, 144); c.lineTo(x + 420, 144); c.stroke(); };
  const level = (x, y, txt) => { c.save(); c.fillStyle = INK; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 12, y - 16); c.lineTo(x - 12, y - 16); c.closePath(); c.fill(); caps(c, 20, 600); c.fillText(txt, x + 18, y - 4); c.strokeStyle = RED; c.lineWidth = 1; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(x - 60, y); c.lineTo(x + 140, y); c.stroke(); c.restore(); };
  const tree = (x, h, kind) => {                                         // a drawn tree beside the cabin, outline only
    c.save(); c.strokeStyle = GREY; c.lineWidth = 1.6; c.beginPath();
    if (kind === 'pine') { c.moveTo(x, g - h * m); for (let i = 0; i <= 8; i++) { const y = g - h * m + (i / 8) * h * m * 0.86, w = (i / 8) * h * m * 0.18; c.lineTo(x + w, y); c.lineTo(x + w * 0.6, y + 10); } c.lineTo(x, g - h * m * 0.12); c.moveTo(x, g - h * m); for (let i = 0; i <= 8; i++) { const y = g - h * m + (i / 8) * h * m * 0.86, w = (i / 8) * h * m * 0.18; c.lineTo(x - w, y); c.lineTo(x - w * 0.6, y + 10); } }
    else { const cy = g - h * m * 0.64, rx = h * m * 0.17, ry = h * m * 0.3;
      for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, k = 1 + 0.07 * Math.sin(a * 9 + h) + 0.04 * Math.sin(a * 17), px = x + Math.cos(a) * rx * k, py = cy + Math.sin(a) * ry * k; i ? c.lineTo(px, py) : c.moveTo(px, py); }
      c.moveTo(x - h * m * 0.05, cy + ry * 0.2); c.lineTo(x, cy + ry * 0.45); c.lineTo(x + h * m * 0.06, cy - ry * 0.1); }
    c.moveTo(x, g); c.lineTo(x, g - h * m * 0.25); c.stroke(); c.restore();
  };
  // 01 front elevation: the gable, glazing, porch frame, deck and steps
  const fx = 1.6 * m, X = (lx) => fx + (lx + o) * m, Y = (y) => g - y * m;
  head(fx - 40, '01', 'ÉLÉVATION AVANT');
  tree(fx - 0.9 * m, 7.2, 'birch'); tree(X(S.W + o) + 1.1 * m, 8.4, 'pine');
  c.strokeStyle = INK; c.lineWidth = 6; c.lineJoin = 'miter';
  c.beginPath(); c.moveTo(X(-o), Y(rt(-o))); c.lineTo(X(S.W / 2), Y(ridge)); c.lineTo(X(S.W + o), Y(rt(S.W + o))); c.lineTo(X(S.W + o), Y(ru(S.W + o))); c.lineTo(X(S.W / 2), Y(ru(S.W / 2))); c.lineTo(X(-o), Y(ru(-o))); c.closePath(); c.stroke();
  c.lineWidth = 4; c.beginPath(); c.moveTo(X(0), Y(S.HE)); c.lineTo(X(0), Y(DY)); c.lineTo(X(S.W), Y(DY)); c.lineTo(X(S.W), Y(S.HE)); c.stroke();
  c.lineWidth = 2; c.beginPath(); c.moveTo(X(T), Y(FFL)); c.lineTo(X(S.W - T), Y(FFL)); c.lineTo(X(S.W - T), Y(ru(S.W - T) - 0.04)); c.lineTo(X(S.W / 2), Y(ru(S.W / 2) - 0.04)); c.lineTo(X(T), Y(ru(T) - 0.04)); c.closePath(); c.stroke();
  for (const mx of S.aframe ? [0.33, 0.5, 0.67] : [0.375, 0.7]) { c.beginPath(); c.moveTo(X(S.W * mx), Y(FFL)); c.lineTo(X(S.W * mx), Y(ru(S.W * mx) - 0.04)); c.stroke(); }
  if (!S.aframe) { c.beginPath(); c.moveTo(X(T), Y(FFL + 2.25)); c.lineTo(X(S.W - T), Y(FFL + 2.25)); c.stroke(); }
  c.lineWidth = 3; c.strokeRect(X(-0.6), Y(DY), (S.W + 1.2) * m, (DY) * m); c.strokeRect(X(S.W * 0.32 - 0.9), Y(0.25), 1.8 * m, 0.25 * m);
  c.lineWidth = 2.5; c.beginPath(); c.moveTo(fx - 1.2 * m, g); c.lineTo(X(S.W + o) + 2 * m, g); c.stroke();
  level(X(S.W + o) + 0.5 * m, Y(ridge), `+${ridge.toFixed(2)} RIDGE`); level(X(S.W + o) + 0.5 * m, Y(FFL), `+${FFL.toFixed(2)} FLOOR`);
  // 02 side elevation, scaled to the rest of the sheet: the long wall, its windows, the porch and the deck
  const sx0 = X(S.W + o) + 3.4 * m, span = S.L + PORCH + APRON + 1.2, k = Math.min(1, (cv.width - 1.0 * m - sx0) / (span * m));
  const SX = (lz) => sx0 + (lz + 0.3) * m * k, SY = (y) => g - y * m * k;
  head(sx0 - 40, '02', 'ÉLÉVATION LATÉRALE');
  c.strokeStyle = INK; c.lineWidth = 5;
  c.strokeRect(SX(0), SY(S.HE), S.L * m * k, (S.HE - DY) * m * k);                        // the long wall
  c.beginPath(); c.moveTo(SX(-0.3), SY(S.HE - 0.1)); c.lineTo(SX(S.L + PORCH + 0.08), SY(S.HE - 0.1)); c.lineTo(SX(S.L + PORCH + 0.08), SY(ridge)); c.lineTo(SX(-0.3), SY(ridge)); c.closePath(); c.stroke();
  c.lineWidth = 2; for (let z = 0; z < S.L + PORCH; z += 0.48) { c.beginPath(); c.moveTo(SX(z), SY(S.HE)); c.lineTo(SX(z), SY(ridge - 0.05)); c.stroke(); }
  c.lineWidth = 2.5; for (const [u0, u1, y0, y1] of S.left) c.strokeRect(SX(u0), SY(y1), (u1 - u0) * m * k, (y1 - y0) * m * k);
  c.lineWidth = 4; c.beginPath(); c.moveTo(SX(S.L + PORCH - 0.2), SY(DY)); c.lineTo(SX(S.L + PORCH - 0.2), SY(S.HE - 0.1)); c.stroke();
  c.lineWidth = 3; c.strokeRect(SX(S.side ? 6.0 : S.L), SY(DY), ((S.L + PORCH + APRON) - (S.side ? 6.0 : S.L)) * m * k, DY * m * k);
  c.lineWidth = 2.5; c.beginPath(); c.moveTo(sx0 - 0.5 * m, g); c.lineTo(SX(span), g); c.stroke();
  c.lineWidth = 1.5; c.strokeStyle = INK; caps(c, 22, 500); c.fillStyle = INK;
  c.fillText(`${S.name.toUpperCase()} · ${S.key === 'm30' ? 'FEUILLE F30-102' : 'FEUILLE F80-102'}`, cv.width - 520, cv.height - 60);
  return cv;
}

// When each part of the two cabins appears, in turn progress (0 to 1 over the maquette's turn): the plan drawn in on the
// floor, the scan that builds the cabin (and draws its elevations on the wall behind it), the trees around it.
export const REVEAL = { m80: { plan: [0.02, 0.08], scan: [0.08, 0.2], trees: [0.12, 0.27] }, forest: { trees: [0.27, 0.43] }, m30: { plan: [0.38, 0.45], scan: [0.46, 0.6], trees: [0.52, 0.66] } };
const sm = (a, b, v) => { const t = Math.min(Math.max((v - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export function buildPaper() {
  const group = new THREE.Group(); group.name = 'paper for the other cabins';
  const P = (n, c = 0) => new THREE.Plane(n, c), X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
  const paperMat = (map, planes, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.95, metalness: 0, envMapIntensity: 0.36, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6, clippingPlanes: planes, ...o });
  // each floor grows out from the corner of the walls as a rectangle: two planes, one along x and one along z
  const floors = {};
  // the back sheet hangs on the fold line (the x axis at the foot of the walls): it rises with the strip, then falls
  const hinge = new THREE.Group(), lift = new THREE.Group(); hinge.add(lift); group.add(hinge);
  const mkFloor = (kind, turn, grow, parent = group) => {
    const D = depthOf(kind), FWk = widthOf(kind), { base, ink } = floorSheet(kind), geo = new THREE.PlaneGeometry(FWk, D);
    const pivot = new THREE.Group(); pivot.position.copy(CORNER); pivot.rotation.y = turn; parent.add(pivot);
    const mesh = new THREE.Mesh(geo, paperMat(tex(base), grow));
    mesh.rotation.x = -Math.PI / 2; mesh.position.set(-FWk / 2, 0.004, D / 2 - 0.02); mesh.receiveShadow = true; pivot.add(mesh);
    let inkMesh = null, wipe = null;
    if (ink) {
      wipe = P(X.clone());
      inkMesh = new THREE.Mesh(geo, paperMat(tex(ink), [...grow, wipe], { transparent: true, depthWrite: false, polygonOffsetFactor: -4, polygonOffsetUnits: -12 }));
      inkMesh.rotation.x = -Math.PI / 2; inkMesh.position.set(-FWk / 2, 0.006, D / 2 - 0.02); inkMesh.receiveShadow = true; inkMesh.renderOrder = 2; pivot.add(inkMesh);
    }
    floors[kind] = { mesh, inkMesh, grow, wipe };
  };
  // the 80's floor lies at x > A, z > 0, the 30's at x < A, z < 0, the forest's at x > A, z < 0
  mkFloor('m80', Math.PI / 2, [P(X.clone().negate()), P(Z.clone().negate())]);
  mkFloor('m30', -Math.PI / 2, [], lift);
  mkFloor('forest', Math.PI, [], lift);
  if (T3.KEY && TITLE3D) { const t3 = T3.build(TITLE3D, NAMES3D); if (t3) floors.forest.mesh.add(t3); }
  floors.m80.wipe.normal.set(-1, 0, 0); floors.m30.wipe.normal.set(1, 0, 0);
  // each cabin's elevations on the back of its wall, drawn in from the ground up with its scan
  const backs = {};
  const mkBack = (S, w, pos, rotY) => {
    const cut = P(new THREE.Vector3(0, -1, 0));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), new THREE.MeshStandardMaterial({ map: tex(elevSheet(S, w, H)), roughness: 0.95, metalness: 0, envMapIntensity: 0.36, transparent: true, depthWrite: false, clippingPlanes: [cut] }));
    m.position.copy(pos); m.rotation.y = rotY; m.receiveShadow = true; m.visible = false; m.renderOrder = 2; group.add(m); return { m, cut };
  };
  backs.m80 = mkBack(SPECS.m80, B, new THREE.Vector3(A + 0.06, H / 2, B / 2), Math.PI / 2);
  backs.m30 = mkBack(SPECS.m30, A, new THREE.Vector3(A / 2, H / 2, -0.06), Math.PI);
  // k30, k80: how far each wall has risen (0 flat, 1 standing); tp: how far the maquette has turned (0 to 1)
  const set = (k30, k80, tp) => {
    const e = (k) => sm(0.15, 1, k), a = e(k80), b = e(k30), f = Math.min(a, b), D30 = depthOf('m30');
    const g80 = floors.m80.grow;
    g80[0].constant = A + a * (FD + 0.5); g80[1].constant = a * (FW + 0.5);
    // the back sheet: stuck to the strip while it rises (k30), then it lets go as the section swings (k80) and falls,
    // faster and faster, with a small bounce as it lands, flat where the strip lay
    const u = Math.min(1, Math.max(0, (k80 - 0.03) / 0.4)), v = Math.min(1, Math.max(0, (k80 - 0.43) / 0.16));
    const up = Math.min(1, k30) * (1 - u * u) + 0.06 * Math.sin(Math.PI * v) * (1 - v);
    hinge.rotation.x = up * Math.PI / 2;
    lift.position.y = u < 0.9 ? -0.045 : 0.004;                         // behind the wall's back while stuck, on the desk once down
    for (const [kind, vis] of [['m80', a > 0.002], ['m30', k30 > 0.002], ['forest', k30 > 0.002]]) { const F = floors[kind]; F.mesh.visible = vis; if (F.inkMesh) F.inkMesh.visible = vis; }
    // the plans draw in along each cabin, from its back to its steps
    const w80 = sm(...REVEAL.m80.plan, tp), w30 = sm(...REVEAL.m30.plan, tp);
    floors.m80.wipe.constant = A + 0.6 + w80 * (FD + 0.2); floors.m80.inkMesh.visible &&= w80 > 0.001;
    floors.m30.wipe.constant = 0.6 + w30 * (D30 + 0.2) - A; floors.m30.inkMesh.visible &&= w30 > 0.001;
    const r80 = sm(...REVEAL.m80.scan, tp), r30 = sm(...REVEAL.m30.scan, tp);
    backs.m80.m.visible = k80 > 0.985 && r80 > 0.001; backs.m80.cut.constant = r80 * (H + 0.1);
    backs.m30.m.visible = k30 > 0.985 && r30 > 0.001; backs.m30.cut.constant = r30 * (H + 0.1);
  };
  group.userData = { set };
  return group;
}

// the trees around the other cabins and in the fourth quarter, in world coordinates, tagged by which reveal grows them
export function awayTrees() {
  const out = [];
  const add = (list, turn, grp) => list.forEach(([x, z, h, kind], i) => { const [wx, wz] = toWorld(x, z, turn); out.push({ x: +wx.toFixed(2), z: +wz.toFixed(2), h, r: kind === 'pine' ? 0.95 : 0.85, kind, seed: 101 + out.length * 37, away: true, grp, rank: i }); });
  add(SPECS.m80.trees, SPECS.m80.turn, 'm80'); add(FOREST.trees, FOREST.turn, 'forest'); add(SPECS.m30.trees, SPECS.m30.turn, 'm30');
  return out;
}

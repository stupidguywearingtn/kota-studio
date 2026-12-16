// The sheet as geometry: four printed panels and a body (the back and the edges) that gives the paper its
// thickness. Every vertex stores its place on the flat sheet. The fold happens in the vertex shader (look.js).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { A, B, H, R } from './house.js';
import { paperMaterial, paperDepthMaterial, NR } from './look.js';

export const ARC = R * Math.PI / 2;              // paper used up by a 90 degree crease of radius R
export const SMAX = H - R + ARC;                 // arc length up the sheet to the top of the walls
export const PMAX = A - R + (B - R + ARC);       // arc length across the sheet to the end of the section
export const TAU = 0.03;
// Arc length along the paper to the height (or depth) it ends up at once folded.
export const lenToHeight = (s) => (s >= ARC ? s - ARC + R : s * R / ARC);
export const heightToLen = (y) => (y >= R ? y - R + ARC : y * ARC / R);
const steps = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

function grid(ps, ss, part, uvFn, y = 0) {
  const pos = [], uv = [], pt = [], idx = [], n = ps.length;
  for (const s of ss) for (const p of ps) { pos.push(p, y, R - s); const t = uvFn(p, s); uv.push(t[0], t[1]); pt.push(part); }
  for (let j = 0; j < ss.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; idx.push(a, b, c, b, d, c); }
  return make(pos, uv, pt, idx);
}
function make(pos, uv, pt, idx) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aUv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aPart', new THREE.Float32BufferAttribute(pt, 1));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setIndex(idx);
  return g;
}
// The strip of paper edge around a grid, from the printed face down to the back.
function rim(ps, ss, part) {
  const pos = [], uv = [], pt = [], idx = [];
  const run = (pts) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [p0, s0] = pts[i], [p1, s1] = pts[i + 1], k = pos.length / 3;
      pos.push(p0, 0, R - s0, p1, 0, R - s1, p0, -TAU, R - s0, p1, -TAU, R - s1);
      for (let j = 0; j < 4; j++) { uv.push(0, 0); pt.push(part); }
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  };
  run(ps.map((p) => [p, ss[0]])); run(ps.map((p) => [p, ss[ss.length - 1]]));
  run(ss.map((s) => [ps[0], s])); run(ss.map((s) => [ps[ps.length - 1], s]));
  return make(pos, uv, pt, idx);
}

export function buildSheet(U, tex) {
  const arcS = steps(0, ARC, 8), arcP = steps(A - R, A - R + ARC, 8);
  const G = {
    plan: [[0, A], [-(B - R), 0], 0, (p, s) => [p / A, 1 - (R - s) / B]],
    quarter: [[A, PMAX], [-(B - R), ARC], 0, (p, s) => [(p - A) / B, 1 - (R - s) / B]],
    patch: [[A - R, A], [0, ARC], 0, () => [0, 1]],
    elev: [[0, A - R], [...arcS, SMAX], 1, (p, s) => [p / A, lenToHeight(s) / H]],
    sec: [[...arcP, PMAX], [ARC, SMAX], 1, (p, s) => [lenToHeight(p - (A - R)) / B, lenToHeight(s) / H]],
  };
  const rects = U.uRects.value, rectK = U.uRectK.value;
  const hi = { uHiTex: { value: tex.planHi || tex.plan }, uHiRect: { value: tex.hiRect || new THREE.Vector4(0, 0, 1, 1) }, uHiOn: { value: tex.planHi ? 1 : 0 } };
  const own = (i, t, o) => ({ uDrawTex: { value: t }, uOvTex: { value: o }, uRev: { value: new THREE.Vector3(1, 1, 1) }, ...hi });
  const group = new THREE.Group();
  const panels = {};
  const depth = paperDepthMaterial(U);
  const mk = (name, geo, panel, t, o) => {
    const uni = own(panel, t, o), m = new THREE.Mesh(geo, paperMaterial(panel, U, uni));
    m.frustumCulled = false; m.receiveShadow = true; m.userData.uni = uni; group.add(m); panels[name] = m; return m;
  };
  mk('plan', grid(...G.plan), 0, tex.plan, tex.ovPlan);
  mk('elev', grid(...G.elev), 1, tex.elev, tex.ovElev);
  mk('sec', grid(...G.sec), 2, tex.sec, tex.ovSec);
  mk('quarter', mergeGeometries([grid(...G.quarter), grid(...G.patch)]), 3, null, tex.ovQuarter);
  const bodyParts = [];
  for (const k in G) { const [ps, ss, part, uvf] = G[k]; bodyParts.push(grid(ps, ss, part, uvf, -TAU), rim(ps, ss, part)); }
  const body = new THREE.Mesh(mergeGeometries(bodyParts), paperMaterial(4, U, {}));
  body.frustumCulled = false; body.castShadow = true; body.receiveShadow = true; body.customDepthMaterial = depth;
  group.add(body);
  return { group, panels, body, rects, rectK };
}

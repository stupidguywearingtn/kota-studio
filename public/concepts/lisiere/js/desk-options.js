// Five surfaces under the paper, behind ?desk= (round fifteen, Sam, Nov 24: "the texture underneath feels a little
// bit generic, propose 5 textures"). Without the switch the desk is the old one (deskMaterial in look.js).
//   ?desk=walnut    an oiled walnut drafting desk: wide planks, real rings arching along each board, fine seams
//   ?desk=mat       an architect's green self-healing cutting mat under the sheet: 1 cm grid, 5 and 10 cm lines,
//                   ruler ticks round the edge, the dark desk beyond it
//   ?desk=basalt    honed basalt slabs laid in a running bond: near black, fine mineral speckle, hairline joints
//   ?desk=concrete  a polished concrete studio floor: warm grey, trowel clouds, aggregate, saw-cut joints
//   ?desk=leather   a cognac leather desk pad with a stitched edge, on an ebonised oak desk
// Every surface is one patched MeshStandardMaterial: it still takes the sun's shadows, the fine detail fades by its
// own screen footprint (no shimmer far away), the plane still fades into the background so it has no edge, and the
// night tint is the old one. The paper stays the brightest thing on screen.
import * as THREE from 'three';
import { NOISE, srgb, f, PAL } from './look.js';
import { A, B, H } from './house.js';

const QS = new URLSearchParams('');
const OPTS = ['walnut', 'mat', 'basalt', 'concrete', 'leather'];
// Sam's pick, round fifteen (Nov 24): the default now, =now for the old one
export const KEY = QS.get('desk') === 'now' ? null : OPTS.includes(QS.get('desk')) ? QS.get('desk') : 'mat';
export const on = !!KEY;

// the paper's four quarters turn about the corner of the walls (A, 0): the mat and the pad are centred there, big
// enough to keep every quarter on them with a margin. 1 unit is about 2.8 cm of real paper, so U is a centimetre.
const CX = A, CZ = 0, U = 0.36;

const HEADER = /* glsl */`
varying vec3 vWp; uniform float uNight; uniform sampler2D uMatPrint;
float gH = 0.0; float gR = 0.85; float gFpx = 1.0;
${NOISE}
float sdBox(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
// how much of a detail with a period of P world units is left at this pixel's footprint (it fades before it can alias)
float keep(float P){ return 1.0 - smoothstep(0.22 * P, 0.6 * P, gFpx); }
// a line w world units wide at every multiple of 'period' along c, never thinner than a pixel and fainter when widened
float gl(float c, float period, float w){
  float d = abs(fract(c / period + 0.5) - 0.5) * period; float ww = max(w, gFpx);
  return (1.0 - smoothstep(ww * 0.5, ww * 0.5 + gFpx, d)) * (w / ww) * keep(period);
}
// r3: the desk round the mat: dark oiled walnut planks under a lamp, the light falling off away from the model (both
// judges: "the world stops at the cutting mat, a brown void, no desk, no lamp falloff")
// r12 (Sam, Nov 27: "add a little bit more texture" to the desk), after the 3d-wood-material skill: every plank is cut
// from its own log, so its rings arch into cathedrals round a pith below the face, latewood draws darker lines, open
// pores streak along the grain, butt joints are staggered plank to plank. The oil finish is rougher in the pores and
// the latewood and the same marks give the relief, so the grain catches the light and doesn't only print colour.
// Every layer fades by its own screen footprint, the rings to their average when they get too fine to draw.
float wdR = 0.82; float wdH = 0.0;
vec3 walnutDesk(vec2 p){
  float Wp = 7.0, bi = floor(p.y / Wp), sd = h31(vec3(bi, 3.1, 7.7));
  float Lp = 70.0 + 50.0 * sd, run = p.x + sd * 97.0, si = floor(run / Lp), s2 = h31(vec3(bi, si, 5.3));
  float along = p.x + s2 * 61.0, acr = p.y - (bi + 0.5) * Wp;
  // the rings: a pith off centre and below the face, drifting slowly, its circles cut by the flat face into arches
  float pith = (s2 - 0.5) * 4.5 + 1.8 * (vn(vec3(along * 0.016, bi, 1.0)) - 0.5);
  float depth = 0.8 + 4.5 * h31(vec3(bi, si, 9.1)), rf = 4.5 + 3.5 * s2;
  float growth = length(vec2(acr - pith, depth)) * rf + 3.2 * (fbm(vec3(along * 0.045, acr * 0.25, bi + si * 7.0)) - 0.5);
  float ph = fract(growth), annual = h31(vec3(floor(growth), bi, si)), lw = 0.07 + annual * 0.2;
  float late = smoothstep(0.94 - lw, 0.975 - lw, ph) * (1.0 - smoothstep(0.965, 1.0, ph));
  float kRing = 1.0 - smoothstep(0.16, 0.72, fwidth(growth));
  late = mix(0.16, late, kRing); float early = mix(0.5, smoothstep(0.1, 0.6, ph), kRing);
  // pores and fibres along the grain, a broad figure across the board
  float pore = smoothstep(0.6, 0.8, vn(vec3(acr * 22.0, along * 1.6, bi * 3.0 + si))) * keep(0.09);
  float fib = (vn(vec3(acr * 60.0, along * 0.9, bi + 4.0)) - 0.5) * keep(0.035);
  float broad = fbm(vec3(along * 0.02, acr * 0.12, bi + si * 3.0));
  // the joints: a fine groove between planks and where two lengths meet
  float seam = 1.0 - smoothstep(0.0, max(0.035, gFpx), abs(fract(p.y / Wp + 0.5) - 0.5) * Wp);
  float butt = 1.0 - smoothstep(0.0, max(0.03, gFpx), abs(fract(run / Lp + 0.5) - 0.5) * Lp);
  float joint = max(seam, butt);
  float tone = 0.16 + late * 0.5 + pore * 0.2 - fib * 0.12 - early * 0.06 + (broad - 0.5) * 0.4 + (sd - 0.5) * 0.3 + (s2 - 0.5) * 0.18;
  vec3 c = mix(vec3(0.074, 0.047, 0.029), vec3(0.021, 0.0125, 0.0075), clamp(tone, 0.04, 0.92));
  c *= (1.0 - 0.6 * joint) * (0.95 + 0.1 * annual * kRing);
  wdR = clamp(0.6 + late * 0.1 + pore * 0.14 + joint * 0.25 + (broad - 0.5) * 0.1, 0.45, 0.95);
  wdH = -late * 0.0035 - pore * 0.005 + fib * 0.003 - joint * 0.02;
  float pool = exp(-pow(length((p - vec2(${f(CX)}, ${f(CZ)})) / vec2(78.0, 66.0)), 2.0) * 1.3);
  return c * mix(0.22, 1.05, pool);
}
// the old desk: near black, a faint grain, used round the mat and the pad
vec3 darkDesk(vec2 p){ float dg = fbm(vec3(p.x * 0.5, p.y * 7.0, 0.0)); float df = vn(vec3(p.x * 3.0, p.y * 160.0, 2.0));
  return vec3(0.022, 0.020, 0.0185) * (0.85 + 0.3 * dg) * (0.94 + 0.12 * mix(0.5, df, keep(0.02))); }
`;

const BODY = {
  // ---- oiled walnut: planks along x, each cut at its own depth below the pith so its rings arch into cathedrals -------
  walnut: /* glsl */`
  float Wp = 6.5; float bi = floor(p.y / Wp); float zl = p.y - (bi + 0.5) * Wp;
  float sd = h31(vec3(bi, 3.1, 7.7)); float along = p.x + sd * 40.0;
  float drift = (fbm(vec3(along * 0.035, bi * 1.7, 0.5)) - 0.5) * 3.0;
  float rad = length(vec2(zl * 0.9 + drift + (sd - 0.5) * 4.0, 0.8 + sd * 3.5));
  float growth = rad * 2.4 + (fbm(vec3(along * 0.12, zl * 0.8, bi)) - 0.5) * 1.6;
  float ph = fract(growth), annual = h31(vec3(floor(growth), bi, 1.0)), lw = 0.12 + annual * 0.22;
  float late = smoothstep(0.92 - lw, 0.97 - lw, ph) * (1.0 - smoothstep(0.965, 1.0, ph));
  late = mix(0.24, late, 1.0 - smoothstep(0.08, 0.5, fwidth(growth)));
  float fib = mix(0.5, vn(vec3(along * 0.9, p.y * 12.0, bi)), keep(0.09));
  float pore = smoothstep(0.7, 0.86, vn(vec3(along * 2.2, p.y * 26.0, bi + 4.0))) * keep(0.05);
  float broad = fbm(vec3(along * 0.06, p.y * 0.3, bi * 0.37));
  float tone = clamp(0.3 + late * 0.45 + (broad - 0.5) * 0.35 + (sd - 0.5) * 0.25 - fib * 0.12 + pore * 0.2, 0.0, 1.0);
  alb = mix(vec3(0.052, 0.03, 0.0175), vec3(0.015, 0.0085, 0.005), tone);
  float seam = gl(p.y, Wp, 0.035);
  alb *= 1.0 - 0.65 * seam;
  gR = 0.42 + late * 0.12 + pore * 0.16 + (broad - 0.5) * 0.1;
  gH = late * 0.004 - pore * 0.003 - seam * 0.02;`,

  // ---- the cutting mat: dark green, a centimetre grid with 5 and 10 cm lines, ruler ticks round the border ----------
  mat: /* glsl */`
  vec2 q = p - vec2(${f(CX)}, ${f(CZ)}); vec2 hb = vec2(34.0, 30.0);
  float dm = sdBox(q, hb - 0.8) - 0.8;
  float inside = 1.0 - smoothstep(-gFpx, gFpx, dm);
  vec2 m = q + hb;                                                       // from the mat's corner
  float U = ${f(U)};
  vec3 green = vec3(0.0085, 0.021, 0.0155) * (0.9 + 0.2 * fbm(vec3(p * 0.06, 1.0))) * (0.96 + 0.08 * mix(0.5, vn(vec3(p * 9.0, 4.0)), keep(0.11)));
  // r12: a real vinyl mat has a fine pebbled face: it breaks up the sheen and the light, never the print
  float peb = (vn(vec3(p * 26.0, 2.0)) - 0.5) * keep(0.08) + 0.5 * (vn(vec3(p * 70.0, 5.0)) - 0.5) * keep(0.03);
  // and a mat that has lived on a desk: a broad mottle where the sun and hands have faded it, darker towards the edges
  green *= (1.0 + 0.1 * peb) * (0.84 + 0.3 * fbm(vec3(q * 0.035, 9.0))) * (1.0 + 0.1 * (fbm(vec3(q * 0.15, 3.0)) - 0.5));
  float border = step(2.0, min(min(m.x, m.y), min(2.0 * hb.x - m.x, 2.0 * hb.y - m.y)));
  float minor = max(gl(m.x, U, 0.012), gl(m.y, U, 0.012));
  float mid = max(gl(m.x, 5.0 * U, 0.02), gl(m.y, 5.0 * U, 0.02));
  float major = max(gl(m.x, 10.0 * U, 0.034), gl(m.y, 10.0 * U, 0.034));
  float diag = max(gl(m.x - m.y, 40.0 * U * 1.4142, 0.02), gl(m.x + m.y, 40.0 * U * 1.4142, 0.02)) * 0.6;
  float grid = border * max(max(minor * 0.42, mid * 0.7), max(major, diag));
  // ruler ticks along the four edges: a centimetre short, five longer, ten longest
  float ticks = 0.0;
  for (int e = 0; e < 4; e++) {
    float c = e == 0 ? m.x : e == 1 ? m.y : e == 2 ? m.x : m.y;
    float b = e == 0 ? m.y : e == 1 ? m.x : e == 2 ? 2.0 * hb.y - m.y : 2.0 * hb.x - m.x;
    float idx = floor(c / U + 0.5); float len = mod(idx, 10.0) < 0.5 ? 0.85 : mod(idx, 5.0) < 0.5 ? 0.55 : 0.3;
    ticks = max(ticks, gl(c, U, 0.014) * step(0.25, b) * step(b, 0.25 + len));
  }
  // r12: the printed scale and labels (numbers every 5 and 10 cm in the margin, angle guides from two corners, a circle
  // template, the maker's line), painted once on a canvas in the page's own condensed face (matPrint below)
  vec3 pr = texture2D(uMatPrint, m / (2.0 * hb)).rgb;
  float lines = max(max(grid, ticks), pr.r * 0.95);
  // r3: a mat that has been used (the judges: "too even and too bright, no knife scores or wear"): a paler worn field
  // where most of the cutting happens, the printed grid worn thin there, knife scores along straight edges, dust
  float wear = smoothstep(0.4, 0.85, fbm(vec3(q * 0.045, 3.0))) * (1.0 - smoothstep(0.55, 1.0, length(q / hb)));
  lines *= 1.0 - 0.55 * wear;
  // r6: printed lines are matte ink, not light: they fade with distance from the camera and break up a little in
  // the print (the judges: the grid bright and evenly crisp all the way back)
  lines *= mix(1.0, 0.45, smoothstep(14.0, 60.0, length(vViewPosition))) * (0.82 + 0.18 * vn(vec3(p * 2.3, 7.0)));
  vec3 matc = mix(green, vec3(0.06, 0.092, 0.078), lines);
  matc = mix(matc, matc * vec3(1.3, 1.22, 1.15) + vec3(0.003, 0.004, 0.0035), wear * 0.5);
  // r12: the knife scores (fresh and half healed, along the straight edges people cut) and the smudges (graphite,
  // eraser, a mug ring) are painted on the print canvas too, so far off they soften into a worn tone instead of
  // vanishing below a pixel (as shader lines they were gone at the hero's distance)
  float scores = pr.g * border, smudge = pr.b * inside;
  float dust = smoothstep(0.93, 0.985, vn(vec3(p * 55.0, 8.0))) * keep(0.05);
  matc = mix(matc, matc * 1.7 + vec3(0.006, 0.009, 0.0075), scores * 0.8);
  matc = mix(matc, matc * vec3(0.78, 0.76, 0.74) + vec3(0.004, 0.0035, 0.003), smudge * 0.7);
  matc = mix(matc, vec3(0.09, 0.095, 0.088), dust * 0.5);
  // r12: the mat has thickness: its rounded top edge catches a line of light, its 3 mm side shows as a dark green
  // band outside the face, and it lays a soft shadow on the walnut round it
  float lip = (1.0 - smoothstep(0.0, 0.07 + gFpx, abs(dm + 0.05))) * inside;
  matc = mix(matc, matc * 1.9 + vec3(0.01, 0.016, 0.013), lip * 0.6);
  float side = step(0.0, dm) * (1.0 - smoothstep(0.1, 0.1 + gFpx, dm));
  float shade = 1.0 - 0.62 * exp(-max(dm - 0.1, 0.0) / 0.45) * step(0.0, dm);
  vec3 desk = walnutDesk(p) * shade;
  alb = mix(mix(desk, vec3(0.006, 0.013, 0.01), side), matc, inside);
  gR = mix(wdR, clamp(0.66 - lines * 0.06 + 0.08 * (fbm(vec3(q * 0.08, 4.0)) - 0.5) + 0.05 * peb + scores * 0.12, 0.5, 0.92), inside);
  gH = mix(wdH, 0.012 - lines * 0.0015 + 0.0012 * peb - scores * 0.004, inside);`,

  // ---- honed basalt: slabs in a running bond, near black, fine speckle, hairline joints -------------------------------
  basalt: /* glsl */`
  float TW = 42.0, TH = 21.0; float row = floor(p.y / TH); float xo = p.x + mod(row, 2.0) * TW * 0.5; float col = floor(xo / TW);
  float sd = h31(vec3(row, col, 2.3));
  float cloud = fbm(vec3(p * 0.07 + sd * 13.0, 1.5));
  float speck = smoothstep(0.76, 0.9, vn(vec3(p * 9.0, sd * 7.0))) * keep(0.11);
  float grit = mix(0.5, vn(vec3(p * 31.0, 9.0)), keep(0.032));
  float pit = smoothstep(0.88, 0.95, vn(vec3(p * 7.0, 3.0 + sd))) * keep(0.14);
  alb = vec3(0.0085, 0.009, 0.0098) * (0.75 + 0.5 * cloud + (sd - 0.5) * 0.16) * (0.93 + 0.14 * grit);
  alb = mix(alb, vec3(0.05, 0.051, 0.054), speck * 0.85);
  alb *= 1.0 - 0.45 * pit;
  float joint = max(gl(p.y, TH, 0.05), gl(xo, TW, 0.05));
  alb *= 1.0 - 0.7 * joint;
  gR = 0.66 + 0.1 * (cloud - 0.5) + pit * 0.3 + joint * 0.3;
  gH = -pit * 0.004 - joint * 0.02 + grit * 0.0006;`,

  // ---- polished concrete: warm grey, trowel clouds and burnished patches, aggregate, saw-cut joints ----------------------
  concrete: /* glsl */`
  float c1 = fbm(vec3(p * 0.045, 2.0)), c2 = fbm(vec3(p * 0.32, 5.0));
  float sw = fbm(vec3(p.x * 0.08 + 2.0 * sin(p.y * 0.05), p.y * 0.08 + 1.5 * sin(p.x * 0.04), 3.0));
  float burnish = smoothstep(0.52, 0.72, sw);
  float agg = vn(vec3(p * 5.5, 7.0)); float aggL = smoothstep(0.8, 0.9, agg) * keep(0.18), aggD = smoothstep(0.24, 0.12, agg) * keep(0.18);
  float pore = smoothstep(0.88, 0.94, vn(vec3(p * 11.0, 11.0))) * keep(0.09);
  alb = vec3(0.03, 0.028, 0.0255) * (0.8 + 0.4 * c1) * (0.92 + 0.16 * mix(0.5, c2, keep(3.0)));
  alb *= 1.0 + burnish * 0.12;
  alb = mix(alb, vec3(0.05, 0.048, 0.044), aggL * 0.5); alb = mix(alb, vec3(0.014, 0.0135, 0.013), aggD * 0.45);
  alb *= 1.0 - 0.55 * pore;
  vec2 j = p - vec2(${f(CX)}, ${f(CZ)});
  float joint = max(gl(j.x, 28.0, 0.05), gl(j.y, 28.0, 0.05));
  alb *= 1.0 - 0.6 * joint;
  gR = 0.66 - burnish * 0.2 + pore * 0.3 + (c2 - 0.5) * 0.08 + joint * 0.3;
  gH = -pore * 0.003 - joint * 0.02 + mix(0.0, c2, keep(3.0)) * 0.002;`,

  // ---- a cognac leather pad with a stitched edge, on an ebonised oak desk ---------------------------------------------
  leather: /* glsl */`
  vec2 q = p - vec2(${f(CX)}, ${f(CZ)}); vec2 hb = vec2(33.0, 29.5);
  float dm = sdBox(q, hb - 1.6) - 1.6;
  float inside = 1.0 - smoothstep(-gFpx, gFpx, dm);
  float mott = fbm(vec3(p * 0.11, 6.0)), crease = smoothstep(0.62, 0.7, fbm(vec3(p * 0.5, 8.0))) * keep(0.8);
  float peb = mix(0.5, vn(vec3(p * 18.0, 2.0)) * 0.65 + vn(vec3(p * 41.0, 5.0)) * 0.35, keep(0.055));
  vec3 lea = vec3(0.04, 0.0165, 0.0072) * (0.8 + 0.4 * mott) * (0.92 + 0.16 * peb) * (1.0 - 0.18 * crease);
  float sdist = dm + 0.9;                                                // the stitch line, 0.9 in from the edge
  float onLine = 1.0 - smoothstep(0.035, 0.035 + gFpx, abs(sdist));
  float alongE = abs(q.x) / hb.x > abs(q.y) / hb.y ? q.y : q.x;
  float dash = step(0.42, fract(alongE * 2.6)) * keep(0.38);
  float stitch = onLine * mix(0.5, dash, keep(0.38));
  lea = mix(lea, vec3(0.2, 0.165, 0.11), stitch * inside);
  float rim = (1.0 - smoothstep(0.0, 0.2 + gFpx, -dm)) * inside;         // the painted edge
  lea = mix(lea, vec3(0.03, 0.014, 0.008), rim * 0.8);
  // ebonised oak beyond: near black, the grain only just there
  float g = fbm(vec3(p.x * 0.05, p.y * 2.2, 3.0)); float st = mix(0.5, vn(vec3(p.x * 0.7, p.y * 18.0, 1.0)), keep(0.06));
  vec3 oak = vec3(0.016, 0.0145, 0.013) * (0.8 + 0.35 * g) * (0.92 + 0.16 * st);
  alb = mix(oak, lea, inside);
  gR = mix(0.48 + 0.1 * g, 0.62 - 0.08 * mott + crease * 0.1, inside);
  gH = inside * (0.02 - rim * 0.008 + (peb - 0.5) * 0.0016 - stitch * 0.003);`,
};

// r12: what a real cutting mat carries besides the grid, in mat units from its corner (1 cm = U). Red: the print
// (numbers in the margins every 5 cm, heavier every 10, 30, 45 and 60 degree guides from two corners, a circle
// template, the maker's line and mark). Green: knife scores, most along the printed lines where a ruler sat, fresh or
// half healed. Blue: smudges of graphite and eraser, a mug ring. Drawn again once the page's condensed face loads.
function matPrint() {
  const k = 30, Wm = 68, Hm = 60, cv = document.createElement('canvas'); cv.width = Wm * k; cv.height = Hm * k;
  const c = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv);
  tex.flipY = false; tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 8;
  const face = (w, s) => { c.font = `${w} ${s}px "Barlow Condensed", "Arial Narrow", sans-serif`; };
  const draw = () => {
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height);
    c.setTransform(k, 0, 0, k, 0, 0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1; c.fillStyle = '#f00'; c.strokeStyle = '#f00'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const num = (x, y, rot, n) => { const big = n % 10 === 0; face(big ? 600 : 500, big ? 0.62 : 0.46); c.save(); c.translate(x, y); c.rotate(rot); c.fillText(String(n), 0, 0); c.restore(); };
    for (let n = 5; n * U < Wm - 2.3; n += 5) { num(n * U, 1.55, 0, n); num(n * U, Hm - 1.55, 0, n); }
    for (let n = 5; n * U < Hm - 2.3; n += 5) { num(1.55, n * U, -Math.PI / 2, n); num(Wm - 1.55, n * U, -Math.PI / 2, n); }
    // the angle guides, from the top left and the bottom right corners of the grid
    c.lineWidth = 0.035; face(500, 0.5);
    for (const [ox, oy, sg] of [[2, 2, 1], [Wm - 2, Hm - 2, -1]]) for (const a of [30, 45, 60]) {
      const r = a * Math.PI / 180, L = 15, ex = ox + sg * Math.cos(r) * L, ey = oy + sg * Math.sin(r) * L;
      c.beginPath(); c.moveTo(ox, oy); c.lineTo(ex, ey); c.stroke();
      c.fillText(`${a}°`, ox + sg * Math.cos(r) * (L + 0.8), oy + sg * Math.sin(r) * (L + 0.8));
    }
    // a circle template near the bottom left
    { const cx = 8.5, cy = Hm - 8.5; c.lineWidth = 0.03; for (const d of [2, 4, 6, 8, 10]) { c.beginPath(); c.arc(cx, cy, d * U / 2, 0, Math.PI * 2); c.stroke(); }
      c.beginPath(); c.moveTo(cx - 2.6, cy); c.lineTo(cx + 2.6, cy); c.moveTo(cx, cy - 2.6); c.lineTo(cx, cy + 2.6); c.stroke();
      face(500, 0.38); c.fillText('Ø 2  4  6  8  10 CM', cx, cy + 3.1); }
    // the maker's line and mark, bottom right inside the grid
    { c.textAlign = 'right'; face(600, 0.95); const x1 = Wm - 2.8; c.fillText('LISIÈRE · BUREAU DE DESSIN', x1, Hm - 3.9);
      face(500, 0.46); c.fillText('TAPIS DE COUPE AUTOCICATRISANT  ·  GRILLE 1 CM  ·  GARDER À PLAT', x1, Hm - 2.95);
      face(600, 0.95); const w = c.measureText('LISIÈRE · BUREAU DE DESSIN').width, s = 0.36, mx = x1 - w - 1.4, my = Hm - 4.3;
      c.lineWidth = 0.05; c.strokeRect(mx, my, s, s); c.strokeRect(mx + s * 1.25, my, s, s); c.strokeRect(mx, my + s * 1.25, s, s);
      c.beginPath(); c.moveTo(mx + s * 1.25, my + s * 1.25); c.lineTo(mx + s * 2.25, my + s * 2.25); c.stroke(); }
    // the knife scores: in a few working areas, most along a 5 or 10 cm line (a ruler was there), a few free cuts and arcs
    let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) - 1) / 2147483646;
    const zones = [[20, 18, 14], [46, 24, 12], [30, 42, 13], [56, 46, 9], [10, 34, 8]];
    for (let i = 0; i < 520; i++) {
      const [zx, zy, zr] = zones[i % zones.length], vert = rnd() < 0.5, snap = 5 * U * (rnd() < 0.6 ? 1 : 2);
      let x = zx + (rnd() - 0.5) * zr * 2, y = zy + (rnd() - 0.5) * zr * 2;
      if (rnd() < 0.7) { if (vert) x = Math.round(x / snap) * snap + (rnd() - 0.5) * 0.08; else y = Math.round(y / snap) * snap + (rnd() - 0.5) * 0.08; }
      const len = 1.5 + rnd() * rnd() * 14, fresh = rnd() < 0.18, a = rnd() < 0.12 ? (rnd() - 0.5) * 1.4 : (vert ? Math.PI / 2 : 0) + (rnd() - 0.5) * 0.02;
      c.globalAlpha = fresh ? 0.75 + rnd() * 0.25 : 0.18 + rnd() * 0.3; c.strokeStyle = '#0f0'; c.lineWidth = fresh ? 0.045 : 0.03 + rnd() * 0.03;
      c.beginPath(); c.moveTo(x - Math.cos(a) * len / 2, y - Math.sin(a) * len / 2); c.lineTo(x + Math.cos(a) * len / 2, y + Math.sin(a) * len / 2); c.stroke();
    }
    for (let i = 0; i < 9; i++) { c.globalAlpha = 0.25 + rnd() * 0.3; c.lineWidth = 0.035; const r = 1 + rnd() * 4, a0 = rnd() * 6.28;
      c.beginPath(); c.arc(8 + rnd() * 52, 8 + rnd() * 44, r, a0, a0 + 0.8 + rnd() * 2.5); c.stroke(); }
    // smudges and a mug ring
    for (let i = 0; i < 16; i++) { const x = 4 + rnd() * 60, y = 4 + rnd() * 52, r = 0.8 + rnd() * 3.2, g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(0,0,255,${0.18 + rnd() * 0.25})`); g.addColorStop(1, 'rgba(0,0,255,0)'); c.globalAlpha = 1; c.fillStyle = g;
      c.save(); c.translate(x, y); c.scale(1, 0.45 + rnd() * 0.5); c.translate(-x, -y); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore(); }
    { const x = 60.5, y = 9.5; c.strokeStyle = '#00f'; c.globalAlpha = 0.32; c.lineWidth = 0.16; c.beginPath(); c.arc(x, y, 1.45, 0, Math.PI * 2); c.stroke();
      c.globalAlpha = 0.45; c.lineWidth = 0.06; c.beginPath(); c.arc(x, y, 1.5, 0.6, 3.9); c.stroke(); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    tex.needsUpdate = true;
  };
  draw();
  if (document.fonts) document.fonts.load('600 40px "Barlow Condensed"').then(draw, () => {});
  return tex;
}

export function material(U) {
  if (!KEY) return null;
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0 });
  const print = matPrint();
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uNight = U.uNight; sh.uniforms.uMatPrint = { value: print };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + HEADER)
      .replace('#include <color_fragment>', /* glsl */`#include <color_fragment>
{
  vec2 p = vWp.xz; gFpx = max(max(fwidth(vWp.x), fwidth(vWp.z)), 1e-5);
  vec3 alb = vec3(0.02);
  ${BODY[KEY]}
  diffuseColor.rgb = alb;
}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(gR, 0.3, 1.0);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = bumpN(-vViewPosition, normal, gH * smoothstep(80.0, 8.0, length(vViewPosition)), faceDirection);')
      .replace('#include <colorspace_fragment>', /* glsl */`#include <colorspace_fragment>
float far = smoothstep(60.0, 170.0, length(vWp.xz - vec2(${f((A + B) / 2)}, ${f((B - H) / 2)})));   // r3: the desk is seen further out
gl_FragColor.rgb = mix(gl_FragColor.rgb, ${srgb(PAL.desk)}, far);
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.035, 0.045, 0.07) * (0.6 + 0.4 * (1.0 - far)), uNight * 0.85);`);
  };
  mat.envMapIntensity = 0.55;                                          // less grey sheen from the sky on a dark surface
  mat.customProgramCacheKey = () => 'desk-' + KEY;
  return mat;
}

// codex: The approved scale drawings use this steel rule, drafting pencil and scalpel.
function modelDeskTools(desk) {
  const g = new THREE.Group(); g.name = 'maquette tools';
  g.position.set(-desk.position.x, desk.position.z, -desk.position.y); g.rotation.x = Math.PI / 2;   // undo the plane's turn: children in world terms
  // judges (package 03): the props floated, and the pencil threw a blocky slab in the low sun. They cast no shadow-map
  // shadow now. Each lies on a soft contact shadow of its own footprint, darkest right under it, as a thing on a mat does.
  const blur = (() => { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 32; const c = cv.getContext('2d');
    const gr = c.createLinearGradient(0, 0, 0, 32); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gr; c.fillRect(6, 0, 116, 32); const t = new THREE.CanvasTexture(cv); return t; })();
  const shadowM = new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: blur, transparent: true, opacity: .55, depthWrite: false });
  const put = (m, x, y, z, yaw, len = 0, wid = 0) => {
    m.position.set(x, y, z); m.rotation.y = yaw; m.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } }); g.add(m);
    if (len) { const sh = new THREE.Mesh(new THREE.PlaneGeometry(len * 1.06, wid * 2.4), shadowM); sh.rotation.set(-Math.PI / 2, 0, yaw); sh.position.set(x, 0.004, z); sh.renderOrder = 1; g.add(sh); }
    return m;
  };
  // the rule: brushed steel, centimetres and millimetres etched along one edge, numbers every centimetre
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 160; const c = cv.getContext('2d');
  c.fillStyle = '#8d9196'; c.fillRect(0, 0, 2048, 160);
  for (let i = 0; i < 2048; i += 2) { c.fillStyle = `rgba(255,255,255,${(0.03 + 0.05 * Math.random()).toFixed(3)})`; c.fillRect(i, 0, 1, 160); }   // the brushing
  c.fillStyle = '#1d1e20'; c.font = '600 30px "Barlow Condensed", sans-serif'; c.textAlign = 'center';
  for (let mm = 0; mm <= 300; mm++) { const x = 24 + mm * 2000 / 300, h = mm % 10 ? (mm % 5 ? 22 : 34) : 52; c.fillRect(x - 1, 0, 2, h); if (!(mm % 10) && mm) c.fillText(String(mm / 10), x, 86); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const steel = new THREE.MeshStandardMaterial({ color: 0xffffff, map: tex, metalness: 0.85, roughness: 0.38 });
  const edge = new THREE.MeshStandardMaterial({ color: 0xa4a8ad, metalness: 0.9, roughness: 0.3 });
  put(new THREE.Mesh(new THREE.BoxGeometry(31.5 * U, 0.05 * U, 2.6 * U), [edge, edge, steel, edge, edge, edge]), 8.6, 0.025 * U, 20.6, 0.12, 31.5 * U, 2.6 * U);
  // the pencil: a matt black hexagonal barrel, the cedar cut back to a cone, the graphite point
  const P = new THREE.Group(), len = 17 * U, r = 0.37 * U;
  const black = new THREE.MeshStandardMaterial({ color: 0x18181a, roughness: 0.55, metalness: 0 });
  const cedar = new THREE.MeshStandardMaterial({ color: 0xc59a6a, roughness: 0.8 }), lead = new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.4, metalness: 0.3 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 6), black); body.position.y = 0;
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * U, r * 0.98, 1.9 * U, 6), cedar); cone.position.y = len / 2 + 0.95 * U;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09 * U, 0.45 * U, 12), lead); tip.position.y = len / 2 + 1.9 * U + 0.22 * U;
  for (const m of [body, cone, tip]) P.add(m);
  P.rotation.z = Math.PI / 2; const pw = new THREE.Group(); pw.add(P);
  put(pw, 3.6, r * 0.87, 21.4, -0.5, len + 2.3 * U, 2 * r);
  // the scalpel: a flat knurled steel handle and a curved blade
  const S = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.BoxGeometry(11.5 * U, 0.35 * U, 0.8 * U), new THREE.MeshStandardMaterial({ color: 0x9da1a6, metalness: 0.9, roughness: 0.45 }));
  const bs = new THREE.Shape(); bs.moveTo(0, -0.28 * U); bs.lineTo(3.6 * U, -0.28 * U); bs.quadraticCurveTo(4.3 * U, -0.1 * U, 4.2 * U, 0.35 * U); bs.lineTo(0, 0.28 * U); bs.closePath();
  const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.04 * U, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: 0xd9dde2, metalness: 1, roughness: 0.18 }));
  blade.rotation.x = -Math.PI / 2; blade.position.set(5.75 * U, 0, 0);
  for (const m of [handle, blade]) S.add(m);
  put(S, 12.6, 0.175 * U, 21.2, 0.95, 15.5 * U, 0.8 * U);
  return g;
}

// codex: These tools use centimetres in their own groups. Each footprint follows the edge that touches the mat.
export function props(desk) {
  const tools = new THREE.Group();
  tools.name = 'opening tools';
  tools.position.set(-desk.position.x, desk.position.z, 0);
  tools.rotation.x = Math.PI / 2;
  // codex: The renderer selects the opening or drawing kit before making its list of visible objects.
  const views = new THREE.LOD();
  views.name = 'desk props';
  const model = modelDeskTools(desk);
  const hero = document.getElementById('hero');
  views.addLevel(tools, 0);
  views.addLevel(model, Infinity);
  views.update = () => {
    const opening = hero.style.visibility !== 'hidden';
    tools.visible = opening;
    model.visible = !opening;
  };
  views.update();
  desk.add(views);

  function place(name, x, z, yaw) {
    const group = new THREE.Group();
    group.name = name;
    group.position.set(x, 0, z);
    group.rotation.y = yaw;
    group.scale.setScalar(U);
    tools.add(group);
    return group;
  }
  function texture(width, height, paint, color = true) {
    const cv = document.createElement('canvas');
    cv.width = width; cv.height = height;
    paint(cv.getContext('2d'), width, height);
    const t = new THREE.CanvasTexture(cv);
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  function rounded(left, bottom, right, top, radii) {
    const shape = new THREE.Shape(), [bl, br, tr, tl] = radii;
    shape.moveTo(left + bl, bottom); shape.lineTo(right - br, bottom);
    shape.quadraticCurveTo(right, bottom, right, bottom + br); shape.lineTo(right, top - tr);
    shape.quadraticCurveTo(right, top, right - tr, top); shape.lineTo(left + tl, top);
    shape.quadraticCurveTo(left, top, left, top - tl); shape.lineTo(left, bottom + bl);
    shape.quadraticCurveTo(left, bottom, left + bl, bottom);
    return shape;
  }
  function plate(group, shape, y, thickness, bevel, surfaces) {
    const g = new THREE.ExtrudeGeometry(shape, { depth: thickness - 2 * bevel, curveSegments: 8,
      bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
    g.computeBoundingBox();
    const box = g.boundingBox, p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - box.min.x) / (box.max.x - box.min.x), (p.getY(i) - box.min.y) / (box.max.y - box.min.y));
    g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, surfaces);
    m.position.y = y + bevel; m.receiveShadow = true; group.add(m);
    return m;
  }
  function footprint(group, shape, alpha, spread) {
    const pts = shape.getPoints(20), box = new THREE.Box2().setFromPoints(pts);
    const width = box.max.x - box.min.x + 4 * spread, height = box.max.y - box.min.y + 4 * spread;
    const pixels = 384 / Math.max(width, height);
    const map = texture(Math.ceil(width * pixels), Math.ceil(height * pixels), c => {
      c.scale(pixels, pixels); c.translate(-box.min.x + 2 * spread, box.max.y + 2 * spread); c.scale(1, -1);
      c.filter = 'blur(' + Math.max(1, spread * pixels * 0.63) + 'px)';
      for (const ring of [pts, ...shape.holes.map(h => h.getPoints(20))]) {
        c.moveTo(ring[0].x, ring[0].y);
        for (const p of ring.slice(1)) c.lineTo(p.x, p.y);
        c.closePath();
      }
      c.fillStyle = '#fff'; c.fill('evenodd');
    }, false);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({ color: 0x000000, map, transparent: true, opacity: alpha, depthWrite: false, toneMapped: false }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set((box.min.x + box.max.x) / 2, 0.008, -(box.min.y + box.max.y) / 2);
    mesh.renderOrder = 1;
    // codex: The mat supplies depth through this soft contact, including the clear middle of the square.
    mesh.customDepthMaterial = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    group.add(mesh);
  }
  function graduations(c, count, ink) {
    c.fillStyle = ink; c.textAlign = 'center'; c.font = '600 0.44px "Barlow Condensed", sans-serif';
    for (let mm = 0; mm <= count; mm++) {
      const x = mm / 10, h = mm % 10 === 0 ? 0.77 : mm % 5 === 0 ? 0.54 : 0.31;
      c.fillRect(x - 0.017, 0, 0.034, h);
      if (mm && mm % 10 === 0) c.fillText(String(mm / 10), x, 1.28);
    }
  }

  const ruler = place('Steel rule', 8.6, 20.6, 0.12);
  const ruleOutline = rounded(-15.8, -1.33, 15.8, 1.33, [0.19, 0.56, 0.56, 0.19]);
  const hole = new THREE.Path(); hole.absarc(15.02, 0, 0.31, 0, Math.PI * 2, true);
  ruleOutline.holes.push(hole);
  footprint(ruler, ruleOutline, 0.43, 0.22);
  const cork = new THREE.MeshStandardMaterial({ color: 0x896348, roughness: 0.99 });
  const backing = rounded(-15.56, -1.15, 15.56, 1.15, [0.18, 0.46, 0.46, 0.18]);
  backing.holes.push(hole);
  plate(ruler, backing, 0.01, 0.10, 0.018, cork);
  const markings = texture(2048, 176, (c, w, h) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, w, h);
    c.scale(w / 31.6, h / 2.66); c.translate(0.35, 0);
    graduations(c, 300, '#282b2a');
    c.font = '600 0.35px "Barlow Condensed", sans-serif'; c.fillText('mm', 0.5, 2.17);
  });
  const brush = texture(256, 128, (c, w, h) => {
    for (let row = 0; row < h; row++) {
      const v = Math.round(149 + 28 * Math.sin(row * 9.17) + 23 * Math.cos(row * 2.37));
      c.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; c.fillRect(0, row, w, 1);
    }
  }, false);
  const edge = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.56, 0.57, 0.58), metalness: 1, roughness: 0.20 });
  const brushed = new THREE.MeshStandardMaterial({ color: edge.color, metalness: 1, roughness: 0.54, roughnessMap: brush, map: markings });
  // codex: The bright folded sheet reflects across one end of the steel. Its reflection moves with the eye.
  brushed.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRuleWorld;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvRuleWorld = (modelMatrix * vec4(transformed,1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRuleWorld;')
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
        vec3 ray = reflect(normalize(vRuleWorld-cameraPosition), inverseTransformDirection(normal,viewMatrix));
        float along = (${f(A)}-vRuleWorld.x)/max(0.001,ray.x);
        vec2 hit = vRuleWorld.zy + max(0.0,along)*ray.zy;
        vec2 d = min(hit,vec2(${f(B)},${f(H)})-hit);
        float sheet = smoothstep(-1.8,1.8,min(d.x,d.y))*step(0.0,along)*step(0.001,ray.x);
        radiance *= mix(vec3(0.33,0.38,0.42),vec3(1.11,1.06,0.96),sheet);`);
  };
  brushed.customProgramCacheKey = () => 'drafting-rule-reflection';
  plate(ruler, ruleOutline, 0.11, 0.12, 0.033, [brushed, edge]);

  const pencil = place('Drafting pencil', 1.7, 21.2, -0.40);
  const radius = 0.37, axle = radius * Math.cos(Math.PI / 6);
  const lacquer = new THREE.MeshStandardMaterial({ color: 0x273733, roughness: 0.26 });
  const cedar = new THREE.MeshStandardMaterial({ color: 0xc7a17b, vertexColors: true, roughness: 0.77 });
  const lead = new THREE.MeshStandardMaterial({ color: 0x343536, metalness: 0.36, roughness: 0.32 });
  const band = new THREE.MeshStandardMaterial({ color: 0xd9bd82, metalness: 0.32, roughness: 0.38 });
  const end = new THREE.MeshStandardMaterial({ color: 0x963e30, roughness: 0.30 });
  // codex: Halfway across each flat, the knife travels farther under the lacquer and leaves its own cedar plane.
  function pencilRing(x, r, knife = false) {
    return Array.from({ length: 12 }, (_, i) => {
      const side = Math.floor(i / 2), a = (side + 0.5) * Math.PI / 3, b = a + Math.PI / 3, k = (i % 2) / 2;
      return [x + (knife ? 0.09 * Math.sin(side * 2.6) + (i % 2) * 0.43 : 0),
        axle + r * ((1 - k) * Math.cos(a) + k * Math.cos(b)), r * ((1 - k) * Math.sin(a) + k * Math.sin(b))];
    });
  }
  function between(from, to, material) {
    const vertices = [], tones = [];
    for (let i = 0; i < from.length; i++) {
      const j = (i + 1) % from.length, v = 0.90 + 0.095 * Math.sin(i * 4.1);
      for (const p of [from[i], from[j], to[i], from[j], to[j], to[i]]) { vertices.push(...p); tones.push(v, v, v); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    if (material === cedar) geo.setAttribute('color', new THREE.Float32BufferAttribute(tones, 3));
    geo.computeVertexNormals(); pencil.add(new THREE.Mesh(geo, material));
  }
  const cut = pencilRing(-8.1, radius, true);
  between(pencilRing(-10.18, 0), pencilRing(-9.69, 0.095), lead);
  between(pencilRing(-9.69, 0.095), cut, cedar);
  between(cut, pencilRing(7.40, radius), lacquer);
  between(pencilRing(7.40, radius), pencilRing(7.63, radius), band);
  between(pencilRing(7.63, radius), pencilRing(8.23, radius), end);
  between(pencilRing(8.23, radius), pencilRing(8.32, radius * 0.81), end);
  between(pencilRing(8.32, radius * 0.81), pencilRing(8.34, 0), end);
  footprint(pencil, rounded(-10.1, -0.30, 8.3, 0.30, [0.27, 0.08, 0.08, 0.27]), 0.55, 0.29);

  const square = place('Acrylic set square', 8.05, 27.25, 0.91), leg = 21;
  const outline = new THREE.Shape();
  outline.moveTo(0, 0); outline.lineTo(leg, 0); outline.lineTo(0, leg); outline.closePath();
  const opening = new THREE.Path();
  opening.moveTo(2.65, 2.65); opening.lineTo(2.65, 15.3); opening.lineTo(15.3, 2.65); opening.closePath();
  outline.holes.push(opening);
  footprint(square, outline, 0.20, 0.26);
  const printed = texture(768, 768, (c, w) => {
    c.scale(w / leg, w / leg); c.translate(0, leg); c.rotate(-Math.PI / 2);
    c.save(); c.translate(0.45, 0); graduations(c, 190, '#a5b0a8'); c.restore();
    c.translate(0, 0.45); c.scale(-1, 1); c.rotate(Math.PI / 2); graduations(c, 190, '#a5b0a8');
  });
  const rim = new THREE.MeshStandardMaterial({ color: 0x8caaa0, metalness: 0, roughness: 0.17,
    transparent: true, opacity: 0.62, depthWrite: false });
  const acrylic = KEY === 'mat' ? desk.material.clone() : rim.clone();
  acrylic.onBeforeCompile = (sh, renderer) => {
    if (KEY === 'mat') {
      desk.material.onBeforeCompile(sh, renderer);
      // codex: Refract into the same procedural mat through 3 mm of acrylic. This also preserves the scratches under it.
      sh.fragmentShader = sh.fragmentShader.replace('vec2 p = vWp.xz;', `vec3 through = refract(normalize(vWp-cameraPosition), vec3(0,1,0), 1.0/1.49);
        vec2 p = vWp.xz + through.xz * (${f(0.30 * U)}/max(0.15,-through.y));`)
        .replace('diffuseColor.rgb = alb;', 'diffuseColor.rgb = alb * vec3(0.82,0.94,0.92) + vec3(0.004,0.008,0.007); gH = 0.0; gR = 0.32;');
    } else sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a = 0.19;');
    sh.uniforms.uToolScale = { value: printed };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vToolUV;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvToolUV = uv;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uToolScale; varying vec2 vToolUV;')
      .replace('#include <alphamap_fragment>', `#include <alphamap_fragment>
        vec4 printInk = texture2D(uToolScale,vToolUV);
        diffuseColor.rgb = mix(diffuseColor.rgb, printInk.rgb, printInk.a);
        diffuseColor.a = max(diffuseColor.a, printInk.a);`);
  };
  acrylic.customProgramCacheKey = () => 'square-acrylic-' + KEY;
  const triangle = plate(square, outline, 0.013, 0.30, 0.052, [acrylic, rim]);
  triangle.renderOrder = 2;

  const eraser = place('Sleeved eraser', 15.6, 21.50, 0.29);
  const rubberShape = rounded(-3, -1.02, 3, 1.02, [0.46, 0.18, 0.15, 0.74]);
  const rubber = new THREE.MeshStandardMaterial({ color: 0xe9e3cf, roughness: 0.96 });
  footprint(eraser, rubberShape, 0.45, 0.26);
  plate(eraser, rubberShape, 0, 0.94, 0.12, rubber);
  const sleeveShape = rounded(-0.78, -1.06, 2.75, 1.06, [0.08, 0.08, 0.08, 0.08]);
  const paper = new THREE.MeshStandardMaterial({ color: 0x455b5a, roughness: 0.84 });
  const wrap = new THREE.MeshStandardMaterial({ roughness: 0.85, map: texture(240, 120, (c,w,h) => {
    c.fillStyle='#455b5a'; c.fillRect(0,0,w,h);
    c.fillStyle='#d3c7a4'; c.fillRect(16,0,4,h); c.fillRect(24,0,2,h);
    c.font='600 19px "Barlow Condensed", sans-serif'; c.fillText('DOUX',45,69);
  }) });
  plate(eraser, sleeveShape, 0.005, 1.02, 0.09, [wrap, paper]);
  const crumbGeo = new THREE.IcosahedronGeometry(1,0);
  const crumbs = new THREE.InstancedMesh(crumbGeo, rubber, 4);
  const obj = new THREE.Object3D();
  for (const [i, crumb] of [[-3.35,1.15,0.12],[-3.84,1.46,0.09],[-2.67,1.72,0.13],[-4.05,0.89,0.07]].entries()) {
    const [x,z,r] = crumb; obj.position.set(x,r*0.5,z); obj.scale.set(r*1.6,r*0.6,r);
    obj.rotation.y = 1.7*i; obj.updateMatrix(); crumbs.setMatrixAt(i,obj.matrix);
  }
  eraser.add(crumbs);
  // codex: Slide the same full-sized kit into the narrow strip of mat below the folded sheet on a phone.
  const portrait = matchMedia('(max-width: 759px), (max-aspect-ratio: 4/5)');
  function frameTools() {
    tools.position.x = -desk.position.x + (portrait.matches ? -9.5 : 0);
    tools.position.y = desk.position.z + (portrait.matches ? 2.3 : 0);
  }
  portrait.addEventListener('change', frameTools); frameTools();
  return views;
}

// Porch furniture and the small things on the decks, shared by the 50 (house.js) and the 30 and 80 (cabins.js)
// (Sam, Nov 23: "make sure the chairs are well placed... don't make polygon furniture, create something nice").
// Every builder returns parts in the caller's local frame: { g, kind, tint, smooth }. The caller turns, moves and adds
// them with its own add/prop. K is passed in so this file needs nothing from either builder.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const rbox = (x0, x1, y0, y1, z0, z1, r = 0.02, seg = 3) => { const g = new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, seg, Math.min(r, (x1 - x0) / 2.01, (y1 - y0) / 2.01, (z1 - z0) / 2.01)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };
const cyl = (cx, cz, r, y0, y1, seg = 24, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, y1 - y0, seg); g.translate(cx, (y0 + y1) / 2, cz); return g; };
// a straight member of rounded square section from a to b (x, y, z), w across, d deep
export function member(a, b, w, d, r = 0.008) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), len = A.distanceTo(B);
  const g = new RoundedBoxGeometry(w, len, d, 2, Math.min(r, w / 2.01, d / 2.01));
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  g.applyQuaternion(q); const m = A.clone().add(B).multiplyScalar(0.5); g.translate(m.x, m.y, m.z); return g;
}
// a thick curved sheet across x (x0..x1) following a polyline in (z, y), t thick; for slings and backs
function sling(pts, x0, x1, t) {
  const top = [], bot = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)];
    const dz = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dz, dy) || 1, nz = -dy / l * t, ny = dz / l * t;
    top.push([p[0], p[1]]); bot.push([p[0] + nz, p[1] + ny]);
  }
  const shape = new THREE.Shape(); [...top, ...bot.reverse()].forEach(([z, y], i) => (i ? shape.lineTo(-z, y) : shape.moveTo(-z, y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: x1 - x0, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 4 });
  g.rotateY(Math.PI / 2); g.translate(x0, 0, 0);
  return g;
}
// codex: A single sheepskin follows the seat and back along the leather sling's own profile.
function fittedFleece(profile, cx, seed) {
  const vertices = [], indices = [];
  const segments = profile.length - 1, sides = 32;
  const start = 0.042, end = 0.946;
  const sections = [start, start + 0.003];
  // codex: Include every leather bend so the underside stays supported between sections.
  for (let i = 1; i < segments * 3; i++) {
    const t = i / (segments * 3);
    if (t > sections[sections.length - 1] && t < end - 0.003) sections.push(t);
  }
  sections.push(end - 0.003, end);

  for (let row = 0; row < sections.length; row++) {
    const t = sections[row], along = (t - start) / (end - start);
    const segment = Math.min(Math.floor(t * segments), segments - 1);
    const [za, ya] = profile[segment], [zb, yb] = profile[segment + 1];
    const f = t * segments - segment;
    const z = za + (zb - za) * f, leatherY = ya + (yb - ya) * f;
    const slopeFactor = Math.hypot(1, (yb - ya) / (zb - za));
    const roundEnd = Math.pow(Math.max(0, 4 * along * (1 - along)), 0.31);
    const taper = 0.233 - 0.032 * along + 0.014 * Math.cos(11 * along - 1.0);
    const centreX = cx + 0.007 * Math.sin(5 * along + seed);
    const contactY = leatherY + 0.0075 * slopeFactor;
    if (row === 0 || row === sections.length - 1) {
      vertices.push(centreX, contactY, z);
      continue;
    }
    for (let j = 0; j < sides; j++) {
      const angle = j * 2 * Math.PI / sides;
      const across = Math.cos(angle), height = Math.sin(angle);
      // r16: a hide's outline, the four leg lobes out at the sides near each end (it read as a puffy tube)
      const l1 = (along - 0.14) / 0.055, l2 = (along - 0.86) / 0.055, lobe = 0.034 * (Math.exp(-l1 * l1) + Math.exp(-l2 * l2)) * Math.abs(across) ** 3;
      const edge = 0.012 * Math.sin(23 * along + across * 1.7 + seed)
                 + 0.005 * Math.sin(57 * along - across * 2.3 + seed) + lobe;
      const x = centreX + across * roundEnd * (taper + edge);
      const pile = 0.016 + 0.004 * Math.cos(9 * along + across * 5 + seed)
                         + 0.0025 * Math.sin(22 * along - across * 7);
      const thickness = roundEnd * (0.003 * (1 + height) + pile * Math.max(0, height));
      vertices.push(x, contactY + slopeFactor * thickness, z);
    }
  }

  const lastRing = 1 + (sections.length - 3) * sides;
  const backTip = vertices.length / 3 - 1;
  for (let j = 0; j < sides; j++) {
    const next = (j + 1) % sides;
    indices.push(0, 1 + j, 1 + next);
    for (let ring = 1; ring < lastRing; ring += sides) {
      indices.push(ring + j, ring + sides + j, ring + next,
        ring + next, ring + sides + j, ring + sides + next);
    }
    indices.push(lastRing + j, backTip, lastRing + next);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// r16: a wool throw folded double and laid over the chair (both judges: the sheepskin indoors read as a white sack with
// smudges, at the walk's last stop). It lies on the seat by the back, follows the sling up, wraps the top rail and hangs
// behind it, with soft folds that deepen as it falls. After the 3d-cloth-material skill: the folds move the whole
// thickness so the cloth never thins, every edge has thickness, the weave stays in the shader's material metres.
// pts is the sling's top line in (z, y), as lounge() builds it. Returns one closed slab.
function throwOver(pts, cx, cz, y0, o = {}) {
  const half = (o.t ?? 0.014) / 2, lift = 0.012 + half + 0.003, x0 = cx - (o.w0 ?? 0.21), x1 = cx + (o.w1 ?? 0.18), seed = o.seed ?? 1.3;
  const N = pts.length - 1;
  const at = (t) => { const f = Math.min(Math.max(t, 0), 1) * N, i = Math.min(Math.floor(f), N - 1), u = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
  const nrm = (t) => { const a = at(t - 0.01), b = at(t + 0.01), dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy) || 1; return [dy / l, -dz / l]; };
  const path = [];   // [z, y, part] part 0 on the sling, 1 round the rail, 2 hanging (u 0..1)
  for (let k = 0; k <= 44; k++) { const t = 0.4 + 0.57 * k / 44, p = at(t), n = nrm(t); path.push([p[0] + n[0] * lift, p[1] + n[1] * lift, 0, 0]); }
  const C = [cz - 0.49, y0 + 0.7], last = path[path.length - 1], R = Math.hypot(last[0] - C[0], last[1] - C[1]), a0 = Math.atan2(last[1] - C[1], last[0] - C[0]), a1 = Math.PI * 1.06;
  for (let k = 1; k <= 18; k++) { const a = a0 + (a1 - a0) * k / 18; path.push([C[0] + R * Math.cos(a), C[1] + R * Math.sin(a), 1, 0]); }
  const h0 = path[path.length - 1];
  for (let k = 1; k <= 24; k++) { const u = k / 24; path.push([h0[0] - 0.04 * u * u, h0[1] - (o.hang ?? 0.3) * u, 2, u]); }
  // the normal of the path at each sample, pointing away from the chair
  const NZ = path.map((p, i) => { const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy) || 1; return [dy / l, -dz / l]; });
  const Nx = 40, S = path.length, pos = [], idx = [];
  const fold = (i, x) => {
    const [, , part, u] = path[i], s = (x - x0) / (x1 - x0);
    // r16: on the front the wool lies almost flat, a long soft swell or two (deep folds there shaded as stripes); the folds
    // gather where it hangs behind the back
    // folded double, its cross-section rounds a little to the middle, and one soft crease runs across it on the slant
    const round = 0.0035 * (1 - Math.pow(2 * s - 1, 4)), slant = i / S - 0.62 * s - 0.05, crease = 0.0026 * Math.exp(-slant * slant / 0.0018);
    if (part !== 2) return round + (part === 1 ? 0 : crease) + (part === 1 ? 0.0006 : 0.0012) * (1 + Math.sin(2 * Math.PI * (s * 1.3 + 0.08 * Math.sin(i * 0.07 + seed)) + seed));
    const amp = 0.003 + 0.018 * u * u, keep = round * (1 - u);
    const w = Math.sin(2 * Math.PI * (s * 3.1 + 0.12 * Math.sin(i * 0.11 + seed)) + seed) + 0.4 * Math.sin(2 * Math.PI * s * 6.3 + 2.0 * seed);
    return keep + amp * w;
  };
  const put = (i, j, side) => {
    const x = x0 + (x1 - x0) * j / Nx, [z, y, part, u] = path[i], n = NZ[i], d = fold(i, x) + side * half;
    const corner = part === 2 ? 0.012 * u * u * Math.sin(Math.PI * (j / Nx)) : 0;   // the hem curls in a little at the bottom
    pos.push(x, y + n[1] * d + corner, z + n[0] * d);
  };
  for (const side of [1, -1]) for (let i = 0; i < S; i++) for (let j = 0; j <= Nx; j++) put(i, j, side);
  const top = (i, j) => i * (Nx + 1) + j, bot = (i, j) => S * (Nx + 1) + i * (Nx + 1) + j;
  for (let i = 0; i < S - 1; i++) for (let j = 0; j < Nx; j++) {
    const a = top(i, j), b = top(i + 1, j), c = top(i, j + 1), d = top(i + 1, j + 1);
    idx.push(a, c, b, c, d, b);
    const A = bot(i, j), B = bot(i + 1, j), Cc = bot(i, j + 1), D = bot(i + 1, j + 1);
    idx.push(A, B, Cc, Cc, B, D);
  }
  for (let i = 0; i < S - 1; i++) {   // the two long edges, turned under (they have thickness)
    idx.push(top(i, 0), top(i + 1, 0), bot(i, 0), top(i + 1, 0), bot(i + 1, 0), bot(i, 0));
    idx.push(top(i, Nx), bot(i, Nx), top(i + 1, Nx), top(i + 1, Nx), bot(i, Nx), bot(i + 1, Nx));
  }
  for (let j = 0; j < Nx; j++) {      // the two ends
    idx.push(top(0, j), bot(0, j), top(0, j + 1), top(0, j + 1), bot(0, j), bot(0, j + 1));
    idx.push(top(S - 1, j), top(S - 1, j + 1), bot(S - 1, j), top(S - 1, j + 1), bot(S - 1, j + 1), bot(S - 1, j));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// codex: A closed sheet keeps the returned canvas and wool edges solid when the eye passes the chair.
function upholsteredSheet(across, along, sample) {
  const pos = [], indices = [], stride = across + 1, face = stride * (along + 1);
  for (const back of [false, true]) for (let i=0; i<=along; i++) for (let j=0; j<=across; j++) {
    pos.push(...sample(j/across, i/along, back));
  }
  for (let i=0; i<along; i++) for (let j=0; j<across; j++) {
    const a=i*stride+j, b=a+1, c=a+stride, d=c+1;
    indices.push(a,b,c,b,d,c,a+face,c+face,b+face,b+face,c+face,d+face);
  }
  const seam=(a,b)=>indices.push(a,a+face,b,a+face,b+face,b);
  for (let j=0; j<across; j++) { seam(j,j+1); seam(along*stride+j+1,along*stride+j); }
  for (let i=0; i<along; i++) {
    seam((i+1)*stride,i*stride);
    seam(i*stride+across,(i+1)*stride+across);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setIndex(indices); g.computeVertexNormals();
  return g;
}

// codex: A low oak safari frame carries a continuous waxed sling on its front and back rails.
function walkingLounge(K, cx, y0, cz, blanket) {
  const parts=[];
  const put=(g,kind,tint)=>parts.push({g,kind,tint,smooth:true});
  const end=(p)=>[cx+p[0],y0+p[1],cz+p[2]];
  const beam=(a,b,w,d,kind=K.OAKY)=>put(member(end(a),end(b),w,d,0.006),kind,0xc0c3b6);
  for (const x of [-0.313,0.313]) {
    beam([x,0,0.303],[x,0.535,0.260],0.033,0.039);
    beam([x,0,-0.346],[x,0.747,-0.510],0.037,0.043);
    beam([x,0.194,0.288],[x,0.202,-0.389],0.026,0.032,K.OAKZ);
    beam([x,0.520,0.323],[x,0.526,-0.471],0.061,0.025,K.OAKZ);
    // codex: The exposed ends of the drawbored pins show where the arm and stretcher enter each post.
    for (const [y,z] of [[0.517,0.261],[0.525,-0.462],[0.196,0.287],[0.201,-0.390]]) {
      const pin = new THREE.CylinderGeometry(0.0058,0.0058,0.004,10);
      pin.rotateZ(Math.PI/2).translate(cx+x+Math.sign(x)*(y>0.5?0.030:0.017),y0+y,cz+z);
      put(pin,K.OAK,0x899183);
    }
  }
  beam([-0.316,0.325,0.285],[0.316,0.325,0.285],0.031,0.04,K.OAK);
  beam([-0.316,0.719,-0.503],[0.316,0.719,-0.503],0.036,0.037,K.OAK);
  beam([-0.316,0.17,-0.384],[0.316,0.17,-0.384],0.027,0.028,K.OAK);
  const seat=x=>Math.max(0,Math.min(1,x));
  const curve=t=>{
    const u=seat((t-0.42)/0.58);
    return 0.345-0.078*Math.sin(Math.PI*seat(t/0.79))+0.397*u*u*(3-2*u);
  };
  const surface=(x,t,lift)=>{
    const s=seat(t), cross=x/0.287;
    const sag=0.032*(1-cross*cross)*Math.sin(Math.PI*s);
    const rise=(curve(Math.min(1,s+0.001))-curve(Math.max(0,s-0.001)))/
      ((Math.min(1,s+0.001)-Math.max(0,s-0.001))*0.794)
      -0.032*(1-cross*cross)*Math.PI*Math.cos(Math.PI*s)/0.794;
    const up=1/Math.hypot(1,rise);
    return [cx+x,y0+curve(s)-sag+up*lift,cz+0.291-0.794*s+rise*up*lift];
  };
  const canvas=upholsteredSheet(12,36,(u,t,back)=>surface((2*u-1)*0.287,t,back?-0.010:0));
  put(canvas,K.FABRIC,0x706448);

  // codex: The gathered fleece follows the very same saddle, with two shoulder lobes, a narrow waist,
  // and a broken pile edge. The darker underwool sits directly on the canvas.
  const seed=cx*1.21;
  const skinSurface=(u,t,back)=>{
    const a=2*u-1, edge=Math.abs(a), cap=Math.pow(Math.max(0,Math.sin(Math.PI*t)),0.34);
    const lobe=(mid,width)=>Math.exp(-(((t-mid)/width)**2));
    const width=0.008+cap*(0.153+0.105*lobe(0.16,0.09)+0.102*lobe(0.80,0.105)+0.031*lobe(0.48,0.24)
      +0.016*Math.sin(t*33+a*1.6+seed)+0.011*Math.sin(t*89+seed-a*2.7));
    const x=a*width+0.014*Math.sin(t*5.3+seed);
    const pile=(0.018+0.015*(1-edge*edge)+0.006*Math.sin(x*46+t*28+seed)
      +0.004*Math.sin(x*65-t*73+0.8*Math.sin(t*26)))*cap;
    return surface(x,0.014+0.959*t,back?0.0012:0.007+pile);
  };
  put(upholsteredSheet(24,48,skinSurface),K.FABRIC,[4.4,0,0]);

  // codex: Broad locks of wool break the edge where the sheepskin meets the canvas.
  // The tip of each lock turns back to the saddle so the loose pile settles on the seat.
  const wool=[], faces=[];
  const variation=n=>{
    const h=Math.sin(n*37.17+seed)*4157.39;
    return h-Math.floor(h);
  };
  for (const side of [-1,1]) for (let i=0; i<89; i++) {
    const n=i+(side+1)*47, v=variation(n+0.632);
    const t=0.041+0.917*(i+0.68*v)/89;
    const spread=0.0038+0.0039*variation(n+2.01);
    const inward=0.006+0.011*v;
    const u=side<0?inward:1-inward;
    const a=skinSurface(u,t-spread,false), b=skinSurface(u,t+spread,false);
    const lip=skinSurface(side<0?0:1,t,false);
    const curl=0.005+0.012*variation(n+7.81);
    const lean=(variation(n+5.2)-0.5)*0.014;
    const tip=surface(lip[0]-cx+side*curl,0.014+0.959*t+lean,0.0017+0.002*v);
    const crest=[0.63*lip[0]+0.37*tip[0],0.63*lip[1]+0.37*tip[1]+0.0008,0.63*lip[2]+0.37*tip[2]];
    const under=skinSurface(side<0?0.003:0.997,t,true);
    const base=wool.length/3;
    wool.push(...a,...b,...crest,...tip,...under);
    const tri=side>0?[0,2,1,0,3,2,2,3,1,0,4,3,3,4,1,0,1,4]
      :[0,1,2,0,2,3,2,1,3,0,3,4,3,1,4,0,4,1];
    for (const k of tri) faces.push(base+k);
  }
  const fleeceEdge=new THREE.BufferGeometry();
  fleeceEdge.setAttribute('position',new THREE.Float32BufferAttribute(wool,3));
  fleeceEdge.setIndex(faces); fleeceEdge.computeVertexNormals();
  put(fleeceEdge,K.FABRIC,[4.4,0,0]);

  if (blanket) {
    // codex: A doubled moss-wool throw rolls over the near arm and hangs clear of the sling.
    const throwSheet=upholsteredSheet(23,16,(u,v,back)=>{
      const turn=Math.max(0,Math.min(1,(u-0.57)/0.23));
      const theta=Math.PI*turn/2, hang=Math.max(0,(u-0.8)/0.2);
      const folds=Math.sin(v*15+0.65*Math.sin(u*6))+0.35*Math.sin(v*27);
      const rip=0.0018*(1.35+folds)+0.012*hang*folds;
      const thickness=back?0.007:0;
      const x=0.284 + 0.050*Math.min(1,u/0.57) + 0.017*Math.sin(theta)+(rip-thickness)*Math.sin(theta);
      const z=0.155-0.37*v+0.006*Math.sin(u*7+v*3);
      const armTop=0.5325+0.006*(0.323-z)/0.794;
      const y=armTop+0.0075-0.017*(1-Math.cos(theta))-hang*(0.155+0.012*Math.sin(v*8))+(rip-thickness)*Math.cos(theta);
      return [cx+x,y0+y,cz+z];
    });
    put(throwSheet,K.FABRIC,0x737d6f);
  }
  return parts;
}

// A Nordic safari lounge chair: an oak frame with rounded edges, a cognac leather sling, a sheepskin over it.
// Faces +z (the sitter looks towards +z). Seat height ~0.36 above y0.
export function lounge(K, cx, y0, cz, o = {}) {
  if (o.walk) return walkingLounge(K,cx,y0,cz,o.blanket);
  const out = [], oak = (g) => out.push({ g, kind: K.OAK, tint: 0xd8b88c, smooth: true }), leather = o.leather ?? 0x7b4a2c;
  for (const dx of [-0.31, 0.31]) {
    const x = cx + dx;
    oak(member([x, y0, cz + 0.3], [x, y0 + 0.52, cz + 0.26], 0.042, 0.042));            // front leg up to the arm
    oak(member([x, y0, cz - 0.36], [x, y0 + 0.74, cz - 0.5], 0.042, 0.042));            // back leg, raked, carries the back
    oak(member([x, y0 + 0.2, cz + 0.29], [x, y0 + 0.2, cz - 0.39], 0.034, 0.03));       // side rail
    oak(rbox(x - 0.04, x + 0.04, y0 + 0.515, y0 + 0.545, cz - 0.34, cz + 0.36, 0.012)); // flat arm, rounded
  }
  oak(member([cx - 0.31, y0 + 0.25, cz + 0.28], [cx + 0.31, y0 + 0.25, cz + 0.28], 0.034, 0.034));   // front stretcher
  oak(member([cx - 0.31, y0 + 0.7, cz - 0.49], [cx + 0.31, y0 + 0.7, cz - 0.49], 0.03, 0.03));       // top of the back
  // the sling: hangs from the front stretcher, dips under the seat, rises to the top of the back
  const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; const z = cz + 0.28 - t * 0.77, y = y0 + 0.34 - 0.07 * Math.sin(Math.PI * Math.min(t * 1.6, 1)) + Math.max(0, t - 0.55) * 0.82; pts.push([z, y]); }
  out.push({ g: sling(pts, cx - 0.28, cx + 0.28, 0.012), kind: K.FABRIC, tint: leather, smooth: true });
  if (o.throw) out.push({ g: throwOver(pts, cx, cz, y0, { seed: cx * 1.7 + cz }), kind: K.FABRIC, tint: o.throw, smooth: true });
  else if (o.skin !== false) {
    const hide = fittedFleece(pts, cx, cx * 3.1 + cz * 2.3);
    out.push({ g: hide, kind: K.FABRIC, tint: 0xdcd0bb, smooth: true });   // r16: a warmer cream, so the hide's shading shows (it read as a flat white cut-out)
  }
  if (o.blanket) out.push({ g: rbox(cx + 0.27, cx + 0.36, y0 + 0.4, y0 + 0.57, cz - 0.24, cz + 0.22, 0.03), kind: K.FABRIC, tint: 0x8c5638, smooth: true });
  return out;
}
// a larch stump for a side table, the sawn top pale with rings; optional lantern and two enamel mugs on it
export function stump(K, cx, y0, cz, o = {}) {
  const out = [], h = o.h ?? 0.44, r = o.r ?? 0.2;
  if (o.pith) {
    // codex: The section is slightly oval. Its bark ridges continue from the foot to the newly sawn face.
    const profile=[[0,0],[r*1.025,0],[r*1.025,0.018],[r*0.970,h*0.48],[r*0.99,h-0.018],
      [r*0.98,h+0.002],[r*0.945,h+0.006],[0,h+0.006]];
    const g=new THREE.LatheGeometry(profile.map(([rad,y])=>new THREE.Vector2(rad,y)),69);
    const pos=g.attributes.position;
    for(let i=0;i<pos.count;i++) {
      const x=pos.getX(i), z=pos.getZ(i), a=Math.atan2(z,x), y=pos.getY(i)/h;
      const ridge=1+0.027*Math.sin(7*a+0.34*y)+0.016*Math.sin(21*a-0.26*y)+0.027*Math.sin(3*a);
      pos.setXYZ(i,x*ridge,y*h,z*ridge*0.966);
    }
    g.computeVertexNormals(); g.translate(cx,y0,cz);
    out.push({g,kind:K.OAKY,tint:[4.41,...o.pith],smooth:true});
  } else {
    out.push({ g: cyl(cx, cz, r, y0, y0 + h, 26, r * 1.06), kind: K.OAKY, tint: 0x5a4434, smooth: true });
  out.push({ g: cyl(cx, cz, r * 0.97, y0 + h - 0.002, y0 + h + 0.006, 26), kind: K.OAK, tint: 0xe9d4b2, smooth: true });
  }
  const top = y0+h+0.006;
  const turned = (x,z,profile,sides) => {
    const geometry=new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),sides);
    if (profile[0][0]===0 || profile[profile.length-1][0]===0) {
      // The two lathe poles meet at a single point. Keep only the triangle with area in each sector.
      const keep=[],index=geometry.index.array,ring=profile.length;
      for (let i=0;i<index.length;i+=3) {
        const poles=Number(profile[index[i]%ring][0]===0)+Number(profile[index[i+1]%ring][0]===0)+Number(profile[index[i+2]%ring][0]===0);
        if (poles<2) keep.push(index[i],index[i+1],index[i+2]);
      }
      geometry.setIndex(keep);
    }
    return geometry.translate(x,top,z);
  };
  const wire = (points,radius,steps=12) => new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),steps,radius,5,false);
  const put = (g,kind,tint) => out.push({g,kind,tint,smooth:true});
  if (o.lantern) {
    // codex: A pear-shaped chimney sits between the two green air tubes. The carrying bail tips back against the cap.
    const enamel=0x34483d, rim=[0.34,0.40,0.46];
    put(turned(cx,cz,[[0,0],[0.052,0],[0.058,0.004],[0.060,0.008],[0.059,0.012],
      [0.054,0.015],[0.054,0.034],[0.050,0.042],[0.041,0.051],[0.029,0.053],[0.026,0.055],[0,0.055]],20),K.LACQ,enamel);
    put(turned(cx,cz,[[0.055,0.008],[0.061,0.009],[0.061,0.011],[0.055,0.012]],18),K.METAL,rim);
    put(turned(cx,cz,[[0,0.053],[0.029,0.053],[0.031,0.058],[0.026,0.062],[0.015,0.065],
      [0.013,0.075],[0.006,0.078],[0.004,0.080],[0,0.080]],16),K.METAL,[0.61,0.48,0.35]);
    const chimney=[[0.020,0.061],[0.031,0.064],[0.042,0.077],[0.047,0.096],[0.047,0.118],
      [0.043,0.143],[0.035,0.162],[0.029,0.180],[0.031,0.193]];
    put(turned(cx,cz,chimney,28),K.GLASS,[4.62,0,0]);
    const flame = turned(cx,cz,[[0,0.078],[0.006,0.080],[0.010,0.087],[0.009,0.096],
      [0.005,0.107],[0.0015,0.117],[0,0.120]],12);
    const fp=flame.attributes.position;
    for(let i=0;i<fp.count;i++) fp.setX(i,fp.getX(i)+0.004*Math.pow(Math.max(0,(fp.getY(i)-top-0.078)/0.042),2));
    flame.computeVertexNormals(); out.push({g:flame,glow:true});
    for(const side of [-1,1]){
      const pts=[[0.043,0.042],[0.055,0.058],[0.063,0.092],[0.062,0.166],[0.054,0.193],[0.032,0.205]];
      put(wire(pts.map(([x,y])=>[cx+side*x,top+y,cz]),0.0066),K.LACQ,enamel);
      put(wire([[cx-side*0.041,top+0.073,cz+side*0.024],[cx-side*0.015,top+0.120,cz+side*0.046],
        [cx+side*0.026,top+0.163,cz+side*0.031],[cx+side*0.041,top+0.186,cz+side*0.010]],0.0024),K.METAL,rim);
    }
    put(turned(cx,cz,[[0.032,0.184],[0.048,0.185],[0.053,0.190],[0.050,0.196],[0.039,0.200],
      [0.037,0.210],[0.030,0.218],[0.027,0.221]],18),K.LACQ,enamel);
    // codex: The perforated crown has open air between its uprights and a rolled rain cap.
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      put(cyl(cx+0.024*Math.cos(a),cz+0.024*Math.sin(a),0.0036,top+0.218,top+0.234,6),K.LACQ,enamel);
    }
    put(turned(cx,cz,[[0,0.233],[0.033,0.231],[0.036,0.234],[0.035,0.238],[0.024,0.244],
      [0.020,0.248],[0.011,0.251],[0,0.251]],18),K.LACQ,enamel);
    const bail=[];
    for(let i=0;i<=16;i++){
      const a=Math.PI*i/16; bail.push([cx+0.057*Math.cos(a),top+0.195+0.070*Math.sin(a),cz-0.046*Math.sin(a)]);
    }
    put(wire(bail,0.0028,16),K.METAL,rim);
  }
  if (o.mugs) for (const [dx,dz,angle,full] of [[-0.033,-0.135,-0.88,true],[0.033,0.135,2.36,false]]) {
    // codex: The interior turns back to a solid foot. Each cup leaves daylight inside its enamel handle.
    const x=cx+dx,z=cz+dz,white=0xe9e4d6,blue=0x233846;
    put(turned(x,z,[[0,0],[0.033,0],[0.036,0.003],[0.037,0.008],[0.039,0.069],[0.041,0.081],
      [0.041,0.085],[0.0375,0.085],[0.0355,0.069],[0.033,0.011],[0.030,0.006],[0,0.006]],20),K.LACQ,white);
    put(turned(x,z,[[0.038,0.0815],[0.041,0.0815],[0.043,0.083],[0.043,0.0855],
      [0.041,0.087],[0.038,0.0865],[0.0374,0.084],[0.038,0.0815]],20),K.LACQ,blue);
    const handle=[[0.036,0.064],[0.051,0.068],[0.065,0.060],[0.067,0.044],[0.060,0.028],[0.036,0.023]];
    put(wire(handle.map(([r,y])=>[x+r*Math.cos(angle),top+y,z+r*Math.sin(angle)]),0.005,12),K.LACQ,white);
    const chip=new THREE.SphereGeometry(1,8,5).scale(0.0042,0.0028,0.0010);
    chip.rotateZ(-0.35); chip.translate(x+0.007,top+0.077,z+0.039);
    put(chip,K.LACQ,0x45443f);
    if(full) put(turned(x,z,[[0,0.0655],[0.0350,0.0655],[0.0361,0.067],[0.0361,0.064]],
      20),K.LACQ,0x38271b);
  }
  return out;
}
// a stack of split logs, ends out, between two black steel bands (len along x)
export function logStack(K, x0, x1, y0, z0, rows = 3, seed = 7) {
  const out = []; let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let row = 0; row < rows; row++) {
    const n = 5 - (row % 2), y = y0 + 0.075 + row * 0.13;
    for (let i = 0; i < n; i++) {
      const r = 0.06 + rnd() * 0.018, z = z0 + 0.08 + i * 0.15 + (row % 2) * 0.075;
      const g = new THREE.CylinderGeometry(r, r * 1.04, x1 - x0 - rnd() * 0.08, 9); g.rotateZ(Math.PI / 2); g.translate((x0 + x1) / 2 + (rnd() - 0.5) * 0.04, y, z);
      out.push({ g, kind: K.OAKY, tint: [0x6e5440, 0x5b4636, 0x7a5e47][i % 3], smooth: true });
    }
  }
  return out;
}

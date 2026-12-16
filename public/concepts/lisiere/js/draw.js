// The three drawings. Each is the model seen by one orthographic camera, rendered in tiles with 4x multisampling
// into one big single-channel texture (1 = paper, 0 = ink). The notes a draughtsman adds by hand (titles, levels,
// dimensions, the red construction lines) are painted on 2D canvases: red channel = black ink, green = red pen.
import * as THREE from 'three';
import { A, B, H, HX, HZ, W, L, HE, RIDGE, FFL, PORCH, APRON, CUT_PLAN, CUT_SEC, LOFT, FLUE, ROOMS, DECKS, areaOf, roofTop } from './house.js';
import { TREES } from './trees.js';

export function orthoCams() {
  const plan = new THREE.OrthographicCamera(-A / 2, A / 2, B / 2, -B / 2, 0.1, 200);
  plan.position.set(A / 2, 100, B / 2); plan.up.set(0, 0, -1); plan.lookAt(A / 2, 0, B / 2);
  const elev = new THREE.OrthographicCamera(-A / 2, A / 2, H / 2, -H / 2, 0.1, 200);
  elev.position.set(A / 2, H / 2, 100); elev.lookAt(A / 2, H / 2, 0);
  const sec = new THREE.OrthographicCamera(-B / 2, B / 2, H / 2, -H / 2, 0.1, 200);
  sec.position.set(-80, H / 2, B / 2); sec.lookAt(A, H / 2, B / 2);
  for (const c of [plan, elev, sec]) { c.updateMatrixWorld(); c.updateProjectionMatrix(); }
  return { plan, elev, sec };
}

let quad = null;
const PAD = 24;                      // tiles overlap by this many pixels, so the outline pass can look past a tile's edge
// outlinePx > 0 adds a heavy line just inside the silhouette (model against empty paper), found from the alpha the
// model leaves in each tile. Used for the elevation, where the outline has to carry the drawing.
export function renderOrtho(renderer, scene, cam, wpx, hpx, lineMats, TS, aniso, outlinePx = 0, rgba = false) {
  const out = new THREE.WebGLRenderTarget(wpx, hpx, {
    format: rgba ? THREE.RGBAFormat : THREE.RedFormat, type: THREE.UnsignedByteType, depthBuffer: false, generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: aniso,
  });
  const TP = TS + 2 * PAD;
  const tile = new THREE.WebGLRenderTarget(TP, TP, { samples: 4, depthBuffer: true });
  if (!quad) {
    const m = new THREE.ShaderMaterial({
      uniforms: { t: { value: null }, map: { value: new THREE.Vector4() }, px: { value: 1 }, ow: { value: 0 } }, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D t; uniform vec4 map; uniform float px, ow; varying vec2 v;
        void main(){ vec2 uv = map.xy + v * map.zw; vec4 c = texture2D(t, uv); float lum = c.r + 1.0 - c.a;   // the clear is premultiplied to black: put the paper back
          if (ow > 0.0) { float mn = 1.0;
            for (int i = 0; i < 16; i++) { float a = float(i) * 0.3927; vec2 d = vec2(cos(a), sin(a)) * px * ow; mn = min(mn, min(texture2D(t, uv + d).a, texture2D(t, uv + d * 0.5).a)); }
            lum = min(lum, 1.0 - c.a * (1.0 - mn)); }
          gl_FragColor = vec4(lum, 0.0, 0.0, 1.0); }`,
    });
    quad = { scene: new THREE.Scene(), cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), m };
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; quad.scene.add(q);
  }
  quad.m.uniforms.t.value = tile.texture; quad.m.uniforms.map.value.set(PAD / TP, PAD / TP, TS / TP, TS / TP);
  quad.m.uniforms.px.value = 1 / TP; quad.m.uniforms.ow.value = Math.min(outlinePx, PAD - 2);
  for (const m of lineMats) m.resolution.set(TP, TP);
  const prevClear = renderer.getClearColor(new THREE.Color()), prevAlpha = renderer.getClearAlpha();
  renderer.setClearColor(0xffffff, 0);
  for (let ty = 0; ty * TS < hpx; ty++) for (let tx = 0; tx * TS < wpx; tx++) {
    cam.setViewOffset(wpx, hpx, tx * TS - PAD, ty * TS - PAD, TP, TP);
    renderer.setRenderTarget(tile); renderer.clear(); renderer.render(scene, cam);
    out.viewport.set(tx * TS, hpx - (ty + 1) * TS, TS, TS); out.scissor.copy(out.viewport); out.scissorTest = true;
    renderer.setRenderTarget(out); renderer.autoClear = false; renderer.render(quad.scene, quad.cam); renderer.autoClear = true;
  }
  cam.clearViewOffset();
  out.viewport.set(0, 0, wpx, hpx); out.scissorTest = false;
  renderer.setRenderTarget(null); renderer.setClearColor(prevClear, prevAlpha);
  tile.dispose();
  return out;
}
// a plan camera over any rectangle of the floor (x0, z0, x1, z1)
export function planCam(x0, z0, x1, z1) {
  const c = new THREE.OrthographicCamera(-(x1 - x0) / 2, (x1 - x0) / 2, (z1 - z0) / 2, -(z1 - z0) / 2, 0.1, 200);
  c.position.set((x0 + x1) / 2, 100, (z0 + z1) / 2); c.up.set(0, 0, -1); c.lookAt((x0 + x1) / 2, 0, (z0 + z1) / 2); c.updateMatrixWorld(); c.updateProjectionMatrix();
  return c;
}

// ---- hand notes --------------------------------------------------------------------------------------------
const INK = '#ff0000', PEN = '#00ff00', LS = 1.9, TS = 1.32;
// a board: a canvas in metres. Without cv0 it is a new black canvas (the overlay), with cv0 it paints on that one.
function board(wm, hm, ppm, cv0) {
  const cv = cv0 || document.createElement('canvas'); if (!cv0) { cv.width = Math.round(wm * ppm); cv.height = Math.round(hm * ppm); }
  const c = cv.getContext('2d'); if (!cv0) { c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height); } c.globalCompositeOperation = 'lighter';
  const m = (v) => v * ppm;
  const api = {
    cv, c, ppm,
    line(x0, y0, x1, y1, w = 0.012, col = INK, a = 1, dash = null) {
      c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = Math.max(m(w * LS), 0.9); c.lineCap = 'butt';
      if (dash) c.setLineDash(dash.map(m)); c.beginPath(); c.moveTo(m(x0), m(y0)); c.lineTo(m(x1), m(y1)); c.stroke(); c.restore();
    },
    poly(pts, w = 0.012, col = INK, a = 1, fill = false) {
      c.save(); c.globalAlpha = a; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = Math.max(m(w * LS), 0.9); c.beginPath();
      pts.forEach((p, i) => (i ? c.lineTo(m(p[0]), m(p[1])) : c.moveTo(m(p[0]), m(p[1])))); if (fill) { c.closePath(); c.fill(); } else c.stroke(); c.restore();
    },
    arc(cx, cy, r, a0, a1, w = 0.01, col = INK, a = 1, ccw = false) { c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = Math.max(m(w * LS), 0.9); c.beginPath(); c.arc(m(cx), m(cy), m(r), a0, a1, ccw); c.stroke(); c.restore(); },
    dot(cx, cy, r, col = INK, a = 1) { c.save(); c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(m(cx), m(cy), m(r), 0, 7); c.fill(); c.restore(); },
    text(s, x, y, size = 0.2, o = {}) {
      c.save(); c.globalAlpha = o.a ?? 1; c.fillStyle = o.col || INK; c.font = `${o.weight || 500} ${m(size * TS)}px "Barlow Condensed", "Arial Narrow", sans-serif`;
      c.textAlign = o.align || 'left'; c.textBaseline = o.base || 'alphabetic';
      try { c.letterSpacing = `${m(size * TS) * (o.track ?? 0.08)}px`; } catch {}
      c.translate(m(x), m(y)); if (o.rot) c.rotate(o.rot); c.fillText(s, 0, 0); c.restore();
    },
  };
  return api;
}
const texOf = (b, aniso) => { const t = new THREE.CanvasTexture(b.cv); t.colorSpace = THREE.NoColorSpace; t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return t; };

// a level mark: a small triangle on a short line, with its height and name
function level(b, x, yPix, label, name, right = true, len = 0.9) {
  const s = right ? 1 : -1;
  b.line(x, yPix, x + s * len, yPix, 0.008, INK, 0.9);
  b.poly([[x + s * 0.12, yPix], [x + s * 0.24, yPix - 0.14], [x + s * 0.36, yPix]], 0.008, INK, 1, true);
  b.text(label, x + s * 0.44, yPix - 0.05, 0.17, { weight: 600, align: right ? 'left' : 'right' });
  if (name) b.text(name, x + s * 0.44, yPix + 0.17, 0.11, { a: 0.75, align: right ? 'left' : 'right', track: 0.14 });
}
function title(b, n, name, scale, x, y, ul = 4.4) {
  b.text(n, x, y, 0.5, { weight: 600, track: 0.02 });
  b.text(name, x + 1.0, y - 0.27, 0.26, { weight: 600, track: 0.16 });
  b.text(scale, x + 1.0, y + 0.02, 0.15, { a: 0.75, track: 0.18 });
  b.line(x, y + 0.2, x + ul, y + 0.2, 0.01);
}
// knock a hole in what is painted so far (for a label over the drawn trees)
const knock = (b, x0, y0, x1, y1) => { const c = b.c, m = b.ppm; c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#fff'; c.fillRect(x0 * m, y0 * m, (x1 - x0) * m, (y1 - y0) * m); c.restore(); };

// ---- trees as an architect draws them --------------------------------------------------------------------------
let ts = 1; const trnd = () => ((ts = (ts * 16807) % 2147483647) / 2147483647);
// in plan: a pine is a ring of needles round a dot, a birch a loose scalloped crown
function treePlan(b, T, w = 0.006) {
  ts = T.seed * 31 + 7; const r = T.r * 0.92;
  if (T.kind === 'pine') {
    const n = 22;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + trnd() * 0.15, r0 = r * (0.3 + trnd() * 0.25), r1 = r * (0.86 + trnd() * 0.16); b.line(T.x + Math.cos(a) * r0, T.z + Math.sin(a) * r0, T.x + Math.cos(a) * r1, T.z + Math.sin(a) * r1, w); }
    const pts = []; for (let i = 0; i <= 44; i++) { const a = (i / 44) * Math.PI * 2, rr = r * (i % 2 ? 0.86 : 1.0); pts.push([T.x + Math.cos(a) * rr, T.z + Math.sin(a) * rr]); }
    b.poly(pts, w * 0.9, INK, 0.85);
  } else {
    const n = 11, pts = [];
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, rr = r * (0.88 + trnd() * 0.14);
      for (let k = 0; k <= 6; k++) { const t = k / 6, a = a0 + (a1 - a0) * t, bump = rr + Math.sin(t * Math.PI) * r * 0.1; pts.push([T.x + Math.cos(a) * bump, T.z + Math.sin(a) * bump]); }
    }
    b.poly(pts, w, INK, 0.9);
    for (let i = 0; i < 5; i++) { const a = trnd() * 6.28, r0 = r * 0.25, r1 = r * (0.45 + trnd() * 0.25); b.line(T.x + Math.cos(a) * r0, T.z + Math.sin(a) * r0, T.x + Math.cos(a) * r1, T.z + Math.sin(a) * r1, w * 0.8, INK, 0.7); }
  }
  b.dot(T.x, T.z, 0.05);
}
// in elevation or section: u along the drawing, ground at yPix(0)
function treeSide(b, u, T, yPix, w = 0.007) {
  ts = T.seed * 53 + 3; const h = T.h, r = T.r;
  if (T.kind === 'pine') {
    const y0 = h * 0.16;
    b.line(u - 0.09, yPix(0), u - 0.03, yPix(y0 + 0.4), w); b.line(u + 0.09, yPix(0), u + 0.03, yPix(y0 + 0.4), w);
    for (const sd of [-1, 1]) {
      const pts = [];
      for (let y = y0; y < h - 0.3; y += 0.42) {
        const t = (y - y0) / (h - y0), wv = r * Math.pow(1 - t, 0.9) * (0.88 + trnd() * 0.18) + 0.1, t2 = (y + 0.42 - y0) / (h - y0), w2 = r * Math.pow(Math.max(1 - t2, 0), 0.9) * 0.7 + 0.06;
        pts.push([u + sd * wv, yPix(y - 0.05)], [u + sd * w2, yPix(y + 0.3)]);
      }
      pts.push([u, yPix(h)]);
      b.poly(pts, w);
      for (let y = y0 + 0.3; y < h - 0.8; y += 0.42) { const t = (y - y0) / (h - y0), wv = r * Math.pow(1 - t, 0.9) * (0.4 + trnd() * 0.3); b.line(u + sd * wv * 0.3, yPix(y + 0.05), u + sd * wv, yPix(y - 0.12), w * 0.7, INK, 0.6); }
    }
  } else {
    const yc = h * 0.66, ry = h * 0.36;
    b.line(u - 0.07, yPix(0), u - 0.025, yPix(h * 0.8), w); b.line(u + 0.07, yPix(0), u + 0.025, yPix(h * 0.8), w);
    for (let y = 0.5; y < h * 0.4; y += 0.35 + trnd() * 0.3) b.line(u - 0.06, yPix(y), u - 0.06 + 0.05 + trnd() * 0.05, yPix(y), w * 0.8);
    for (let i = 0; i < 6; i++) { const y = h * (0.4 + 0.07 * i), sd = i % 2 ? 1 : -1; b.line(u, yPix(y), u + sd * r * (0.5 + trnd() * 0.3), yPix(y + 0.6 + trnd() * 0.4), w * 0.8); }
    const pts = [], n = 15;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, k = 0.86 + trnd() * 0.2;
      for (let j = 0; j <= 5; j++) { const t = j / 5, a = a0 + (a1 - a0) * t, bump = k + Math.sin(t * Math.PI) * 0.08; pts.push([u + Math.cos(a) * r * bump, yPix(yc + Math.sin(a) * ry * bump)]); }
    }
    b.poly(pts, w);
  }
}
// draw a set of trees on a board, then cut away whatever stands in front of them (the cabin's outline)
function treesOn(b, list, draw, sil) {
  if (!list.length) return;
  const tmp = document.createElement('canvas'); tmp.width = b.cv.width; tmp.height = b.cv.height;
  const tb = board(0, 0, b.ppm, tmp);
  for (const T of list) draw(tb, T);
  const c = tmp.getContext('2d'), m = b.ppm;
  c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#fff';
  for (const poly of sil) { c.beginPath(); poly.forEach((q, i) => (i ? c.lineTo(q[0] * m, q[1] * m) : c.moveTo(q[0] * m, q[1] * m))); c.closePath(); c.fill(); }
  c.restore();
  b.c.save(); b.c.globalCompositeOperation = 'lighter'; b.c.drawImage(tmp, 0, 0); b.c.restore();
}

export function paintNotes(ppm, aniso, o = {}) {
  const page = !!o.page;
  const x0 = HX, x1 = HX + W, z0 = HZ, z1 = HZ + L, zp = z1 + PORCH, zd = zp + APRON;
  const rw = 0.02, ra = 0.95, G = (lx, lz) => [HX + lx, HZ + lz];

  // ---- plan: (x, z) -----------------------------------------------------------------------------------------
  const P = board(A, B, ppm);
  P.line(0.3, B - 0.3, A, B - 0.3, 0.014); P.line(0.3, 0, 0.3, B - 0.3, 0.014);
  title(P, '03', 'PLAN', 'ÉCHELLE 1:50', 0.75, 1.15, 4.0);
  if (!page) {
    P.line(0.3, 0.16, A, 0.16, 0.007, INK, 0.55, [0.3, 0.07, 0.04, 0.07]);
    P.text('X', 0.42, 0.52, 0.2, { weight: 600 }); P.text('Y', A - 0.2, 0.52, 0.2, { weight: 600, align: 'right' });
  }
  // trees first, so labels can knock them out
  for (const T of TREES) if (!T.away) treePlan(P, T);
  // room names and areas, read from the south
  for (const r of ROOMS) {
    const [x, z] = G(...r.at), big = r.key === 'living' || r.key === 'bed';
    P.text((r.plan || r.name).toUpperCase(), x, z, big ? 0.15 : 0.13, { weight: 600, align: 'center', track: 0.16 });
    P.text(areaOf(r).toFixed(1) + ' M²', x, z + (big ? 0.21 : 0.17), big ? 0.13 : 0.11, { align: 'center', a: 0.75, track: 0.12 });
  }
  const lab = (s2, lx, lz, size = 0.12, rot = 0) => { const [x, z] = G(lx, lz); P.text(s2, x, z, size, { align: 'center', a: 0.85, track: 0.2, weight: 500, rot }); };
  lab('AUVENT', 1.2, 11.75); lab('TERRASSE', -0.75, 9.2, 0.12, -Math.PI / 2); lab('SAUNA', -2.55, 1.85, 0.11); lab('DOUCHE', -0.85, 0.98, 0.085);
  // the loft over the core and the roof over everything, dashed
  { const d = [0.16, 0.08];
    for (const lz of [LOFT.z0, LOFT.z1]) P.line(x0 + 0.3, HZ + lz, x1 - 0.3, HZ + lz, 0.006, INK, 0.7, d);
    lab('MEZZANINE, ' + ((W - 0.6) * (LOFT.z1 - LOFT.z0)).toFixed(1) + ' M²', 2.05, 5.48, 0.1);
    const o2 = 0.42; P.poly([[x0 - o2, z0 - 0.3], [x1 + o2, z0 - 0.3], [x1 + o2, zp + 0.08], [x0 - o2, zp + 0.08], [x0 - o2, z0 - 0.3]], 0.006, INK, 0.55);
  }
  // door swings: the bedroom and wet room doors open in, the side door out onto the deck, the glass slides
  const swing = (hx, hz, r, a0, a1, ccw) => { const [x, z] = G(hx, hz); P.arc(x, z, r, a0, a1, 0.006, INK, 0.75, ccw); P.line(x, z, x + Math.cos(a1) * r, z + Math.sin(a1) * r, 0.012, INK, 0.9); };
  swing(0.55, 3.15, 0.86, 0, -Math.PI / 2, true);
  swing(4.7, 5.05, 0.71, Math.PI, Math.PI * 1.5, false);
  swing(0.0, 4.55, 0.86, -Math.PI / 2, -Math.PI, true);
  { const [ax, az] = G(0.55, L - 0.36), [bx] = G(1.85, 0); P.line(ax, az, bx, az, 0.007); P.poly([[bx + 0.16, az], [bx, az - 0.06], [bx, az + 0.06]], 0.006, INK, 1, true); }
  // the ladder: an arrow up
  { const [x, za] = G(3.55, 5.78), [, zb] = G(0, 5.18); P.line(x, za, x, zb, 0.007); P.poly([[x, zb - 0.14], [x - 0.06, zb + 0.02], [x + 0.06, zb + 0.02]], 0.006, INK, 1, true); P.text('MONTÉE', x + 0.12, za - 0.04, 0.09, { weight: 600 }); }
  // dimensions: across the front, along the right side
  const tick = (x, z) => P.line(x - 0.08, z + 0.08, x + 0.08, z - 0.08, 0.016);
  const dimH = (xs, z) => { P.line(xs[0] - 0.15, z, xs[xs.length - 1] + 0.15, z, 0.006); xs.forEach((x, i) => { P.line(x, z - 0.12, x, z + 0.12, 0.006); tick(x, z); if (i) P.text(String(Math.round((x - xs[i - 1]) * 1000)).replace(/(\d)(\d{3})$/, '$1 $2'), (x + xs[i - 1]) / 2, z - 0.07, 0.14, { align: 'center', weight: 600 }); }); };
  const dimV = (zs, x) => { P.line(x, zs[0] - 0.15, x, zs[zs.length - 1] + 0.15, 0.006); zs.forEach((z, i) => { P.line(x - 0.12, z, x + 0.12, z, 0.006); tick(x, z); if (i) P.text(String(Math.round((z - zs[i - 1]) * 1000)).replace(/(\d)(\d{3})$/, '$1 $2'), x - 0.07, (z + zs[i - 1]) / 2, 0.14, { align: 'center', weight: 600, rot: -Math.PI / 2 }); }); };
  dimH([HX - 3.6, HX - 1.5, x0, x1], zd + 1.02);
  dimV([z0, z1, zp, zd], x1 + 0.72);
  // section marks A-A, at the back and below the steps
  for (const [za, zb, zt] of [[z0 - 1.05, z0 - 0.62, z0 - 0.83], [zd + 0.52, zd + 0.9, zd + 0.71]]) {
    P.line(CUT_SEC, za, CUT_SEC, zb, 0.03); P.poly([[CUT_SEC, zt - 0.11], [CUT_SEC + 0.3, zt], [CUT_SEC, zt + 0.11]], 0.01, INK, 1, true); P.text('A', CUT_SEC - 0.14, zt + 0.08, 0.22, { weight: 600, align: 'right' });
  }
  P.line(CUT_SEC, z0 - 0.62, CUT_SEC, zd + 0.52, 0.005, INK, 0.45, [0.3, 0.06, 0.03, 0.06]);
  // north point
  { const nx = 0.95, nz = B - 0.95; P.arc(nx, nz, 0.3, 0, 7, 0.008); P.poly([[nx, nz - 0.46], [nx - 0.1, nz + 0.22], [nx, nz + 0.11], [nx + 0.1, nz + 0.22]], 0.008, INK, 1, true); P.text('N', nx + 0.42, nz + 0.07, 0.17, { weight: 600, align: 'left' }); }
  // red: projectors up to the elevation and across to the 45 degree line, one pair for every key point
  const KP = o.keyPoints || [];
  if (!page) for (const k of KP) { P.line(k.x, 0, k.x, k.z, rw, PEN, ra); P.line(k.x, k.z, A, k.z, rw, PEN, ra); }

  // ---- elevation: (x, H - y) ----------------------------------------------------------------------------------
  const E = board(A, H, ppm), ey = (y) => H - y;
  E.line(0.3, 0.3, A, 0.3, 0.014); E.line(0.3, 0.3, 0.3, H, 0.014);
  title(E, '01', 'ÉLÉVATION AVANT', 'ÉCHELLE 1:50', 0.75, 1.15);
  E.line(0.3, ey(0.012), A, ey(0.012), 0.035);
  {
    const oo = 0.42, flTop = roofTop(FLUE.x) + 0.9;
    const cabin = [[x0 - oo, ey(0)], [x1 + oo, ey(0)], [x1 + oo, ey(HE - oo + 0.3)], [x0 + W / 2, ey(RIDGE + 0.05)], [x0 - oo, ey(HE - oo + 0.3)]];
    const flue = [[x0 + FLUE.x - 0.14, ey(0)], [x0 + FLUE.x + 0.14, ey(0)], [x0 + FLUE.x + 0.14, ey(flTop)], [x0 + FLUE.x - 0.14, ey(flTop)]];
    const sauna = [[x0 - 3.65, ey(0)], [x0 - 1.45, ey(0)], [x0 - 1.45, ey(FFL + 2.95)], [x0 - 3.65, ey(FFL + 2.95)]];
    const deck = [[x0 - 3.6, ey(0)], [x1, ey(0)], [x1, ey(FFL)], [x0 - 3.6, ey(FFL)]];
    // one tree per spot along the drawing: a tree right behind another at the same x is left out, it would only add scribble
    const ON = TREES.filter((T) => !T.away), shown = ON.filter((T) => !ON.some((U2) => U2 !== T && U2.z > T.z && Math.abs(U2.x - T.x) < 0.6));
    const side = (tb, T) => treeSide(tb, T.x, T, ey);
    treesOn(E, shown.filter((T) => T.z < z0 + 2.4), side, [cabin, flue, sauna, deck]);          // behind the sauna and the cabin
    treesOn(E, shown.filter((T) => T.z >= z0 + 2.4 && T.z < zp), side, [cabin, flue, deck]);    // beside the cabin, in front of the sauna
    for (const T of shown.filter((T) => T.z >= zp)) side(E, T);
  }
  { const lx = x1 + 0.5; for (const [y, n] of [[RIDGE, 'FAÎTAGE'], [HE, 'ÉGOUT'], [FFL, 'SOL']]) knock(E, lx, ey(y) - 0.32, lx + 1.25, ey(y) + 0.26);
    level(E, lx, ey(RIDGE), '+' + RIDGE.toFixed(2), 'FAÎTAGE'); level(E, lx, ey(HE), '+' + HE.toFixed(2), 'ÉGOUT'); level(E, lx, ey(FFL), '+' + FFL.toFixed(2), 'SOL'); }
  if (!page) for (const k of KP) { E.line(k.x, ey(0), k.x, ey(k.y), rw, PEN, ra); E.line(k.x, ey(k.y), A, ey(k.y), rw, PEN, ra); }

  // ---- section: (z, H - y) -----------------------------------------------------------------------------------
  const S = board(B, H, ppm);
  S.line(0, 0.3, B - 0.3, 0.3, 0.014); S.line(B - 0.3, 0.3, B - 0.3, H, 0.014);
  title(S, '02', 'COUPE A-A', 'ÉCHELLE 1:50', 0.6, 1.15);
  S.line(0, ey(0.11), B - 0.3, ey(0.11), 0.035);       // the section's paper starts 8 cm up (the slit), so its ground line sits just above
  {
    const flTop = roofTop(FLUE.x) + 0.9, sil = [[[z0 - 0.32, ey(0)], [zp + 0.1, ey(0)], [zp + 0.1, ey(RIDGE + 0.05)], [z0 - 0.32, ey(RIDGE + 0.05)]], [[z0, ey(0)], [zd, ey(0)], [zd, ey(FFL)], [z0, ey(FFL)]],
      [[z0 + FLUE.z - 0.14, ey(0)], [z0 + FLUE.z + 0.14, ey(0)], [z0 + FLUE.z + 0.14, ey(flTop)], [z0 + FLUE.z - 0.14, ey(flTop)]]];
    treesOn(S, TREES.filter((T) => !T.away && T.x > CUT_SEC), (tb, T) => treeSide(tb, T.z, T, ey), sil);
  }
  { const lz = z0 - 0.42; for (const [y, n] of [[RIDGE, 'FAÎTAGE'], [FFL, 'SOL'], [LOFT.y1, 'MEZZ.']]) level(S, lz, ey(y), '+' + y.toFixed(2), n, false, 0.7); }
  const sroom = (name, lz, y, size = 0.15) => S.text(name, HZ + lz, ey(y), size, { weight: 600, align: 'center', track: 0.18 });
  sroom('SÉJOUR', 8.9, 3.15); sroom('CUISINE', 6.6, 3.15); sroom('MEZZANINE', 4.1, 3.25); sroom('CHAMBRE', 1.7, 3.15); sroom('AUVENT', 11.75, 2.05, 0.13);
  if (!page) for (const k of KP) { S.line(0, ey(k.y), k.z, ey(k.y), rw, PEN, ra); S.line(k.z, ey(0), k.z, ey(k.y), rw, PEN, ra); }

  // ---- the empty quarter: (x - A, z) ---------------------------------------------------------------------------
  const Q = board(B, B, ppm);
  Q.line(0, B - 0.3, B - 0.3, B - 0.3, 0.014); Q.line(B - 0.3, 0, B - 0.3, B - 0.3, 0.014);
  Q.line(0, 0, B - 0.5, B - 0.5, 0.009, PEN, 0.9, [0.34, 0.07, 0.04, 0.07]);
  Q.text('45°', 1.05, 0.72, 0.18, { col: PEN, weight: 600 }); Q.arc(0, 0, 0.9, 0, Math.PI / 4, 0.008, PEN, 0.9);
  for (const k of KP) { const z = k.z; Q.line(0, z, z, z, rw, PEN, ra); Q.line(z, z, z, 0, rw, PEN, ra); Q.dot(z, z, 0.035, PEN); }
  // title block
  { const bx = B - 8.1, bz = B - 3.5, bw = 7.8, bh = 3.2;
    Q.poly([[bx, bz], [bx + bw, bz], [bx + bw, bz + bh], [bx, bz + bh], [bx, bz]], 0.022);
    Q.line(bx, bz + 1.3, bx + bw, bz + 1.3, 0.008); Q.line(bx, bz + 2.25, bx + bw, bz + 2.25, 0.008); Q.line(bx + 5.2, bz + 1.3, bx + 5.2, bz + bh, 0.008); Q.line(bx + 2.6, bz + 2.25, bx + 2.6, bz + bh, 0.008);
    Q.text('LISIÈRE', bx + 0.3, bz + 0.9, 0.62, { weight: 600, track: 0.2 }); Q.text('CABANES EN PLEINE NATURE', bx + 4.0, bz + 0.62, 0.15, { a: 0.8, track: 0.2 }); Q.text('DOSSIER CHANTIER', bx + 4.0, bz + 0.88, 0.15, { a: 0.8, track: 0.2 });
    const cell = (lab2, val, x, z) => { Q.text(lab2, x, z, 0.11, { a: 0.7, track: 0.2 }); Q.text(val, x, z + 0.36, 0.26, { weight: 600, track: 0.06 }); };
    cell('MODÈLE', 'CABANE LISIÈRE 50', bx + 0.3, bz + 1.62); cell('FEUILLE', 'F50-101', bx + 5.45, bz + 1.62);
    cell('DESSIN', 'PLAN, ÉLÉV., COUPE', bx + 0.3, bz + 2.57); cell('ÉCHELLE', '1:50', bx + 2.85, bz + 2.57); cell('PROJECTION', '', bx + 5.45, bz + 2.57);
    // the first angle symbol: a cone seen from the side, its two circles to the right
    const sx = bx + 5.75, sz = bz + 2.85; Q.poly([[sx, sz - 0.1], [sx + 0.6, sz - 0.2], [sx + 0.6, sz + 0.2], [sx, sz + 0.1], [sx, sz - 0.1]], 0.012);
    Q.arc(sx + 1.2, sz, 0.2, 0, 7, 0.012); Q.arc(sx + 1.2, sz, 0.1, 0, 7, 0.012); Q.line(sx - 0.12, sz, sx + 1.55, sz, 0.005, INK, 0.7, [0.14, 0.04, 0.03, 0.04]);
  }
  if (page) return { P };
  return { ovPlan: texOf(P, aniso), ovElev: texOf(E, aniso), ovSec: texOf(S, aniso), ovQuarter: texOf(Q, aniso), planBoard: P };
}

const _dbg = {};   // Kota : anciens outils de mise au point, gardés en local (aucun crochet global)
// v4, the developer page: everything under the 3D story. Lisière designs, builds and runs cabins in wild places, so the page
// sells two things: a stay at one of four sites, and one of three cabins built on your land.
// Every Higgsfield slot is a labelled stand-in rendered from the page's own 3D (the same renderer as the story, drawn into a
// corner of its hidden canvas once the page covers the screen), so the page shows where each photo and film goes.
//   About      a live film slot (the 3D cabin turning, where the "made real" film goes) and four numbers
//   Stays      four sites in an offset grid, the columns drift at different speeds
//   Night      a couple's night at Grands Pins, the clock and the section's colour follow the photo in the middle
//   Cabins     Lisière 30, 50 and 80, each with a photo slot and a plan drawn at the same scale, then the 50 in detail
//   Build      pick a cabin, add the sauna, the shower or the off-grid kit, the 3D cabin changes, drag to turn it
import * as THREE from 'three';
import { HX, HZ, W, L, FFL, HE, PORCH, APRON, roofTop } from './house.js';
import { HIDE, BUILD, PHASES, CORNER } from './cabins.js';
import { planCard } from './plans.js';
import * as AO from './about-options.js';
import * as CO from './cabins-options.js';
import * as CW from './cwalk-options.js';
import * as SO from './stays-options.js';   // round twelve: the sites (?stays=), Build with us (?build=), the end (?voices= ?get=)
import * as BO from './build-options.js';
import * as TBK from './table-book.js';   // r20: ?gl=table, the guestbook on the 50's table and the camera out to the last call (Sam's idea)
import * as EO from './end-options.js';   // three layouts for the cabins behind ?cabins= (nothing changes without it)   // three About layouts behind ?about= (nothing changes without it)

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const io = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const G = (lx, y, lz) => new THREE.Vector3(HX + lx, y, HZ + lz);
const DY = FFL - 0.02;
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const money = () => 'Sur devis';
const tag = (kind, text) => `<p class="tag"><b>Rendu 3D</b><span>${text}</span></p><span class="si">Rendu 3D</span>`;

let api = null, lastT = 0;

// ---- content ------------------------------------------------------------------------------------------------------------
// The cabins. Prices, sizes and sites are invented for the demo (Sam hasn't confirmed them).
const TIERS = [
  { k: 'm30', name: 'Lisière 30', price: 148000, note: '2 couchages' },
  { k: 'm50', name: 'Lisière 50', price: 214000, note: '4 couchages' },
  { k: 'm80', name: 'Lisière 80', price: 318000, note: '8 couchages' },
];
const ADDS = [
  { k: 'sauna', name: 'Sauna', price: 18500, note: '2 × 2,3 m, une façade vitrée face aux arbres' },
  { k: 'shower', name: 'Douche extérieure', price: 6200, note: 'Lames de mélèze, une pomme de douche sur un poteau' },
  { k: 'solar', name: 'Kit autonome', price: 24000, note: 'Panneaux solaires sur le toit, une cuve de récupération d’eau' },
];
const MODELS = [
  { k: 'm0', who: 'Pour une ou deux personnes', name: 'Lisière 30', d: 'Une cabane en A. Une pièce sous le toit, le lit face au vitrage, un poêle à bois et une terrasse.', inside: '31 m²', sleeps: '2', built: 148000, stay: 240,
    photo: 'Une Lisière 30 au matin, le lit face au vitrage, les pins dehors.' },
  { k: 'm1', who: 'Pour une famille', name: 'Lisière 50', d: 'La pièce voûtée, une chambre, une mezzanine pour deux, le sauna et la douche extérieure.', inside: '50 m²', sleeps: '4', built: 214000, stay: 290,
    photo: 'La voûte de la Lisière 50 l’après-midi, la mezzanine au-dessus du bloc central.' },
  { k: 'm2', who: 'Pour un groupe', name: 'Lisière 80', d: 'Un long pignon bas. Deux chambres, une mezzanine pour quatre, une table pour huit et une terrasse couverte.', inside: '82 m²', sleeps: '8', built: 318000, stay: 420,
    photo: 'La longue table de la Lisière 80, lampes allumées, la forêt sombre dans le vitrage.' },
];
const NIGHT = [
  { k: 'n0', at: 16 * 60, t: 'They arrive.', p: 'Boots off in the boot room, bags on the bed, the glass slid open to the porch.', kind: 'photo', what: 'A couple walking up the porch steps with their bags, low autumn sun.' },
  { k: 'n1', at: 17 * 60 + 30, t: 'Sauna before dinner.', p: 'The sauna faces west, into the last of the light.', kind: 'film', what: 'Steam and low sun through the sauna glass, a five second loop.' },
  { k: 'n2', at: 19 * 60, t: 'Dinner at the long table.', p: 'The stove has been going since four. The pendant does the rest.', kind: 'photo', what: 'Two people eating at the table, pendant light, the stove behind them.' },
  { k: 'n3', at: 21 * 60, t: 'The fire bowl.', p: 'Two chairs under the porch roof while the forest goes dark.', kind: 'film', what: 'The two of them by the fire bowl, flames and sparks, a six second loop.' },
  { k: 'n4', at: 22 * 60 + 30, t: 'Le lit fait face aux arbres.', p: 'The window is as wide as the bed and lower than you expect.', kind: 'photo', what: 'The bedroom at night, pines in moonlight through the low window.' },
  { k: 'n5', at: 31 * 60 + 30, t: 'Coffee by the glass.', p: 'Sun across the oak floor and nobody in a hurry.', kind: 'photo', what: 'Morning, one of them on the daybed with coffee, a patch of sun on the floor.' },
];
// the night section's colour: late afternoon, dusk, night, the small hours, morning
const NBG = [[46, 38, 32], [41, 33, 30], [30, 27, 29], [20, 21, 26], [14, 16, 21], [52, 48, 42]];
const hhmm = (m) => { m = Math.round(m) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

// ---- the three plans, drawn at one scale (metres; the glazed gable on the right, the back gable on the left) ----------
const PLANS = {
  m0: { W: 4.6, L: 8.0, porch: 1.6,
    parts: [['line', 2.3, 0.3, 2.3, 2.05], ['line', 0.3, 2.05, 2.3, 2.05], ['bed', 3.1, 1.5, 2.1, 1.6], ['run', 0.35, 2.2, 0.6, 2.05], ['stove', 7.0, 0.9]],
    labels: [['Salle d’eau', 1.3, 1.25], ['Cuisine', 1.65, 3.6], ['Pièce unique', 5.9, 3.9]] },
  m1: { W: 5.6, L: 10.8, porch: 1.8, side: true, sauna: true,
    parts: [['line', 3.15, 0.3, 3.15, 5.3], ['line', 5.05, 0.3, 5.05, 1.2], ['line', 5.05, 2.0, 5.05, 5.3], ['line', 3.15, 2.35, 5.05, 2.35], ['bed', 0.5, 1.7, 2.1, 1.9], ['loft', 3.15, 0.3, 1.9, 5.0],
      ['table', 6.4, 2.3, 1.8, 0.9], ['run', 5.6, 4.75, 3.0, 0.55], ['sofa', 8.9, 1.0, 0.8, 2.2], ['stove', 9.85, 4.75]],
    labels: [['Chambre', 1.7, 4.7], ['Vestiaire', 4.1, 1.35], ['Salle d’eau', 4.1, 3.9], ['Séjour, cuisine', 7.8, 1.0]] },
  m2: { W: 6.4, L: 15.0, porch: 1.8, side: true,
    parts: [['line', 3.45, 0.3, 3.45, 6.1], ['line', 0.3, 3.2, 3.45, 3.2], ['line', 5.65, 0.3, 5.65, 1.6], ['line', 5.65, 2.4, 5.65, 4.0], ['line', 5.65, 4.8, 5.65, 6.1], ['line', 3.45, 2.15, 5.65, 2.15], ['line', 3.45, 4.25, 5.65, 4.25],
      ['bed', 0.5, 0.55, 2.1, 1.7], ['bed', 0.5, 3.45, 2.1, 1.7], ['loft', 3.45, 0.3, 2.2, 5.8], ['table', 7.0, 2.6, 2.9, 1.1], ['run', 6.0, 5.55, 3.6, 0.55], ['sofa', 12.6, 1.0, 0.8, 2.6], ['stove', 14.1, 5.4]],
    labels: [['Chambre', 1.7, 2.8], ['Chambre', 1.7, 5.75], ['Eau', 4.55, 1.25], ['Vestiaire', 4.55, 3.3], ['Eau', 4.55, 5.35], ['Longue table', 8.45, 4.35], ['Séjour', 12.2, 4.6]] },
};
function planSVG(k) {
  const p = PLANS[k], T = 0.3, ink = '#171615', red = '#c8372d';
  const X0 = -0.6, Y0 = -4.0, VW = 18.6, VH = 11.6;
  let s = `<svg class="mplan" viewBox="${X0} ${Y0} ${VW} ${VH}" role="img" aria-label="Plan de la ${MODELS.find((m) => m.k === k).name}">`;
  s += `<defs><pattern id="hatch-${k}" width="0.22" height="0.22" patternUnits="userSpaceOnUse"><path d="M0 0.11h0.22" stroke="#b9ad97" stroke-width="0.03"/></pattern></defs>`;
  const deck = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#hatch-${k})" stroke="#a89c86" stroke-width="0.03"/>`;
  s += deck(p.L, 0, p.porch + 0.9, p.W);
  if (p.side) s += deck(0, -1.5, p.L, 1.5);
  if (p.sauna) { s += deck(0, -3.6, 2.8, 2.1); s += `<rect x="0.35" y="-3.3" width="1.95" height="1.5" fill="#fff" stroke="${ink}" stroke-width="0.12"/><text x="1.32" y="-2.4" font-size="0.42" text-anchor="middle" fill="${ink}">Sauna</text>`; }
  s += `<rect x="0" y="0" width="${p.L}" height="${p.W}" fill="#fff"/>`;
  // three thick walls, the glazed gable thin, the porch posts
  s += `<path d="M${p.L} 0H0V${p.W}H${p.L}" fill="none" stroke="${ink}" stroke-width="${T}" stroke-linejoin="miter" transform="translate(${T / 2} ${T / 2}) scale(${(p.L - T / 2) / p.L} ${(p.W - T) / p.W})"/>`;
  s += `<path d="M${p.L - 0.1} 0.15V${p.W - 0.15}" stroke="${ink}" stroke-width="0.05"/><path d="M${p.L - 0.2} 0.15V${p.W - 0.15}" stroke="${ink}" stroke-width="0.03"/>`;
  for (const y of [0.05, p.W - 0.25]) s += `<rect x="${p.L + p.porch - 0.24}" y="${y}" width="0.2" height="0.2" fill="${ink}"/>`;
  for (const [t, a, b, c, d] of p.parts) {
    if (t === 'line') s += `<path d="M${a} ${b}L${c} ${d}" stroke="${ink}" stroke-width="0.1"/>`;
    else if (t === 'bed') s += `<rect x="${a}" y="${b}" width="${c}" height="${d}" fill="none" stroke="${ink}" stroke-width="0.04"/><path d="M${a + 0.55} ${b}V${b + d}" stroke="${ink}" stroke-width="0.03"/>`;
    else if (t === 'table' || t === 'run' || t === 'sofa') s += `<rect x="${a}" y="${b}" width="${c}" height="${d}" fill="none" stroke="${ink}" stroke-width="0.04"/>`;
    else if (t === 'loft') s += `<rect x="${a + 0.05}" y="${b + 0.05}" width="${c - 0.1}" height="${d - 0.1}" fill="none" stroke="${red}" stroke-width="0.04" stroke-dasharray="0.18 0.12"/>`;
    else if (t === 'stove') s += `<circle cx="${a}" cy="${b}" r="0.28" fill="none" stroke="${ink}" stroke-width="0.05"/><circle cx="${a}" cy="${b}" r="0.08" fill="${red}"/>`;
  }
  for (const [txt, x, y] of p.labels) s += `<text x="${x}" y="${y}" font-size="0.42" text-anchor="middle" fill="${ink}">${txt}</text>`;
  s += `<text x="${p.L + p.porch / 2 + 0.2}" y="${p.W / 2 + 0.15}" font-size="0.38" text-anchor="middle" fill="#7a7062" transform="rotate(-90 ${p.L + p.porch / 2 + 0.2} ${p.W / 2})">Auvent</text>`;
  s += `<text x="${X0 + 0.3}" y="${Y0 + VH - 0.35}" font-size="0.42" fill="#7a7062">${p.W.toFixed(1)} × ${p.L.toFixed(1)} m</text>`;
  return s + '</svg>';
}

export function mount() {
  AO.mount();
  const models = $('#models');
  if (models) models.innerHTML = MODELS.map((m) => `
    <article class="model"><div class="ph" data-snap="${m.k}"><canvas></canvas>${tag('photo', m.photo)}</div>
      <div class="model-body"><p class="w">${m.who}</p><h3>${m.name}</h3><p class="d">${m.d}</p><canvas class="mplan" data-plan="${({ m0: 'm30', m1: 'm50', m2: 'm80' })[m.k]}" role="img" aria-label="Plan de la ${m.name}"></canvas><p class="scale-note">Les trois plans à la même échelle</p>
        <dl><div><dt>Surface</dt><dd>${m.inside}</dd></div><div><dt>Couchages</dt><dd>${m.sleeps}</dd></div><div><dt>Construction</dt><dd>Sur devis</dd></div><div><dt>Séjour</dt><dd>Sur demande</dd></div></dl></div></article>`).join('');
  // the plans are drawn once the page's fonts are in, from the same data the 3D cabins are built from (plans.js)
  const drawPlans = () => $$('canvas.mplan').forEach((cv) => { const src = planCard(cv.dataset.plan); cv.width = src.width; cv.height = src.height; cv.getContext('2d').drawImage(src, 0, 0); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(drawPlans);
  CO.mount(); SO.mount(); BO.mount(); EO.mount();
  const list = $('#night .xn-list'), dots = $('#night .xn-dots');
  if (list) list.innerHTML = NIGHT.map((n) => `
    <li class="xn-it"><div class="ph" data-snap="${n.k}"><canvas></canvas>${tag(n.kind, n.what)}</div><div class="xn-cap"><b>${hhmm(n.at)}</b><h3>${n.t}</h3><p>${n.p}</p></div></li>`).join('');
  if (dots) dots.innerHTML = NIGHT.map((n) => `<li>${hhmm(n.at)}</li>`).join('');
  const tiers = $('#build .xb-tiers'), adds = $('#build .xb-adds');
  // r3: the state is said to assistive tech from the start (aria-pressed), and kept in step with the .on class
  if (tiers) tiers.innerHTML = TIERS.map((t, i) => `<button type="button" data-tier="${i}" aria-pressed="${i === 1}"${i === 1 ? ' class="on"' : ''}><b>${t.name}</b><strong>Sur devis</strong><em>${t.note}</em></button>`).join('');
  if (adds) adds.innerHTML = ADDS.map((a) => `<li><button type="button" data-add="${a.k}" aria-pressed="false"><i></i><span><b>${a.name}</b><em>${a.note}</em></span><strong>En option</strong></button></li>`).join('');
}

// ---- drawing a view of the cabin into a canvas on the page ----------------------------------------------------------
// The main renderer draws into the top-left corner of its own canvas (hidden behind the page by then) and the result is
// copied into the section's 2D canvas in the same task. Nothing extra is uploaded to the GPU.
const _size = new THREE.Vector2(), _tq = new THREE.Quaternion(), _Yv = new THREE.Vector3(0, 1, 0);
function orbitCam(cam, o) {
  const t = o.tgt ? G(...o.tgt) : G(1.2, 1.7, 7.2), c = Math.cos(o.pitch);
  cam.position.set(t.x + o.dist * Math.sin(o.yaw) * c, t.y + o.dist * Math.sin(o.pitch), t.z + o.dist * Math.cos(o.yaw) * c);
  cam.up.set(0, 1, 0); cam.lookAt(t); cam.fov = o.fov; cam.near = Math.max(0.3, o.dist - 45); cam.far = o.dist + 140;
}
function view(cv, o) {
  const { renderer, camera, U, scene } = api;
  const r = cv.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return;
  renderer.getSize(_size);
  const k = Math.min(1, _size.x / r.width, _size.y / r.height), w = o.cut ? _size.x : Math.floor(r.width * k), h = o.cut ? _size.y : Math.floor(r.height * k);
  const phi0 = api.turn.phi, tp0 = api.turn.tp, out0 = api.turn.out || 0; api.turn.phi = o.turn || 0; api.turn.tp = 1; api.turn.out = o.out || 0;   // the maquette's turn for this view (0 for every still), every cabin built
  api.sceneAt(o.T ?? 99, o.s);
  setAdds(o.adds || FULL, o.T ?? 99);
  if (o.door !== undefined && api.frontDoor) api.frontDoor(o.door);       // r20: the tour walks out through the front door
  const asp0 = camera.aspect; camera.aspect = w / h;
  if (o.walk) { api.fitKeys(); api.placeCamera(o.s); }
  else {
    if (camera.view && camera.view.enabled) camera.clearViewOffset();   // the walk's lens shift stays in the walk
    if (o.orbit) orbitCam(camera, o.orbit);
    else { camera.position.copy(G(...o.eye)); camera.up.set(0, 1, 0); camera.lookAt(G(...o.look)); camera.fov = o.fov; camera.near = 0.05; camera.far = 200; }
    if (o.turn && o.orbit) { _tq.setFromAxisAngle(_Yv, o.turn); camera.position.sub(CORNER).applyQuaternion(_tq).add(CORNER); camera.quaternion.premultiply(_tq); }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  const e = camera.position; U.uInside.value = e.x > HX && e.x < HX + W && e.z > HZ && e.z < HZ + L && e.y < 5 ? 1 : 0;
  renderer.setViewport(0, _size.y - h, w, h); renderer.setScissor(0, _size.y - h, w, h); renderer.setScissorTest(true);
  // r20: a tour view (js/table-book.js) sets its own eye and look but is lit like the walk inside the cabin
  const walkish = o.walk || o.tour;
  const wild = (walkish || o.world) && api.walkWorld;
  // codex: Select the public walk and its loader rehearsal before the forest and room probe draw.
  U.uWalkDetail.value = Number(!!o.walk && (cv.closest('#inside') !== null || cv.getAttribute('aria-hidden') === 'true'));
  if (walkish && U.uInside.value) renderer.toneMappingExposure *= U.uWalkDetail.value ? 0.99 : 1.08;
  if (wild) api.walkWorld(true, o.s);                                   // the forest outside the windows, not the paper
  if (walkish && api.windowLights) api.windowLights(U.uInside.value > 0.5);   // r3: daylight from the windows, only indoors
  if (walkish && api.probe) api.probe(o.s);                              // r2: the room's own light, captured from inside
  if (api.book) api.book.visible = !!wild;                              // r20: the guestbook on the 50's table, in the walk and the tour only
  const dp = api.deskProps && api.deskProps(), dpv = dp && dp.visible; if (dp) dp.visible = false;   // r16 package 03: the desk's rule, pencil and scalpel stay in the story (in the configurator they showed as slivers at the edges, a judge)
  renderer.render(scene, camera);
  if (dp) dp.visible = dpv;
  if ((walkish || o.fx) && !o.tour && api.shafts) api.shafts(w, h, U.uInside.value > 0.5);   // r16: sun shafts in the forest air (js/shafts.js); not in the evening tour, where the sun is down
  const aoIn = walkish && api.ao && U.uInside.value, aoCfg = !aoIn && o.ao && api.ao;
  if (aoIn) api.ao(w, h);                                               // r3: contact shadow, multiplied over the frame
  else if (aoCfg) api.ao(w, h, 0.6, 0.16, 4, 0.16);                     // r3: the configurator, once its cabin is built
  if (o.dof && api.dof) api.dof(w, h, o.dof[0], o.dof[1], o.dof[2], !!aoIn);   // r20: the lens for the films and the tour, [focus m, blur px, cap px], after the contact shadow
  if (!aoIn && !aoCfg && (walkish || o.fx) && api.vignette) api.vignette(w, h, 0.2);   // r3: outside on the porch, just the lens
  if (walkish && api.sampleHeader && r.top < 40 && r.bottom > 80 && (o.cut || k === 1)) api.sampleHeader(o.cut ? 0 : r.left, o.cut ? 0 : r.top);   // r9: the header reads the walk under it (a cut view is drawn at screen size)
  if (api.book) api.book.visible = false;                               // after the contact shadow and the lens, which read the depth
  U.uProbeOn.value = 0; if (walkish && api.windowLights) api.windowLights(false);
  if (wild) api.walkWorld(false);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, _size.x, _size.y);
  const pr = renderer.getPixelRatio(), tw = Math.round(r.width * pr), th = Math.round(r.height * pr);
  if (cv.width !== tw || cv.height !== th) { cv.width = tw; cv.height = th; }
  if (o.cut) {                                                          // only what lies behind the canvas on the screen
    const x0 = Math.max(0, r.left), y0 = Math.max(0, r.top), x1 = Math.min(_size.x, r.right), y1 = Math.min(_size.y, r.bottom);
    const c2 = cv.getContext('2d'); c2.clearRect(0, 0, tw, th);
    if (x1 > x0 && y1 > y0) c2.drawImage(renderer.domElement, x0 * pr, y0 * pr, (x1 - x0) * pr, (y1 - y0) * pr, (x0 - r.left) * pr, (y0 - r.top) * pr, (x1 - x0) * pr, (y1 - y0) * pr);
  } else cv.getContext('2d').drawImage(renderer.domElement, 0, 0, Math.round(w * pr), Math.round(h * pr), 0, 0, tw, th);
  clearAdds(); api.turn.phi = phi0; api.turn.tp = tp0; api.turn.out = out0;
  camera.aspect = asp0; api.fitKeys(); camera.updateProjectionMatrix();
}

// ---- add-ons in the model: the sauna and the shower are hidden by a box in the house shader, the panels are new -------
// slots 0 and 1 of the hide boxes (cabins.js): each hides everything above its height (9e3: nothing hidden)
const HY = HIDE.HY;
const FULL = { sauna: 1, shower: 1, solar: false };
let solar = null;
const NRM = new THREE.Vector3(-1, 1, 0).normalize();
function buildSolar() {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 384; const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 256, 384); g.addColorStop(0, '#1d2a3f'); g.addColorStop(1, '#101724'); c.fillStyle = g; c.fillRect(0, 0, 256, 384);
  c.strokeStyle = 'rgba(150,170,205,.32)'; c.lineWidth = 2;
  for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(i * 256 / 6, 0); c.lineTo(i * 256 / 6, 384); c.stroke(); }
  for (let j = 1; j < 10; j++) { c.beginPath(); c.moveTo(0, j * 38.4); c.lineTo(256, j * 38.4); c.stroke(); }
  c.strokeStyle = 'rgba(190,200,215,.5)'; c.lineWidth = 1; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(i * 256 / 6 + 21, 0); c.lineTo(i * 256 / 6 + 21, 384); c.stroke(); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.22, metalness: 0.25, envMapIntensity: 1.1 });
  const rim = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.38, metalness: 0.85 });
  const pw = 1.13, pl = 1.72, faceGeo = new THREE.BoxGeometry(pw - 0.04, 0.036, pl - 0.04), rimGeo = new THREE.BoxGeometry(pw, 0.03, pl);
  solar = new THREE.Group(); solar.visible = false; solar.userData.p = [];
  for (let r = 0; r < 2; r++) for (let col = 0; col < 6; col++) {
    const lx = (1.77 + (r - 0.5) * (pw + 0.05)) / Math.SQRT2, lz = 0.25 + pl / 2 + col * (pl + 0.04);
    const p = new THREE.Group(); p.rotation.z = Math.PI / 4;
    const a = new THREE.Mesh(faceGeo, face), b = new THREE.Mesh(rimGeo, rim); a.position.y = 0.012;
    for (const m of [a, b]) { m.castShadow = true; m.receiveShadow = true; p.add(m); }
    const base = G(lx, roofTop(lx), lz).addScaledVector(NRM, 0.085);
    p.userData = { base, i: r * 6 + col };
    solar.add(p); solar.userData.p.push(p);
  }
  api.scene.add(solar);
}
// the panels drop onto the roof on a damped spring, one after another, and lift off when the kit is removed
function solarPose(T, on, t0) {
  let any = false;
  for (const p of solar.userData.p) {
    const u = T - t0 - p.userData.i * 0.055;
    let d, vis;
    if (on) { vis = u >= 0; const z = 0.58, w = 13, wd = w * Math.sqrt(1 - z * z); d = 0.6 * Math.exp(-z * w * Math.max(u, 0)) * Math.cos(wd * Math.max(u, 0)); }
    else { vis = u < 0.4; d = 0.9 * io(u / 0.4); }
    p.visible = vis; any = any || vis;
    p.position.copy(p.userData.base).addScaledVector(NRM, d);
  }
  solar.visible = any;
}
function setAdds(a, T) {
  HY[0] = a.sauna >= 1 ? 9e3 : lerp(DY + 0.004, 3.7, a.sauna);
  HY[1] = a.shower >= 1 ? 9e3 : lerp(DY + 0.004, 2.75, a.shower);
  if (a.solar) solarPose(T, cfg.on.solar, cfg.t.solar); else solar.visible = false;
}
function clearAdds() { HY[0] = HY[1] = 9e3; if (solar) solar.visible = false; }

// ---- stills for the photo slots -----------------------------------------------------------------------------------------
const SNAPS = {
  // stays: Grands Pins golden hour, Eau Dormante from the path, Haut Mélèze from above, Vent Salé at dusk
  t0: { s: 0.445, orbit: { yaw: -0.3, pitch: 0.1, dist: 19, fov: 26, tgt: [2.0, 2.1, 7.5] } },
  t1: { s: 0.47, eye: [7.4, 1.5, 17.6], look: [2.4, 2.3, 11.2], fov: 46 },
  t2: { s: 0.43, orbit: { yaw: -1.0, pitch: 0.52, dist: 22, fov: 28, tgt: [1.0, 2.0, 6.4] } },
  t3: { s: 0.825, eye: [-6.6, FFL + 1.7, 8.2], look: [-1.6, FFL + 1.25, 2.2], fov: 42 },
  // the night
  n0: { s: 0.488, walk: true },
  n1: { s: 0.79, eye: [-0.95, FFL + 1.45, 5.6], look: [-2.55, FFL + 1.05, 1.9], fov: 48 },
  n2: { s: 0.724, walk: true },
  n3: { s: 0.858, walk: true },
  n4: { s: 0.618, walk: true },
  n5: { s: 0.545, walk: true },
  // the cabins: the bed to the glass, the vault, the table
  m0: { s: 0.618, walk: true },
  m1: { s: 0.545, walk: true },
  m2: { s: 0.724, walk: true },
  // each cabin from outside, turned round to the front like the maquette does (the cabins line-up)
  x0: { s: 0.445, turn: -Math.PI / 2, orbit: { yaw: -0.82, pitch: 0.3, dist: 27, fov: 26, tgt: [2.6, 1.6, 6.4] } },
  x1: { s: 0.445, turn: 0, orbit: { yaw: -0.82, pitch: 0.3, dist: 30, fov: 26, tgt: [1.6, 1.8, 6.8] } },
  g0: { s: 0.858, walk: true },
  x2: { s: 0.445, turn: Math.PI / 2, orbit: { yaw: -0.82, pitch: 0.3, dist: 37, fov: 26, tgt: [2.4, 1.5, 9.4] } },
};
function snapAll() { for (const cv of $$('[data-snap] canvas')) view(cv, SNAPS[cv.parentElement.dataset.snap]); }
window.lsk_view = (cv, o) => view(cv, o);   // r20: debug and tools/dusk-film.mjs, any view drawn into a canvas (eye, look, fov, s, T, world)

// ---- Build with us: state, clicks, drag ---------------------------------------------------------------------------
const YAW = [-1.42, -0.12];
const cfg = { tier: 1, on: { sauna: false, shower: false, solar: false }, t: { sauna: -99, shower: -99, solar: -99 }, yaw: -0.78, yawT: -0.78, total: TIERS[1].price, from: TIERS[1].price, tTot: -99, drag: null, t0: null, tb: null, fired: new Set() };
const totalOf = () => TIERS[cfg.tier].price + ADDS.reduce((s, a) => s + (cfg.on[a.k] ? a.price : 0), 0);
const shown = (T) => lerp(cfg.from, cfg.total, io((T - cfg.tTot) / 0.7));
function retotal(T) { cfg.from = shown(T); cfg.total = totalOf(); cfg.tTot = T; }
function toggle(k, T = lastT) { cfg.on[k] = !cfg.on[k]; cfg.t[k] = T; retotal(T); }
function setTier(i, T = lastT) { if (cfg.tier === i) return; cfg.tier = i; cfg.tb = T; retotal(T); }
// the three cabins in the configurator: the maquette's turn that brings each one round, where the camera looks, how far
const CAB = [
  { name: 'Lisière 30', turn: -Math.PI / 2, tgt: [2.4, 1.3, 6.2], k: 0.86, box: () => HIDE.HB[3] },
  { name: 'Lisière 50', turn: 0, tgt: [0.9, 1.4, 6.6], k: 1, box: () => B50 },
  { name: 'Lisière 80', turn: Math.PI / 2, tgt: [2.2, 1.3, 9.2], k: 1.3, box: () => HIDE.HB[2] },
];
const B50 = new THREE.Vector4(HX - 3.9, HZ - 0.6, HX + W + 0.9, HZ + L + PORCH + APRON + 0.9);
// construction order (Architects/12 Sequence Sheet): piles, floor, walls, roof, glass, fit-out, each rising from the
// ground in turn, about ten weeks in under three seconds
const PH_GAP = 0.42, PH_DUR = 0.55, PH_ALL = (PHASES.length - 1) * PH_GAP + PH_DUR;
function setBuild(T) {
  const sc = BO.scrub(), lp = BO.loop();
  if (lp && cfg.tb !== null && T - cfg.tb > lp) cfg.tb = T;          // Commission: it builds again and again, a time lapse
  const u0 = sc !== null ? sc * PH_ALL : cfg.tb === null ? -1 : T - cfg.tb;
  if (u0 >= PH_ALL + 0.05) return false;
  BUILD.box.copy(CAB[cfg.tier].box());
  PHASES.forEach((kinds, k) => { const u = (u0 - k * PH_GAP) / PH_DUR, y = u <= 0 ? -1 : u >= 1 ? 9e3 : lerp(-0.05, 7.5, io(u)); for (const kd of kinds) { const ky = BUILD.ky.get(kd); if (ky) ky.value = y; } });
  const d = BUILD.ky.get('depth'); if (d) d.value = -1;                 // no shadows from the cabin while it goes up
  return true;
}
function clearBuild() { BUILD.box.set(1e4, 1e4, 1e4, 1e4); for (const ky of BUILD.ky.values()) ky.value = 9e3; }
function schedFrame(sec, T) {
  const sc = BO.scrub(), u0 = sc !== null ? sc * PH_ALL : cfg.tb === null ? 0 : T - cfg.tb, lis = $$('.xb-sched li', sec);
  lis.forEach((li, k) => { const f = cfg.tb === null ? 0 : clamp((u0 - k * PH_GAP) / PH_DUR); li.style.setProperty('--k', f.toFixed(3)); li.classList.toggle('on', f > 0 && f < 1); });
  const wk = cfg.tb === null ? 0 : Math.round(10 * clamp(u0 / PH_ALL)), w = $('.xb-week', sec), txt = wk >= 10 ? 'Chantier terminé' : `Chantier · étape ${Math.max(1, Math.ceil(wk * 0.6))} sur 6`;
  if (w && w.textContent !== txt) w.textContent = txt;
  const n = $('.xb-note', sec), nt = `En 3D : la ${CAB[cfg.tier].name}`; if (n && n.textContent !== nt) n.textContent = nt;
}
const built = (k, T) => (cfg.on[k] ? io((T - cfg.t[k]) / 1.1) : 1 - io((T - cfg.t[k]) / 0.6));
function bindBuild() {
  const sec = $('#build'); if (!sec) return;
  for (const b of $$('[data-add]', sec)) b.addEventListener('click', () => toggle(b.dataset.add));
  for (const b of $$('[data-tier]', sec)) b.addEventListener('click', () => setTier(+b.dataset.tier));
  const v = $('.xb-view', sec);
  v.addEventListener('pointerdown', (e) => { cfg.drag = { x: e.clientX, yaw: cfg.yawT }; v.setPointerCapture(e.pointerId); v.classList.add('grab'); });
  v.addEventListener('pointermove', (e) => { if (cfg.drag) cfg.yawT = clamp(cfg.drag.yaw - (e.clientX - cfg.drag.x) * 0.0065, ...YAW); });
  const up = () => { cfg.drag = null; v.classList.remove('grab'); };
  v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
}
// the recorded demo: a cursor drags the cabin round, adds the three add-ons, picks a pack and drags it back.
// Times are seconds after the view is first fully on screen. Only with ?shoot or &demo.
const SCRIPT = [
  { at: 0.4, to: ['view', 0.66, 0.52], move: 0.01 },
  { at: 3.1, to: ['add', 0], move: 0.6, click: () => 'sauna' },
  { at: 4.5, to: ['add', 1], move: 0.55, click: () => 'shower' },
  { at: 5.9, to: ['add', 2], move: 0.55, click: () => 'solar' },
  { at: 7.3, to: ['tier', 0], move: 0.65, click: () => 0 },
  { at: 11.0, to: ['tier', 2], move: 0.65, click: () => 2 },
  { at: 14.7, to: ['view', 0.42, 0.5], move: 0.6 },
  { at: 15.5, drag: [-0.78, -1.2, 1.8], to: ['view', 0.74, 0.5] },
];
const SCRIPT_END = 18.2;
function point(sec, to) {
  const g = $('.xb-grid', sec).getBoundingClientRect();
  let r;
  if (to[0] === 'view') { r = $('.xb-view', sec).getBoundingClientRect(); return [r.left - g.left + r.width * to[1], r.top - g.top + r.height * to[2]]; }
  if (to[0] === 'add') r = $$('[data-add]', sec)[to[1]].querySelector('i').getBoundingClientRect();
  else r = $$('[data-tier]', sec)[to[1]].getBoundingClientRect();
  return [r.left - g.left + Math.min(r.width / 2, 40), r.top - g.top + r.height / 2];
}
function runScript(sec, T) {
  const cur = $('.xb-cur', sec), u = T - cfg.t0;
  // where the cursor is: walk the script, each step eases from the previous point to its own
  let p = point(sec, SCRIPT[0].to), down = false, press = 0;
  for (let i = 1; i < SCRIPT.length; i++) {
    const st = SCRIPT[i], prev = p, q = point(sec, st.to);
    if (u < st.at) break;
    if (st.drag) {
      const k = io((u - st.at) / st.drag[2]); p = [lerp(prev[0], q[0], k), lerp(prev[1], q[1], k)];
      cfg.yaw = cfg.yawT = lerp(st.drag[0], st.drag[1], k);
      if (u <= st.at + st.drag[2] + 0.05) down = true;
    } else {
      const k = io((u - st.at) / st.move); p = [lerp(prev[0], q[0], k), lerp(prev[1], q[1], k)];
      if (st.click) {
        const tc = st.at + st.move + 0.12;
        press = Math.max(press, Math.exp(-Math.pow((u - tc) / 0.09, 2)));
        if (u >= tc && !cfg.fired.has(i)) { cfg.fired.add(i); const what = st.click(); if (typeof what === 'number') setTier(what, cfg.t0 + tc); else toggle(what, cfg.t0 + tc); }
      }
    }
  }
  const o = ss(SCRIPT[0].at, SCRIPT[0].at + 0.4, u) * (1 - ss(SCRIPT_END - 0.4, SCRIPT_END, u));
  cur.style.opacity = o.toFixed(3);
  cur.style.transform = `translate(${p[0].toFixed(1)}px, ${p[1].toFixed(1)}px) scale(${(1 - 0.28 * press).toFixed(3)})`;
  cur.classList.toggle('down', down || press > 0.4);
}
function buildFrame(T, dt, covered) {
  const sec = $('#build'); if (!sec) return;
  const v = $('.xb-view', sec), r = v.getBoundingClientRect();
  const DEMO = api.shoot || new URLSearchParams('').has('demo');
  if (DEMO && cfg.t0 === null && r.top >= 0 && r.top < innerHeight * 0.25 && r.bottom <= innerHeight) { cfg.t0 = T; cfg.tb = T + 0.2; }
  if (!DEMO && cfg.tb === null && r.top < innerHeight * 0.75 && r.bottom > innerHeight * 0.2) cfg.tb = T;   // it builds the first time it comes into view
  if (DEMO && cfg.t0 !== null) runScript(sec, T);
  else cfg.yaw += (cfg.yawT - cfg.yaw) * (1 - Math.exp(-9 * dt));
  schedFrame(sec, T);   // r16: after the script, so "Shown in 3D" names the cabin picked in this same frame
  for (const b of $$('[data-add]', sec)) b.classList.toggle('on', cfg.on[b.dataset.add]);
  for (const b of $$('[data-tier]', sec)) b.classList.toggle('on', +b.dataset.tier === cfg.tier);
  const tot = $('.xb-total strong', sec), txt = 'Sur devis'; if (tot.textContent !== txt) tot.textContent = txt;
  if (!covered || r.bottom < 0 || r.top > innerHeight || (BO.viewHidden && BO.viewHidden())) return;
  const ph = api.phone(), c = CAB[cfg.tier], building = setBuild(T);
  view($('canvas', v), { s: 0.445, T: T + 99, turn: c.turn, adds: { sauna: built('sauna', T), shower: built('shower', T), solar: cfg.tier === 1 },
    orbit: { yaw: cfg.yaw, pitch: ph ? 0.42 : 0.38, dist: (ph ? 36 : 31) * c.k, fov: 26, tgt: c.tgt }, ao: !building });
  if (building) clearBuild();
}

// ---- About: the film slot plays a slow move round the cabin --------------------------------------------------------------
const filmOpts = (T) => { const u = (T % 8) / 8; return { s: 0.445, T: T + 99, orbit: { yaw: lerp(-1.05, -0.45, io(u)), pitch: lerp(0.2, 0.12, u), dist: lerp(26, 21, io(u)), fov: 24, tgt: [1.2, 2.1, 7.0] } }; };
function aboutFrame(T, covered) {
  if (AO.on) { AO.frame(T, covered, view, filmOpts); return; }
  const f = $('#about .about-film'); if (!f) return;
  const r = f.getBoundingClientRect();
  f.style.setProperty('--p', ((T % 8) / 8).toFixed(4));
  if (covered && r.bottom > 0 && r.top < innerHeight) {
    const u = (T % 8) / 8;
    view($('canvas', f), { s: 0.445, T: T + 99, orbit: { yaw: lerp(-1.05, -0.45, io(u)), pitch: lerp(0.2, 0.12, u), dist: lerp(26, 21, io(u)), fov: 24, tgt: [1.2, 2.1, 7.0] } });
  }
}
// ---- Stays: the two columns drift at different speeds, the captions arrive late --------------------------------------
const FILM = 9;                                                       // seconds per site film
function pushed(sn, u) {
  const e = io(u);
  if (sn.orbit) return { ...sn, orbit: { ...sn.orbit, yaw: sn.orbit.yaw + 0.16 * (e - 0.5), dist: sn.orbit.dist * (1.08 - 0.14 * e) } };
  const eye = sn.eye.map((v, i) => lerp(v, sn.look[i], 0.06 + 0.12 * e));
  return { ...sn, eye };
}
function staysFrame(T = 0, covered = false) {
  if (SO.on) { SO.frame(T, covered, view, SNAPS, pushed); return; }
  const vh = innerHeight, cards = $$('#stays .site');
  let best = -1, bd = 1e9;
  cards.forEach((it, i) => { const b = it.querySelector('.ph').getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh / 2); if (b.bottom > 0 && b.top < vh && d < bd) { bd = d; best = i; } });
  const u = (T % FILM) / FILM;
  cards.forEach((it, i) => it.querySelector('.ph').style.setProperty('--p', i === best ? u.toFixed(4) : '0'));
  if (covered && best >= 0) { const ph = cards[best].querySelector('.ph'); view($('canvas', ph), pushed(SNAPS[ph.dataset.snap], u)); }
  $$('#stays .site').forEach((it, i) => {
    const b = it.getBoundingClientRect(), c = (b.top + b.height / 2 - vh / 2) / vh;
    it.querySelector('.ph').style.transform = `translateY(${(c * (i % 2 ? -46 : 28)).toFixed(1)}px)`;
    const cap = it.querySelector('.site-cap'), k = ss(vh * 0.98, vh * 0.7, b.bottom - b.height * 0.2);
    cap.style.opacity = k.toFixed(3); cap.style.transform = `translateY(${((1 - k) * 14).toFixed(1)}px)`;
  });
}

// ---- Inside the Lisière 50: the scroll through the section walks the story's camera from the steps up to the loft ----
const WALK = [   // Sam's route, Nov 24: in by the front door, the bedroom, the wet room, round the room, up to the loft
  { a: 0.49, b: 0.53, k: '01 Auvent', t: 'Deux marches, et l’on est sous le toit.', n: 'Le toit déborde d’1,8 mètre au-delà du vitrage. La porte en chêne s’ouvre vers l’extérieur, à la nordique.' },
  { a: 0.534, b: 0.556, k: '02 Séjour', t: 'Une pièce sous un toit pentu.', n: 'Cinq mètres sous le faîtage. La mezzanine repose sur le bloc central.' },
  { a: 0.6, b: 0.636, k: '03 Chambre', t: 'Le lit fait face aux arbres.', n: 'Un grand lit sous la voûte, une fenêtre basse aussi large que le lit, un mur de rangements.' },
  { a: 0.672, b: 0.688, k: '04 Salle d’eau', t: 'Une douche à l’italienne derrière le verre.', n: 'Une vasque en pierre sur chêne et une fenêtre sur les arbres au-dessus de la douche.' },
  { a: 0.706, b: 0.738, k: '05 Cuisine', t: 'Cuisiner, manger, regarder les arbres.', n: 'Une table en chêne pour quatre, le poêle dans l’angle, la banquette dans sa fenêtre basse.' },
  { a: 0.768, b: 0.818, k: '06 Mezzanine', t: 'Par l’échelle, sous le faîtage.', n: 'Deux lits sur le bloc central, ouverts sur les deux extrémités de la voûte.' },
  { a: 0.842, b: 0.872, k: '07 Le soir', t: 'Retour dehors, près du feu.', n: 'La guirlande allumée au-dessus de la terrasse, le brasero en flammes, les arbres qui s’assombrissent.' },   // r16: the walk's way out
];
const WSTOP = [0.49, 0.53, 0.59, 0.662, 0.7, 0.742, 0.868];
const W0 = 0.492, W1 = 0.868;   // r16: the walk now runs on out to the porch (it stopped at 0.812, the loft)
const wclock = (s) => { const m = Math.round(lerp(19 * 60 + 2, 20 * 60 + 14, clamp((s - 0.44) / 0.43))); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
let wcap = -1, insideTop = false;
export const topLight = () => insideTop;
// for recording and scoring: the page scroll (1 to 2) at which the walk reaches walk time w (W0 to W1), worked
// out from the section as it is laid out now, so captures land on the same stop whatever the sections above do
_dbg.walkS = (w) => { const sec = document.querySelector('#inside'); if (!sec || !window.lsk_sAt) return null; const h = sec.getBoundingClientRect().height, vh = innerHeight, lag = CW.lag(vh); return window.lsk_sAt('#inside', ((w - W0) / (W1 - W0) * (h - 2 * vh - lag) + lag) / vh); };
function insideFrame(T, covered) {
  const sec = $('#inside'); if (!sec) return;
  const r = sec.getBoundingClientRect(), vh = innerHeight;
  CW.frame(sec, r, vh);   // ?cwalk=: the handoff from the cabins
  insideTop = false;
  if (r.bottom < 0 || r.top > vh) return;
  // the walk ends a screen before the section does: its last view stays pinned while the 50's plan slides up over it
  // r20 (Sam: "the frame of the outside slightly changes, it shifts"): s stops a hair short of W1. At exactly 0.868
  // placeCamera steps past the last walk key into the story's first fit key, whose branch clears the lens shift that
  // keeps the walls upright, so the held porch view jumped on the very frame the 50's plan began to slide over it
  const lag = CW.lag(vh);   // ?cwalk=: the walk holds its first view while the handoff plays
  const p = clamp((-r.top - lag) / Math.max(1, r.height - 2 * vh - lag)), s = Math.min(lerp(W0, W1, p), W1 - 1e-4);
  let ci = -1; WALK.forEach((c, i) => { if (s >= c.a - 0.006 && s <= c.b + 0.006) ci = i; });
  const cap = $('.inside-cap', sec);
  if (ci >= 0) {
    const c = WALK[ci]; if (ci !== wcap) { $('.k', cap).textContent = c.k; $('h3', cap).textContent = c.t; $('.n', cap).textContent = c.n; wcap = ci; }
    const o = ss(c.a - 0.004, c.a + 0.01, s) * (1 - ss(c.b - 0.01, c.b + 0.004, s));
    cap.style.opacity = o.toFixed(3); cap.style.transform = `translateY(${((1 - o) * 14).toFixed(1)}px)`;
  } else cap.style.opacity = 0;
  let ri = 0; while (ri < WSTOP.length - 2 && s >= WSTOP[ri + 1]) ri++;
  if (s > 0.836) ri = 0;   // r16: back out on the porch
  $$('.inside-rail li', sec).forEach((li, i) => li.classList.toggle('on', i === ri));
  $('.inside-rail', sec).style.setProperty('--p', p.toFixed(4));
  const ck = $('.inside-clock', sec), txt = wclock(s); if (ck.textContent !== txt) ck.textContent = txt;
  const over = sec.nextElementSibling ? sec.nextElementSibling.getBoundingClientRect().top : vh;
  // the header stays light over the dark stage, and goes back to paper as soon as the 50's plan has slid up under it
  // (Sam, Nov 24: a shadow under the header over the plan, "make sure the navigation contrast is consistent")
  insideTop = r.top <= -CW.headAt(vh) && r.bottom > 64 && over > 64;
  if (covered && over > 0 && !CW.covered(r)) view($('canvas', sec), { s, walk: true, T: T + 99 });
}

// ---- A night at Lisière: the clock and the colour follow whichever photo is in the middle of the screen -----------------
function nightFrame() {
  const sec = $('#night'); if (!sec) return;
  const vh = innerHeight, its = $$('.xn-it', sec), mid = vh * (api.phone() ? 0.56 : 0.5);
  const ys = its.map((it) => { const b = it.querySelector('.ph').getBoundingClientRect(); return b.top + b.height / 2; });
  let f = 0;
  if (mid <= ys[0]) f = 0; else if (mid >= ys[ys.length - 1]) f = ys.length - 1;
  else for (let i = 0; i < ys.length - 1; i++) if (mid >= ys[i] && mid < ys[i + 1]) f = i + (mid - ys[i]) / (ys[i + 1] - ys[i]);
  const i = Math.min(Math.floor(f), NIGHT.length - 2), u = ss(0.3, 0.7, f - i);
  const m = lerp(NIGHT[i].at, NIGHT[i + 1].at, u);
  const clock = $('.xn-clock', sec), txt = hhmm(m); if (clock.textContent !== txt) clock.textContent = txt;
  const n = Math.round(f), now = $('.xn-now', sec); if (now.textContent !== NIGHT[n].t) now.textContent = NIGHT[n].t;
  $$('.xn-dots li', sec).forEach((li, j) => li.classList.toggle('on', j === n));
  $('.xn-dots', sec).style.setProperty('--p', (f / (NIGHT.length - 1)).toFixed(4));
  const a = NBG[i], b = NBG[i + 1], col = a.map((x, j) => Math.round(lerp(x, b[j], u)));
  sec.style.setProperty('--nbg', `rgb(${col.join(',')})`);
  its.forEach((it, j) => {
    const c = (ys[j] - mid) / vh, ph = it.querySelector('.ph');
    ph.style.transform = `translateY(${(c * 36).toFixed(1)}px)`;
    const k = ss(0.75, 0.1, Math.abs(c));
    it.querySelector('.xn-cap').style.opacity = (0.25 + 0.75 * k).toFixed(3);
  });
}

// ---- the maquette in the Cabins section: the story's corner view, turned with the arrows -----------------------------
// the 30 is a quarter turn one way, the 80 a quarter turn the other, the 50 in the middle (the story's turn angles)
const MAQ = [{ k: 'm0', phi: -Math.PI / 2, name: 'Lisière 30', line: 'Pour une ou deux personnes · 31 m² · 2 couchages' },
  { k: 'm1', phi: 0, name: 'Lisière 50', line: 'Pour une famille · 50 m² · 4 couchages' }, { k: 'm2', phi: Math.PI / 2, name: 'Lisière 80', line: 'For a group · 82 m² · 8 couchages' }];
const maq = { i: 1, phi: 0, t0: null, fired: new Set(), press: -9, dir: 1 };
function maqGo(d, T = lastT) { const i = clamp(maq.i + d, 0, 2); if (i === maq.i) return; maq.i = i; maq.press = T; maq.dir = d; }
function bindMaq() {
  const v = $('.maq-view'); if (!v) return;
  $('.maq-arrow.prev', v).addEventListener('click', () => maqGo(-1));
  $('.maq-arrow.next', v).addEventListener('click', () => maqGo(1));
}
// the recorded demo: next (the 80), back (the 50), back (the 30), next (the 50). Seconds after the view is fully on screen.
const MAQ_SCRIPT = [[1.0, 1], [4.0, -1], [6.4, -1], [9.4, 1]];
function maqFrame(T, dt, covered) {
  const v = $('.maq-view'); if (!v) return;
  if (CO.ownsMaq) { CO.frame(T, covered, view, SNAPS, maq); return; }
  if (CO.on) CO.frame(T, covered, view, SNAPS, maq);
  const r = v.getBoundingClientRect();
  if (api.shoot && maq.t0 === null && r.top >= 0 && r.top < innerHeight * 0.4 && r.bottom <= innerHeight) maq.t0 = T;
  if (api.shoot && maq.t0 !== null) MAQ_SCRIPT.forEach(([at, d], j) => { if (T - maq.t0 >= at && !maq.fired.has(j)) { maq.fired.add(j); maqGo(d, maq.t0 + at); } });
  maq.phi += (MAQ[maq.i].phi - maq.phi) * (1 - Math.exp(-4.2 * dt));
  const m = MAQ[maq.i], nm = $('.maq-name', v);
  if (nm.dataset.k !== m.k) { nm.dataset.k = m.k; nm.innerHTML = `<b>${m.name}</b><span>${m.line}</span>`; }
  const prev = $('.maq-arrow.prev', v), next = $('.maq-arrow.next', v);
  prev.disabled = maq.i === 0; next.disabled = maq.i === 2;
  const pr = Math.exp(-Math.pow((T - maq.press - 0.08) / 0.1, 2));
  prev.style.transform = next.style.transform = '';
  if (pr > 0.05) (maq.dir > 0 ? next : prev).style.transform = `translateY(-50%) scale(${(1 - 0.14 * pr).toFixed(3)})`;
  $$('#models .model').forEach((c, j) => c.classList.toggle('on', j === maq.i));
  if (!covered || r.bottom < 0 || r.top > innerHeight) return;
  view($('canvas', v), { s: 0.44, walk: true, T: T + 99, turn: maq.phi });
}

// ---- hooks called by main.js ------------------------------------------------------------------------------------------
export function ready(a) {
  api = a;
  buildSolar();
  bindBuild();
  bindMaq();
  CO.bind((i) => maqGo(i - maq.i));
  if (TBK.ON) TBK.ready(api, view);
  snapAll();
}
export function frame(T, sp, covered) {
  if (!api) return;
  const dt = clamp(T - lastT, 0, 0.1); lastT = T;
  aboutFrame(T, covered);
  insideFrame(T, covered);
  if (TBK.ON) TBK.frame(T);
  if (EO.on) EO.frame(T);
  staysFrame(T, covered);
  nightFrame();
  maqFrame(T, dt, covered);
  buildFrame(T, dt, covered);
}
_dbg.opt = { cfg, snapAll, toggle, setTier };
window.lsk_view = (cv, o) => view(cv, o);   // for reference stills (tools/dusk-still.sh): any camera, any time of day

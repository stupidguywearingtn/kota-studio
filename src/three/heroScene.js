/* Scène 3D du hero Kota Studio : MacBook Pro + iPhone 15 Pro Max qui montrent
   les VRAIS sites clients en ligne, en version desktop dans le MacBook et en
   version mobile dans l'iPhone, synchronisés (même site en même temps).
   Refonte 12/2026 : l'ancien film 16:10 était une compo 9:16 posée au centre
   (bandes crème vides, texte illisible) et pesait 2,2 Mo — remplacé par des
   captures réelles (~100 Ko chacune) qui défilent dans un canvas.
   Modèles Sketchfab CC BY 4.0 — crédits dans le footer du site.
   Chargé en import dynamique : three.js n'entre jamais dans le bundle initial. */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const MAC_SCREEN = "Object_123";
const MAC_LID = "VCQqxpxkUlzqcJI";
const PHONE_SCREEN = "xXDHkMplTIDAXLN";

export function mountHeroScene(container, opts = {}) {
  const {
    macUrl = "/3d/macbook.glb",
    phoneUrl = "/3d/iphone.glb",
    // Un « écran » = un site client : capture longue desktop (1024 px de large)
    // + capture longue mobile (480 px de large), dans public/3d/screens/.
    screens = [
      { desktop: "/3d/screens/telandcash-desktop.webp", mobile: "/3d/screens/telandcash-mobile.webp" },
      { desktop: "/3d/screens/markus-desktop.webp", mobile: "/3d/screens/markus-mobile.webp" },
      { desktop: "/3d/screens/hce-desktop.webp", mobile: "/3d/screens/hce-mobile.webp" },
      { desktop: "/3d/screens/imperium-desktop.webp", mobile: "/3d/screens/imperium-mobile.webp" },
    ],
    onReady = () => {},
    manual = false, // true = pas de boucle rAF (rendu image par image pour les tests)
  } = opts;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 768 ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.9;

  const cam = new THREE.PerspectiveCamera(24, 1, 0.05, 50);

  // Lumières : clé chaude qui porte l'ombre, contre-jour jaune (accent du site), débouchage froid.
  const key = new THREE.DirectionalLight(0xfff4e2, 2.1);
  key.position.set(-1.6, 3.2, 2.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -1.2; key.shadow.camera.right = 1.2;
  key.shadow.camera.top = 1.2; key.shadow.camera.bottom = -1.2;
  key.shadow.camera.near = 0.5; key.shadow.camera.far = 8;
  key.shadow.radius = 6; key.shadow.bias = -0.0004;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xf1e25a, 1.6);
  rim.position.set(2.2, 1.2, -2.4);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xcfe3da, 0.5);
  fill.position.set(2, 0.6, 2.5);
  scene.add(fill);

  // Sol invisible qui ne reçoit que l'ombre : les appareils « posent » sur le tapis vert.
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.32, color: 0x06130d }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const world = new THREE.Group();
  scene.add(world);

  // --- écran du MacBook : canvas 16:10 dans lequel on peint la capture desktop
  // du site courant (défilement + fondu enchaîné entre deux sites).
  const SCR_W = 1024, SCR_H = 640;
  const macCanvas = document.createElement("canvas");
  macCanvas.width = SCR_W;
  macCanvas.height = SCR_H;
  const mctx = macCanvas.getContext("2d");
  mctx.fillStyle = "#f4f3ee";
  mctx.fillRect(0, 0, SCR_W, SCR_H);
  const macTex = new THREE.CanvasTexture(macCanvas);
  macTex.colorSpace = THREE.SRGBColorSpace;
  macTex.anisotropy = 8;
  const macScreenMat = new THREE.MeshBasicMaterial({ map: macTex, toneMapped: false });

  // --- écran de l'iPhone : capture longue mobile du MÊME site, qui défile
  const phoneScreenMat = new THREE.MeshBasicMaterial({ color: 0xf2f2f2, toneMapped: false });
  const PHONE_RATIO = 2.165; // hauteur / largeur de l'écran de l'iPhone 15 Pro Max

  // Chargement progressif : le 1er site d'abord (ce qu'on voit tout de suite),
  // les suivants ensuite, sans bloquer.
  const imgs = screens.map(() => ({ desktop: null, mobile: null }));
  const phoneTex = screens.map(() => null);
  const loadImg = (src) => new Promise((res) => { const im = new Image(); im.decoding = "async"; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  // Chargement à la demande : le site affiché + le suivant seulement
  // (≈ 200 Ko au départ au lieu de tout charger d'un coup).
  const requested = new Set();
  function ensure(i) {
    if (requested.has(i)) return;
    requested.add(i);
    Promise.all([loadImg(screens[i].desktop), loadImg(screens[i].mobile)]).then(([d, m]) => {
      imgs[i].desktop = d;
      imgs[i].mobile = m;
      if (m) {
        const t = new THREE.Texture(m);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        const view = Math.min(1, PHONE_RATIO / (m.naturalHeight / m.naturalWidth));
        t.repeat.set(1, view);
        t.offset.set(0, 1 - view);
        t.userData.view = view;
        t.needsUpdate = true;
        phoneTex[i] = t;
      }
    });
  }
  ensure(0);

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const load = (u) => new Promise((res, rej) => loader.load(u, res, undefined, rej));

  let mac = null, lid = null, phone = null, ready = false;
  const LID_OPEN = 0;
  const LID_CLOSED = 1.93;

  Promise.all([load(macUrl), load(phoneUrl)]).then(([gm, gp]) => {
    // MacBook normalisé : largeur 1 unité
    mac = gm.scene;
    const mb = new THREE.Box3().setFromObject(mac);
    const ms = mb.getSize(new THREE.Vector3());
    const k = 1 / ms.x;
    mac.scale.setScalar(k);
    mac.updateMatrixWorld(true);
    const mb2 = new THREE.Box3().setFromObject(mac);
    const mc = mb2.getCenter(new THREE.Vector3());
    mac.position.set(-mc.x, -mb2.min.y, -mc.z);
    mac.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true;
      if (o.name === MAC_SCREEN) o.material = macScreenMat;
    });
    const macWrap = new THREE.Group();
    macWrap.add(mac);
    macWrap.position.set(-0.08, 0, -0.08);
    macWrap.rotation.y = 0.42;
    world.add(macWrap);

    // charnière : on ré-accroche l'écran à un pivot sur son arête basse
    mac.traverse((o) => { if (!lid && o.name && o.name.startsWith(MAC_LID)) lid = o; });
    if (lid) {
      mac.updateMatrixWorld(true);
      const lb = new THREE.Box3().setFromObject(lid);
      const hingeW = new THREE.Vector3(0, lb.min.y, lb.max.z);
      const parent = lid.parent;
      const hingeL = parent.worldToLocal(hingeW.clone());
      const pivot = new THREE.Group();
      pivot.position.copy(hingeL);
      parent.add(pivot);
      pivot.attach(lid);
      lid = pivot;
    }

    // iPhone : hauteur 0.46 (proportion réelle face au 16 pouces)
    phone = gp.scene;
    const pb = new THREE.Box3().setFromObject(phone);
    const ps = pb.getSize(new THREE.Vector3());
    const pk = 0.56 / ps.y;
    phone.scale.setScalar(pk);
    phone.updateMatrixWorld(true);
    const pb2 = new THREE.Box3().setFromObject(phone);
    const pc = pb2.getCenter(new THREE.Vector3());
    phone.position.sub(pc);
    phone.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true;
      if (o.name === PHONE_SCREEN) o.material = phoneScreenMat;
    });
    const phoneWrap = new THREE.Group();
    const phoneTilt = new THREE.Group();
    phoneTilt.add(phone);
    phone.rotation.y = Math.PI; // le modèle est exporté de dos
    phoneWrap.add(phoneTilt);
    phoneWrap.position.set(0.4, 0.31, 0.34);
    phoneTilt.rotation.set(-0.05, -0.32, -0.08);
    world.add(phoneWrap);
    phone.userData.wrap = phoneWrap;
    phone.userData.tilt = phoneTilt;

    ready = true;
    resize();
  }).catch((e) => console.warn("[hero3d]", e));

  // --- cadrage
  let W = 1, H = 1;
  function resize() {
    W = Math.max(1, container.clientWidth);
    H = Math.max(1, container.clientHeight);
    renderer.setSize(W, H, false);
    cam.aspect = W / H;
    // plus l'écran est étroit, plus on recule
    const a = W / H;
    const d = 2.72 + Math.max(0, 1.35 - a) * 1.25;
    cam.position.set(0.22, 1.0, d);
    cam.lookAt(0.05, 0.3, 0);
    cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  // --- interaction
  let tx = 0, ty = 0, rx = 0, ry = 0;
  const onMove = (e) => {
    tx = (e.clientX / innerWidth - 0.5);
    ty = (e.clientY / innerHeight - 0.5);
  };
  addEventListener("pointermove", onMove, { passive: true });

  let visible = true;
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
  });
  io.observe(container);

  // --- animation
  const ease = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
  const easeIO = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  let t0 = null;
  let announced = false;

  let lastPaint = -1;
  function drawSite(i, prog, alpha) {
    const im = imgs[i] && imgs[i].desktop;
    if (!im) return false;
    const sw = im.naturalWidth;
    const sh = Math.round(sw * (SCR_H / SCR_W));
    const maxY = Math.max(0, im.naturalHeight - sh);
    const sy = Math.round(prog * Math.min(maxY, sh * 2));
    mctx.globalAlpha = alpha;
    mctx.drawImage(im, 0, sy, sw, sh, 0, 0, SCR_W, SCR_H);
    mctx.globalAlpha = 1;
    return true;
  }
  function paintScreen(i, prog, c, next, fade, cyc, tSec) {
    // ~30 images/s suffisent pour un défilement lent : moins d'envois au GPU
    const key = Math.round(tSec * 30) * 100 + i;
    if (key === lastPaint) return;
    lastPaint = key;
    if (!drawSite(i, prog, 1)) return;
    if (c > cyc - fade && next !== i) drawSite(next, 0, (c - (cyc - fade)) / fade);
    macTex.needsUpdate = true;
  }

  function frame(tMs) {
    if (!ready) return;
    if (t0 === null) t0 = tMs;
    const t = (tMs - t0) / 1000;


    // ouverture du capot (entrée)
    const open = reduce ? 1 : ease((t - 0.15) / 1.5);
    if (lid) lid.rotation.x = LID_CLOSED + (LID_OPEN - LID_CLOSED) * open;

    // l'iPhone arrive après, par le bas
    const pin = reduce ? 1 : ease((t - 0.9) / 1.1);
    const pw = phone.userData.wrap;
    pw.position.y = 0.31 - (1 - pin) * 0.35 + (reduce ? 0 : Math.sin(t * 1.3) * 0.012);
    pw.scale.setScalar(0.6 + 0.4 * pin);
    phone.userData.tilt.rotation.z = -0.08 + (reduce ? 0 : Math.sin(t * 0.9) * 0.02);

    // écrans : un site toutes les CYC secondes. Le site est lu en haut 2 s,
    // défile doucement, puis fondu enchaîné vers le suivant (desktop) et coupe
    // franche synchronisée sur l'iPhone.
    const CYC = 7.5, FADE = 0.6;
    const tt = Math.max(0, t - 1.2);
    const n = screens.length;
    let idx = Math.floor(tt / CYC) % n;
    const c = tt % CYC;
    ensure(idx);
    ensure((idx + 1) % n);
    // si le site suivant n'est pas encore chargé, on reste sur le précédent
    if (!imgs[idx].desktop) idx = imgs.findIndex((x) => x.desktop) >= 0 ? imgs.findIndex((x) => x.desktop) : idx;
    const prog = reduce ? 0 : c < 1.6 ? 0 : easeIO(Math.min(1, (c - 1.6) / (CYC - 2.4)));
    paintScreen(idx, prog, c, (idx + 1) % n, FADE, CYC, t);
    const pt = phoneTex[idx] || phoneTex.find(Boolean);
    if (pt) {
      if (phoneScreenMat.map !== pt) {
        phoneScreenMat.map = pt;
        phoneScreenMat.color.set(0xffffff);
        phoneScreenMat.needsUpdate = true;
      }
      const v = pt.userData.view;
      pt.offset.y = (1 - v) - prog * 0.85 * (1 - v);
    }

    // parallaxe souris
    ry += (tx - ry) * 0.05;
    rx += (ty - rx) * 0.05;
    world.rotation.y = ry * 0.22 + (reduce ? 0 : Math.sin(t * 0.25) * 0.03);
    world.rotation.x = rx * 0.05;

    renderer.render(scene, cam);
    if (!announced) {
      announced = true;
      onReady(); // l'image fixe ne s'efface qu'après la 1re image 3D réellement dessinée
    }
  }

  let raf = 0;
  const loop = (ts) => {
    raf = requestAnimationFrame(loop);
    if (visible && !document.hidden) frame(ts);
  };
  if (!manual) raf = requestAnimationFrame(loop);

  return {
    renderAt(sec) { t0 = 0; frame(sec * 1000); },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("pointermove", onMove);
      macTex.dispose();
      phoneTex.forEach((t) => t && t.dispose());
      renderer.dispose();
      pmrem.dispose();
      canvas.remove();
    },
  };
}

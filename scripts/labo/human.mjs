// Filme un site comme un humain qui tient la souris : intro laissée en entier, molette fluide,
// petit arrêt à chaque section (seulement le temps que les animations finissent), curseur visible
// qui bouge, survole, glisse les carrousels et clique sur « ajouter au panier ».
// Horloge virtuelle (vtime.js) : chaque image = exactement 1/60 s de la vie du site, quelle que soit
// la puissance de la machine. Résultat parfaitement fluide, à la vraie vitesse.
//
// Usage : node human.mjs <slug> <url> <outDir> [--w 1920] [--h 1080] [--fps 60] [--speed 1400]
//         [--intro 9] [--maxdur 80] [--plan plan.json] [--crf 16] [--cursor 1]
import puppeteer from "puppeteer-core";
import { spawn } from "node:child_process";
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const [slug, url, outDir] = args;
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i > -1 ? args[i + 1] : d; };
const W = +opt("w", 1920), H = +opt("h", 1080), FPS = +opt("fps", 60);
const plan = opt("plan") ? JSON.parse(fs.readFileSync(opt("plan"), "utf8")) : {};
const SPEED = +(plan.speed || opt("speed", 0)) || Math.round(H * 1.25); // px/s en vitesse de croisière (≈1,25 écran/s)
const INTRO = +(plan.intro || opt("intro", 9));             // durée max de l'intro (s)
const MAXDUR = +(plan.maxdur || opt("maxdur", 80));
const CRF = opt("crf", "16");
const SHOW_CURSOR = opt("cursor", "1") === "1";
const DT = 1000 / FPS;
fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  defaultViewport: null,
  args: ["--no-sandbox", "--hide-scrollbars", "--disable-dev-shm-usage", "--disable-smooth-scrolling",
    "--enable-webgl", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required", "--mute-audio",
    ...(process.env.CHROME_GPU ? [] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]),
    `--window-size=${W},${H}`],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
page.on("pageerror", (e) => console.error("page:", String(e.message).slice(0, 160)));
await page.evaluateOnNewDocument(fs.readFileSync(path.join(HERE, "vtime.js"), "utf8"));
await page.evaluateOnNewDocument(`(() => {
  const mk = () => {
    if (document.getElementById("__cur") || !document.body) return;
    const c = document.createElement("div"); c.id = "__cur";
    c.innerHTML = '<svg width="28" height="28" viewBox="0 0 28 28"><path d="M6 3 L6 22 L10.8 17.6 L14 25 L17.4 23.6 L14.3 16.4 L20.6 16.4 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    c.style.cssText = "position:fixed;left:0;top:0;width:28px;height:28px;margin:-3px 0 0 -6px;z-index:2147483647;pointer-events:none;will-change:transform;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35));display:${SHOW_CURSOR ? "block" : "none"}";
    document.body.appendChild(c);
  };
  window.__curSet = (x, y, s) => { mk(); const c = document.getElementById("__cur"); if (c) c.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")"; };
})();`);
if (plan.prep) await page.evaluateOnNewDocument(plan.prep);
const cdp = await page.createCDPSession();

console.log(slug, "chargement", url);
try { await page.goto(url, { waitUntil: "load", timeout: 90000 }); } catch (e) { console.error("goto:", e.message); }
try { await page.waitForNetworkIdle({ idleTime: 800, timeout: 15000 }); } catch {}
await page.evaluate(() => window.__vt && window.__vt.manual());

// ---------- encodage ----------
const file = `${outDir}/${slug}`;
const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
  "-c:v", "libx264", "-preset", "slow", "-crf", CRF, "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${file}.mp4`]);
let frameNo = 0;
const t0 = Date.now();

// ---------- état souris ----------
let cx = W * 0.64, cy = H * 0.56, press = 1, lastSent = [-1, -1];
async function sendMouse() {
  if (Math.abs(cx - lastSent[0]) > 0.3 || Math.abs(cy - lastSent[1]) > 0.3) {
    lastSent = [cx, cy];
    await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: cx, y: cy });
  }
}

// PNG minuscule -> pixels, pour mesurer si l'écran bouge encore.
function decodePng(buf) {
  let p = 8, w = 0, h = 0, ct = 6; const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString("ascii", p + 4, p + 8);
    if (type === "IHDR") { w = buf.readUInt32BE(p + 8); h = buf.readUInt32BE(p + 12); ct = buf[p + 17]; }
    if (type === "IDAT") idat.push(buf.subarray(p + 8, p + 8 + len));
    p += 12 + len;
  }
  const bpp = ct === 6 ? 4 : 3, raw = zlib.inflateSync(Buffer.concat(idat)), stride = w * bpp;
  const out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, o = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[o + x - bpp] : 0, b = y ? out[o - stride + x] : 0, c = x >= bpp && y ? out[o - stride + x - bpp] : 0;
      let v = raw[src + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[o + x] = v & 255;
    }
  }
  return { w, h, bpp, px: out };
}
let prevSmall = null;
async function motion() {
  const { data } = await cdp.send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: W, height: H, scale: 0.08 } });
  const img = decodePng(Buffer.from(data, "base64"));
  let d = 0;
  if (prevSmall && prevSmall.length === img.px.length) { for (let i = 0; i < img.px.length; i++) d += Math.abs(img.px[i] - prevSmall[i]); d /= img.px.length; }
  else d = 99;
  prevSmall = img.px;
  return d;
}

// Une image : la souris est envoyée, l'horloge du site avance de 1/60 s, on capture.
async function tick(watch = false) {
  await sendMouse();
  await page.evaluate((dt, x, y, s) => { window.__curSet && window.__curSet(x, y, s); return window.__vt ? window.__vt.step(dt) : null; }, DT, cx, cy, press);
  const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 94, optimizeForSpeed: false });
  const buf = Buffer.from(data, "base64");
  if (frameNo === Math.round(FPS * 1.5)) fs.writeFileSync(`${file}-poster.jpg`, buf);
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  frameNo++;
  if (frameNo % (FPS * 2) === 0) console.log(`  ${(frameNo / FPS).toFixed(0)} s filmées (${((Date.now() - t0) / 1000).toFixed(0)} s réelles)`);
  return watch ? motion() : 0;
}
const elapsed = () => frameNo / FPS;
const rnd = (() => { let s = 12345; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

// Attendre que l'écran se calme (animations finies), sans jamais rester planté.
async function waitQuiet(min, max, thr = 1.2) {
  let calm = 0; const need = Math.round(FPS * 0.2);
  const n0 = frameNo;
  prevSmall = null;
  while ((frameNo - n0) / FPS < max) {
    const d = await tick(true);
    calm = d < thr ? calm + 1 : 0;
    if ((frameNo - n0) / FPS >= min && calm >= need) break;
  }
}

// Déplacement de souris humain : courbe légère, accélération/freinage « minimum-jerk ».
async function moveTo(x, y, dur) {
  const x0 = cx, y0 = cy, dist = Math.hypot(x - x0, y - y0);
  if (dist < 2) return;
  dur = dur || 0.28 + dist / 2600;
  const n = Math.max(2, Math.round(dur * FPS));
  const bend = (rnd() - 0.5) * 0.25 * dist;
  const nx = -(y - y0) / dist, ny = (x - x0) / dist;
  for (let i = 1; i <= n; i++) {
    const t = i / n, e = t * t * t * (10 - 15 * t + 6 * t * t), arc = Math.sin(Math.PI * e) * bend;
    cx = x0 + (x - x0) * e + nx * arc; cy = y0 + (y - y0) * e + ny * arc;
    await tick();
  }
}
async function click(hold = 0.09) {
  console.log(`  clic à ${elapsed().toFixed(1)} s (${Math.round(cx)},${Math.round(cy)})`);
  press = 0.86;
  await cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x: cx, y: cy, button: "left", clickCount: 1 });
  for (let i = 0; i < Math.round(hold * FPS); i++) await tick();
  await cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: cx, y: cy, button: "left", clickCount: 1 });
  press = 1; await tick();
}
async function key(k, code, kc) {
  await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: kc });
  await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: kc });
}

// Molette : on envoie de petits crans à chaque image, avec démarrage doux et freinage court,
// comme un doigt qui fait rouler la molette. Vitesse constante au milieu => défilement linéaire.
async function wheel(dy, dx = 0, speed = SPEED) {
  const dist = Math.hypot(dy, dx); if (dist < 1) return;
  const acc = 0.22, dec = 0.3;
  const cruise = Math.max(0, dist / speed - (acc + dec) / 2);
  const T = acc + cruise + dec;
  const pos = (t) => { // fraction parcourue 0..1
    const v = 1 / (cruise + (acc + dec) / 2);
    if (t <= 0) return 0; if (t >= T) return 1;
    if (t < acc) return (v * t * t) / (2 * acc);
    if (t < acc + cruise) return (v * acc) / 2 + v * (t - acc);
    const r = T - t; return 1 - (v * r * r) / (2 * dec);
  };
  const n = Math.max(1, Math.round(T * FPS));
  let sent = 0; const ax = cx, ay = cy;
  for (let i = 1; i <= n; i++) {
    const want = pos(i / FPS), d = want - sent; sent = want;
    // la main bouge un tout petit peu pendant qu'elle scrolle
    cx = ax + Math.sin(frameNo / 23) * 3; cy = ay + Math.sin(frameNo / 31) * 2;
    if (d > 0) await cdp.send("Input.dispatchMouseEvent", { type: "mouseWheel", x: cx, y: cy, deltaX: dx * d, deltaY: dy * d });
    await tick();
  }
}

// ---------- lecture de la page ----------
const info = () => page.evaluate((vh) => {
  const docMax = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0) - innerHeight;
  const tops = [];
  const sel = "section, footer, header + *, main > *, [class*='section'], [class*='Section'], .pin-spacer";
  for (const el of document.querySelectorAll(sel)) {
    const r = el.getBoundingClientRect();
    if (r.height < vh * 0.35 || r.width < innerWidth * 0.5) continue;
    tops.push(Math.round(r.top + scrollY));
  }
  const buys = [];
  const BUY = /(add to (cart|bag|basket)|ajouter|au panier|buy now|acheter|add\b|\+ ?cart|commander|order now)/i;
  for (const el of document.querySelectorAll("button, [role=button]")) {
    const t = ((el.innerText || "") + " " + (el.getAttribute("aria-label") || ""));
    const r = el.getBoundingClientRect();
    if (BUY.test(t) && r.width > 20 && r.height > 16) buys.push(Math.round(r.top + scrollY));
  }
  return { y: scrollY, max: docMax, tops, buys: buys.sort((a, b) => a - b) };
}, H);

// Éléments intéressants visibles : boutons d'achat, cartes produits, carrousels.
const candidates = () => page.evaluate(() => {
  const vis = (r) => r.width > 24 && r.height > 16 && r.top > 60 && r.bottom < innerHeight - 40 && r.left > 20 && r.right < innerWidth - 20;
  const out = { buy: [], hover: [], nav: [], carousel: null };
  const BUY = /(add to (cart|bag|basket)|ajouter|au panier|buy now|acheter|add\b|\+ ?cart|commander|order now)/i;
  for (const el of document.querySelectorAll("button, [role=button], a, [class*=card], [class*=product], [class*=Card]")) {
    const r = el.getBoundingClientRect(); if (!vis(r)) continue;
    const cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity < 0.3) continue;
    const txt = ((el.innerText || "") + " " + (el.getAttribute("aria-label") || "")).trim().slice(0, 80);
    const isBtn = el.tagName === "BUTTON" || el.getAttribute("role") === "button";
    const c = { x: r.left + r.width / 2, y: r.top + r.height / 2, txt, w: r.width, h: r.height };
    if (isBtn && BUY.test(txt)) out.buy.push(c);
    else if (isBtn && /(^|\s)(next|suivant|→|›)/i.test(txt) && r.width < 120) out.nav.push(c);
    else if (r.width < innerWidth * 0.6 && r.height < innerHeight * 0.7) out.hover.push(c);
  }
  for (const el of document.querySelectorAll("*")) {
    const cs = getComputedStyle(el);
    if (/(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 80) {
      const r = el.getBoundingClientRect(); if (r.top > 40 && r.bottom < innerHeight - 20 && r.height > 120) { out.carousel = { x: r.left + r.width / 2, y: r.top + r.height / 2, room: el.scrollWidth - el.clientWidth }; break; }
    }
  }
  return out;
});

async function interact(stopIdx) {
  if (plan.noInteract) return;
  const c = await candidates();
  // Flèches « suivant » (carrousel du héros, saveurs…) : deux clics, une seule fois dans la vidéo.
  if (c.nav.length && !navDone) {
    navDone = true;
    const b = c.nav[0];
    await moveTo(b.x, b.y);
    for (let k = 0; k < 2; k++) { for (let i = 0; i < 6; i++) await tick(); await click(); await waitQuiet(0.5, 1.0); }
    return;
  }
  // Boutons d'achat : jusqu'à 3 ajouts d'affilée pour montrer le panier qui se remplit.
  if (c.buy.length && clicks < (plan.maxClicks ?? 4)) {
    const list = c.buy.sort((a, b) => a.x - b.x || a.y - b.y);
    const n = Math.min(list.length, plan.clicksPerStop ?? 3, (plan.maxClicks ?? 4) - clicks);
    const step = Math.max(1, Math.floor(list.length / n));
    for (let k = 0; k < n; k++) {
      const b = list[(k * step) % list.length];
      await moveTo(b.x + (rnd() - 0.5) * Math.min(14, b.w / 4), b.y + (rnd() - 0.5) * Math.min(6, b.h / 4));
      for (let i = 0; i < 5; i++) await tick();
      await click(); clicks++;
      await waitQuiet(0.35, 0.9);
    }
    if (plan.escapeAfterBuy) { await key("Escape", "Escape", 27); await waitQuiet(0.2, 0.6); }
    return;
  }
  if (c.carousel && carousels < 2) {
    carousels++;
    await moveTo(c.carousel.x, c.carousel.y);
    const room = Math.min(c.carousel.room, W * 0.7);
    await wheel(0, room, SPEED * 0.8);
    await waitQuiet(0.2, 0.6);
    await wheel(0, -room * 0.6, SPEED * 0.8);
    return;
  }
  if (c.hover.length && stopIdx % 2 === 1) {
    const h = c.hover[Math.floor(rnd() * c.hover.length)];
    await moveTo(h.x, h.y);
    await waitQuiet(0.25, 0.7);
  }
}
let navDone = false;
let clicks = 0, carousels = 0;

// ---------- scénario ----------
// 1) L'intro joue en entier : on attend que l'écran ne bouge plus (ou INTRO s max).
for (let i = 0; i < 6; i++) await tick();
// Écran de chargement / intro plein écran encore présent ? On le laisse finir.
const loaderUp = () => page.evaluate(() => {
  for (const el of document.querySelectorAll("[class*=load], [id*=load], [class*=Load], [class*=intro], [id*=intro], [class*=splash], [class*=preload], [class*=curtain]")) {
    if (el === document.body || el === document.documentElement || el.tagName === "MAIN" || /loaded|lazyload|download/i.test(el.className + " " + el.id)) continue;
    if (el.contains(document.querySelector("main, section"))) continue;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (r.width >= innerWidth * 0.8 && r.height >= innerHeight * 0.8 && cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity > 0.05) return true;
  }
  return false;
});
while (elapsed() < INTRO && (await loaderUp())) for (let i = 0; i < 6; i++) await tick();
await waitQuiet(1.0, Math.max(1.5, INTRO - elapsed()), 0.8);
// petite entrée de la souris pour réveiller les effets de survol / parallaxe
await moveTo(W * 0.56, H * 0.5, 0.6);
// Scénario d'actions précis (configurateurs) : plan.actions = [{click:"sel"}, {hover:"sel"}, {drag:"sel", dx, dy},
// {key:"ArrowRight"}, {wheel:px}, {wait:s}, {eval:"js"}]. Chaque sélecteur vise le premier élément visible.
async function where(sel) {
  return page.evaluate((sel) => {
    for (const el of document.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (r.width > 4 && r.height > 4 && cs.visibility !== "hidden" && r.bottom > 0 && r.top < innerHeight) return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    return null;
  }, sel);
}
const KC = { ArrowRight: 39, ArrowLeft: 37, ArrowDown: 40, ArrowUp: 38, Escape: 27, Enter: 13, " ": 32, "1": 49, "2": 50, "3": 51, "4": 52, "5": 53, "6": 54 };
async function runActions(list, limit) {
for (const a of list || []) {
  if (elapsed() > limit) break;
  try {
    if (a.click || a.hover) {
      const p = await where(a.click || a.hover);
      if (!p) { console.log("  introuvable :", a.click || a.hover); continue; }
      await moveTo(p.x, p.y);
      for (let i = 0; i < 5; i++) await tick();
      if (a.click) await click();
      await waitQuiet(a.min ?? 0.35, a.max ?? 1.4);
    } else if (a.drag) {
      const p = (await where(a.drag)) || { x: W / 2, y: H / 2 };
      await moveTo(p.x, p.y);
      press = 0.86;
      await cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x: cx, y: cy, button: "left", clickCount: 1 });
      const x0 = cx, y0 = cy, n = Math.round((a.dur || 1.2) * FPS);
      for (let i = 1; i <= n; i++) { const t = i / n, e = t * t * (3 - 2 * t); cx = x0 + (a.dx || 0) * e; cy = y0 + (a.dy || 0) * e; await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: cx, y: cy, button: "left", buttons: 1 }); lastSent = [cx, cy]; await tick(); }
      await cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: cx, y: cy, button: "left", clickCount: 1 });
      press = 1; await waitQuiet(0.3, 1.0);
    } else if (a.key) { await key(a.key, a.key, KC[a.key] || 0); await waitQuiet(a.min ?? 0.4, a.max ?? 1.4); }
    else if (a.wheel) { await wheel(a.wheel); await waitQuiet(a.min ?? 0.3, a.max ?? 1.2); }
    else if (a.wait) { for (let i = 0; i < a.wait * FPS; i++) await tick(); }
    else if (a.eval) { await page.evaluate(a.eval); await waitQuiet(a.min ?? 0.3, a.max ?? 1.2); }
  } catch (e) { console.log("  action ratée :", JSON.stringify(a), e.message); }
}
}
await runActions(plan.actions, MAXDUR);
if (!plan.actions) await interact(-1);
for (let i = 0; i < FPS * 0.4; i++) await tick();
if (plan.noScroll) { await waitQuiet(0.5, 1.0); ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await browser.close();
  console.log(`ok ${slug} : ${(frameNo / FPS).toFixed(1)} s (actions seules)`); process.exit(0); }

let pg = await info();
if (pg.max > 200) {
  // 2a) Page qui défile : arrêts aux débuts de sections.
  const stops = [...new Set(pg.tops)].filter((t) => t > H * 0.4 && t < pg.max - 40).sort((a, b) => a - b);
  const clean = [];
  for (const t of stops) if (!clean.length || t - clean[clean.length - 1] > H * 0.55) clean.push(t);
  if (!clean.length) for (let y = H * 0.9; y < pg.max; y += H * 0.9) clean.push(Math.round(y));
  clean.push(pg.max);
  // Arrêts « boutique » : la première rangée de boutons d'achat de chaque zone, placée aux 2/3 de l'écran.
  let lastBuy = -1e9;
  for (const b of pg.buys) {
    if (b - lastBuy < H * 1.2) continue; lastBuy = b;
    const st = Math.round(Math.min(pg.max, Math.max(0, b - H * 0.62)));
    for (let k = clean.length - 1; k >= 0; k--) if (Math.abs(clean[k] - st) < H * 0.45 && clean[k] !== pg.max) clean.splice(k, 1);
    clean.push(st);
  }
  clean.sort((a, b) => a - b);
  console.log(`  défilement fenêtre : ${pg.max}px, ${clean.length} arrêts`);
  let i = 0;
  for (const stop of clean) {
    if (elapsed() > MAXDUR) break;
    pg = await info();
    const dy = Math.min(stop, pg.max) - pg.y;
    if (dy > 20) await wheel(dy);
    await waitQuiet(0.22, 1.1);
    // retour de la souris vers sa zone de repos si elle est partie survoler
    await interact(i++);
    if (Math.abs(cx - W * 0.6) > W * 0.2) await moveTo(W * 0.6 + (rnd() - 0.5) * 80, H * 0.55 + (rnd() - 0.5) * 60);
    const now = await info();
    if (now.y >= now.max - 4 && stop < clean[clean.length - 1]) { /* déjà en bas */ }
  }
} else {
  // 2b) Site piloté à la molette (WebGL sans barre de défilement) : crans d'un écran, arrêt quand plus rien ne bouge.
  console.log("  site piloté à la molette");
  let still = 0, i = 0;
  while (elapsed() < MAXDUR && still < 2) {
    await wheel(H * 0.9);
    const n0 = frameNo; await waitQuiet(0.25, 1.4);
    still = frameNo - n0 <= FPS * 0.3 ? still + 1 : 0;
    if (rnd() < 0.5) await moveTo(W * (0.3 + rnd() * 0.4), H * (0.35 + rnd() * 0.3));
    i++;
  }
}
// 2c) Actions de fin (ex. ouvrir le formulaire de rendez-vous), même si la durée max est atteinte.
await runActions(plan.after, MAXDUR + 12);
// 3) Fin : on laisse respirer.
await waitQuiet(0.5, 1.0);
for (let i = 0; i < FPS * 0.4; i++) await tick();

ff.stdin.end();
await new Promise((r) => ff.on("close", r));
await browser.close();
const run = (cmd, a) => new Promise((r) => spawn(cmd, a, { stdio: "ignore" }).on("close", r));
if (fs.existsSync(`${file}-poster.jpg`)) { await run("ffmpeg", ["-y", "-loglevel", "error", "-i", `${file}-poster.jpg`, "-q:v", "82", `${file}-poster.webp`]); fs.rmSync(`${file}-poster.jpg`); }
console.log(`ok ${slug} : ${(frameNo / FPS).toFixed(1)} s, ${W}×${H} à ${FPS} i/s, calcul ${((Date.now() - t0) / 60000).toFixed(1)} min`);

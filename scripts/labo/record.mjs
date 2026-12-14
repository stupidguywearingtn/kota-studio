// Filme un site qui défile tout seul, image par image (60 i/s), version ordinateur + téléphone,
// synchronisées (même progression au même instant) comme dans les reels « DESKTOP + MOBILE ».
// Usage : node record.mjs <slug> <url> <outDir> [--speed 650] [--fps 60] [--wait 6000] [--maxdur 36] [--mobile 1]
// Sortie : <slug>-d.mp4/.webm, <slug>-m.mp4/.webm, posters .webp, <slug>.json
import puppeteer from "puppeteer-core";
import { spawn } from "node:child_process";
import fs from "node:fs";

const args = process.argv.slice(2);
const [slug, url, outDir] = args;
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i > -1 ? args[i + 1] : d; };
const FPS = +opt("fps", 60), SPEED = +opt("speed", 650), WAIT = +opt("wait", 6000), MAXDUR = +opt("maxdur", 36);
const WANT_MOBILE = opt("mobile", "1") === "1";
fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--hide-scrollbars", "--disable-dev-shm-usage", "--enable-webgl", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required", "--mute-audio"],
});

const run = (cmd, a) => new Promise((r) => spawn(cmd, a, { stdio: "ignore" }).on("close", r));

async function open(vp, mobile) {
  const page = await browser.newPage();
  if (mobile) await page.setUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1");
  await page.setViewport(vp);
  try { await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 }); } catch (e) { console.error("goto:", e.message); }
  await new Promise((r) => setTimeout(r, WAIT));
  // Repère la cible du défilement : la fenêtre, sinon le plus grand conteneur qui défile, sinon la molette.
  const target = await page.evaluate(async () => {
    const docMax = () => Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0) - innerHeight;
    let kind = "window", max = docMax();
    if (max < 200) {
      let best = null;
      for (const el of document.querySelectorAll("*")) {
        const cs = getComputedStyle(el);
        if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight - el.clientHeight > 200 && el.clientHeight > innerHeight * 0.5) {
          if (!best || el.scrollHeight > best.scrollHeight) best = el;
        }
      }
      if (best) { best.setAttribute("data-rec-scroller", "1"); kind = "element"; max = best.scrollHeight - best.clientHeight; }
      else kind = "wheel";
    }
    // passe de chargement (lazy-load, séquences d'images)
    if (kind !== "wheel") {
      const el = kind === "element" ? document.querySelector("[data-rec-scroller]") : null;
      const set = (y) => (el ? (el.scrollTop = y) : scrollTo(0, y));
      for (let y = 0; y < max; y += innerHeight / 2) { set(y); await new Promise((r) => setTimeout(r, 90)); }
      set(0); await new Promise((r) => setTimeout(r, 800));
      max = kind === "element" ? el.scrollHeight - el.clientHeight : docMax();
    }
    return { kind, max: Math.max(0, Math.min(max, 40000)) };
  });
  return { page, target };
}

// Profil de vitesse en trapèze : départ et arrivée adoucis, vitesse constante au milieu, aucune saccade.
function profile(MAX) {
  const HOLD_START = 1.0, HOLD_END = 1.2;
  const travel = Math.max(4, Math.min(MAX / SPEED, MAXDUR));
  const ramp = Math.min(1.2, travel / 4);
  const T = travel + ramp;
  const dur = HOLD_START + T + HOLD_END;
  const p = (t) => { // progression 0..1
    const s = t - HOLD_START;
    if (s <= 0) return 0;
    if (s >= T) return 1;
    const v = 1 / travel;
    if (s < ramp) return (v * s * s) / (2 * ramp);
    if (s > T - ramp) { const r = T - s; return 1 - (v * r * r) / (2 * ramp); }
    return (v * ramp) / 2 + v * (s - ramp);
  };
  return { dur, p };
}

async function film({ page, target }, prog, dur, file, scaleW, wheelPx) {
  const frames = Math.round(dur * FPS);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-vf", `scale=${scaleW}:-2`, "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${file}.mp4`]);
  const cdp = await page.createCDPSession();
  const vp = page.viewport();
  let lastWheel = 0;
  for (let f = 0; f < frames; f++) {
    const pr = prog(f / FPS);
    if (target.kind === "wheel") {
      const want = pr * wheelPx; const d = want - lastWheel; lastWheel = want;
      // Sites sans défilement : balayage souris gauche -> droite -> gauche (boucle parfaite) + molette.
      const ph = f / frames;
      const mx = vp.width * (0.06 + 0.88 * (1 - Math.cos(2 * Math.PI * ph)) / 2);
      await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: mx, y: vp.height * 0.5 });
      if (Math.abs(d) > 0.01) await cdp.send("Input.dispatchMouseEvent", { type: "mouseWheel", x: mx, y: vp.height / 2, deltaX: 0, deltaY: d });
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    } else {
      await page.evaluate((y, kind) => new Promise((r) => {
        if (kind === "element") document.querySelector("[data-rec-scroller]").scrollTop = y; else window.scrollTo(0, y);
        requestAnimationFrame(() => requestAnimationFrame(r));
      }), Math.round(pr * target.max), target.kind);
    }
    const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
    const buf = Buffer.from(data, "base64");
    if (f === Math.round(FPS * 0.5)) fs.writeFileSync(`${file}-poster.jpg`, buf);
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  await run("ffmpeg", ["-y", "-loglevel", "error", "-i", `${file}.mp4`, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "36", "-row-mt", "1", "-deadline", "good", "-cpu-used", "3", `${file}.webm`]);
  await run("ffmpeg", ["-y", "-loglevel", "error", "-i", `${file}-poster.jpg`, "-vf", `scale=${scaleW}:-2`, "-q:v", "80", `${file}-poster.webp`]);
  fs.rmSync(`${file}-poster.jpg`, { force: true });
  await page.close();
}

const desk = await open({ width: 1440, height: 900, deviceScaleFactor: 1 }, false);
const WHEEL_PX = 9000; // distance de molette simulée pour les sites sans barre de défilement
const MAXd = desk.target.kind === "wheel" ? WHEEL_PX : desk.target.max;
const { dur, p } = profile(MAXd);
console.log(`${slug}: cible ${desk.target.kind}, ${MAXd}px, ${dur.toFixed(1)} s`);
await film(desk, p, dur, `${outDir}/${slug}-d`, 1280, WHEEL_PX);

let mob = null;
if (WANT_MOBILE) {
  mob = await open({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, true);
  console.log(`${slug} mobile: cible ${mob.target.kind}, ${mob.target.max}px`);
  await film(mob, p, dur, `${outDir}/${slug}-m`, 540, WHEEL_PX); // même durée, même progression => synchro
}
await browser.close();
fs.writeFileSync(`${outDir}/${slug}.json`, JSON.stringify({ slug, fps: FPS, duration: +dur.toFixed(2), desktop: desk.target, mobile: mob && mob.target }, null, 1));
console.log("ok", slug);

// Monte une vidéo verticale « Showroom Kota » (1080×1920) à partir des captures « humaines »
// d'un site (human.mjs) : fond gris perle, badges métier, titres qui changent, carte ordinateur
// + carte téléphone, mention « Concept Kota Studio », carton final CTA.
//
// Usage : node showroom.mjs <config.json> <desktop.mp4> <out.mp4> [--mobile m.mp4] [--dstart 0] [--mstart 0]
//
// config.json : { "enseigne": "Atelier Carbone", "metier": "Detailing auto", "accent": "#F2C230",
//   "badges": ["Devis en ligne", "Teinte en direct", "Mobile parfait"],
//   "lines": ["Un site de detailing qui vend.", "Le client choisit sa teinte.", "Il demande son devis direct.", "Ton atelier mérite ce niveau."],
//   "dur": 12 }
import puppeteer from "puppeteer-core";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const [cfgPath, desk, out] = args;
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i > -1 ? args[i + 1] : d; };
const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
const mobile = opt("mobile");
const DUR = +(cfg.dur || 12);
const END = 2;                          // carton final
const W = 1080, H = 1920, FPS = 30;
const ACC = cfg.accent || "#111";
// Accent clair (jaune…) illisible sur gris perle : on passe en surlignage, texte noir.
const lum = (() => { const h = ACC.replace("#", ""); const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; })();
const EM = lum > 0.35 ? `color:#111;background:${ACC};padding:0 .12em;border-radius:.12em;box-decoration-break:clone;-webkit-box-decoration-break:clone` : `color:${ACC}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "showroom-"));
const logo = "data:image/png;base64," + fs.readFileSync(path.join(HERE, "../../public/logo-kota-studio.png")).toString("base64");

// Géométrie
const D = { x: 40, y: 610, w: 1000, h: 625 };          // carte ordinateur (16:10)
const M = { x: 700, y: 1040, w: 340, h: 736 };          // carte téléphone (390×844)
const hasM = !!mobile;

// Fenêtres de texte : hook court, puis 3 phrases réparties jusqu'au carton final.
const body = DUR - END;
const cuts = [0, Math.min(1.5, body * 0.15), body * 0.4, body * 0.72, body];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const css = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;background:transparent;font-family:"Inter Display","Inter",sans-serif;color:#111;-webkit-font-smoothing:antialiased}
.abs{position:absolute}
.pill{display:inline-flex;align-items:center;gap:12px;background:#fff;border-radius:999px;padding:16px 26px;font:600 27px "Inter";letter-spacing:-.01em;box-shadow:0 6px 18px rgba(0,0,0,.06)}
.dot{width:12px;height:12px;border-radius:50%;background:${ACC}}
.title{left:60px;right:60px;top:270px;height:320px;display:flex;flex-direction:column;justify-content:flex-end}
.kicker{font:600 30px "Inter";letter-spacing:.02em;text-transform:uppercase;color:#6b6b66;margin-bottom:22px;display:flex;gap:14px;align-items:center}
.big{font:800 92px/0.98 "Inter Display";letter-spacing:-.045em}
.big em{font-style:normal;${EM}}
.card{border-radius:30px;background:#ddd;box-shadow:0 30px 60px -20px rgba(0,0,0,.28),0 8px 18px rgba(0,0,0,.08)}
`;

function emph(line) {
  // Met en accent le dernier mot significatif (avant le point).
  const m = line.match(/^(.*?)(\S+?)([.!?…]?)$/);
  return m ? `${esc(m[1])}<em>${esc(m[2])}</em>${esc(m[3])}` : esc(line);
}

const pages = {
  bg: `<body style="background:#E9E9E6">
    <div class="abs" style="left:60px;top:180px;display:flex;gap:14px;flex-wrap:wrap;width:960px">
      ${(cfg.badges || []).slice(0, 3).map((b) => `<span class="pill"><i class="dot"></i>${esc(b)}</span>`).join("")}
    </div>
    <div class="abs card" style="left:${D.x}px;top:${D.y}px;width:${D.w}px;height:${D.h}px"></div>
    ${hasM ? `<div class="abs card" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${M.h}px;border-radius:44px"></div>` : ""}
    <div class="abs" style="left:60px;top:${D.y + D.h + 56}px;width:${hasM ? 600 : 960}px">
      <div style="font:600 28px Inter;color:#6b6b66;text-transform:uppercase;letter-spacing:.04em">${esc(cfg.metier || "")}</div>
      <div style="font:800 62px/1 'Inter Display';letter-spacing:-.04em;margin-top:14px">${esc(cfg.enseigne || "")}</div>
      <div style="margin-top:26px;display:inline-flex;align-items:center;gap:12px;background:#111;color:#fff;border-radius:999px;padding:16px 26px;font:600 26px Inter">
        <i class="dot"></i>${esc(cfg.action || "Voir le site")}</div>
    </div>
    <div class="abs" style="left:60px;bottom:70px;display:flex;align-items:center;gap:16px">
      <img src="${logo}" style="width:54px;height:54px;border-radius:14px">
      <div style="font:700 30px Inter;letter-spacing:-.02em">Kota Studio</div>
      <div style="font:500 24px Inter;color:#6b6b66;margin-left:8px">Concept Kota Studio</div>
    </div>
  </body>`,
  mask_d: `<body style="background:#000"><div class="abs" style="left:0;top:0;width:${D.w}px;height:${D.h}px;border-radius:30px;background:#fff"></div></body>`,
  mask_m: `<body style="background:#000"><div class="abs" style="left:0;top:0;width:${M.w}px;height:${M.h}px;border-radius:44px;background:#fff"></div></body>`,
  end: `<body style="background:#E9E9E6;display:flex;flex-direction:column;justify-content:center;padding:0 80px">
    <img src="${logo}" style="width:120px;height:120px;border-radius:30px;margin-bottom:60px">
    <div class="big" style="font-size:112px">C'est quoi<br>ton <em>métier</em>&nbsp;?</div>
    <div style="font:600 48px/1.2 Inter;letter-spacing:-.02em;margin-top:40px;color:#333">Je refais peut-être ton site.</div>
    <div style="margin-top:70px;display:inline-flex;align-self:flex-start;align-items:center;gap:14px;background:#fff;border-radius:999px;padding:22px 32px;font:600 32px Inter;box-shadow:0 8px 20px rgba(0,0,0,.07)">
      <i class="dot" style="width:16px;height:16px"></i>Écris-le en commentaire</div>
    <div class="abs" style="left:80px;bottom:70px;font:500 26px Inter;color:#6b6b66">Concept Kota Studio · kotastudio.fr</div>
  </body>`,
};
(cfg.lines || []).slice(0, 4).forEach((l, i) => {
  pages[`t${i}`] = `<body><div class="abs title">
    ${i === 0 ? `<div class="kicker"><i class="dot"></i>${esc(cfg.metier || "")}</div>` : ""}
    <div class="big">${emph(l)}</div></div></body>`;
});

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
for (const [k, html] of Object.entries(pages)) {
  const isMask = k.startsWith("mask");
  if (isMask) await page.setViewport({ width: k === "mask_d" ? D.w : M.w, height: k === "mask_d" ? D.h : M.h });
  else await page.setViewport({ width: W, height: H });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>${html}</html>`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${tmp}/${k}.png`, omitBackground: !isMask && k !== "bg" && k !== "end" });
}
await browser.close();

// ---------- ffmpeg ----------
const nT = (cfg.lines || []).slice(0, 4).length;
const inputs = ["-loop", "1", "-framerate", String(FPS), "-t", String(DUR), "-i", `${tmp}/bg.png`,
  "-ss", opt("dstart", "0"), "-i", desk,
  "-loop", "1", "-i", `${tmp}/mask_d.png`];
let idx = 3, mi = -1, mmi = -1;
if (hasM) { inputs.push("-ss", opt("mstart", "0"), "-i", mobile, "-loop", "1", "-i", `${tmp}/mask_m.png`); mi = idx++; mmi = idx++; }
const tIdx = [];
for (let i = 0; i < nT; i++) { inputs.push("-loop", "1", "-framerate", String(FPS), "-t", String(DUR), "-i", `${tmp}/t${i}.png`); tIdx.push(idx++); }
inputs.push("-loop", "1", "-framerate", String(FPS), "-t", String(DUR), "-i", `${tmp}/end.png`); const eIdx = idx++;

const f = [];
f.push(`[1:v]fps=${FPS},scale=${D.w}:${D.h}:flags=lanczos,format=rgba,setpts=PTS-STARTPTS[dv]`);
f.push(`[2:v]scale=${D.w}:${D.h},format=gray[dm]`);
f.push(`[dv][dm]alphamerge[dr]`);
f.push(`[0:v]format=rgba[b0]`);
f.push(`[b0][dr]overlay=${D.x}:${D.y}:eof_action=repeat[b1]`);
let last = "b1";
if (hasM) {
  f.push(`[${mi}:v]fps=${FPS},scale=${M.w}:${M.h}:flags=lanczos,format=rgba,setpts=PTS-STARTPTS[mv]`);
  f.push(`[${mmi}:v]scale=${M.w}:${M.h},format=gray[mm]`);
  f.push(`[mv][mm]alphamerge[mr]`);
  f.push(`[${last}][mr]overlay=${M.x}:${M.y}:eof_action=repeat[b2]`); last = "b2";
}
const FD = 0.25;
tIdx.forEach((ti, i) => {
  const a = cuts[i], b = cuts[i + 1];
  const fin = i === 0 ? `` : `fade=t=in:st=${a.toFixed(2)}:d=${FD}:alpha=1,`;
  f.push(`[${ti}:v]format=rgba,${fin}fade=t=out:st=${(b - FD).toFixed(2)}:d=${FD}:alpha=1[t${i}]`);
  f.push(`[${last}][t${i}]overlay=0:0:enable='between(t,${a.toFixed(2)},${b.toFixed(2)})'[o${i}]`); last = `o${i}`;
});
f.push(`[${eIdx}:v]format=rgba,fade=t=in:st=${body.toFixed(2)}:d=0.3:alpha=1[e]`);
f.push(`[${last}][e]overlay=0:0:enable='gte(t,${body.toFixed(2)})',format=yuv420p[v]`);

execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...inputs, "-filter_complex", f.join(";"), "-map", "[v]",
  "-t", String(DUR), "-r", String(FPS), "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-movflags", "+faststart", out], { stdio: "inherit" });
console.log("ok", out);

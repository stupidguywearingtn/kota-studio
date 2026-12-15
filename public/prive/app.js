/* Labo Kota — galerie privée (servie derrière le middleware /prive).
   Données : ./data.json. Vidéos : ./media/<id>-d.mp4 (ordinateur) et -m.mp4 (téléphone),
   enregistrées avec la même durée et la même progression : on les lit ensemble, synchronisées. */

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ORIGINS = [
  ["all", "Tout"],
  ["kota", "Kota Studio"],
  ["genz", "Gen Z Web Developer"],
  ["wsc", "Wow Sites Club"],
  ["ref", "Références"],
  ["prospect", "Démos prospects"],
];
const FIT = { tres: "Très pertinent", adapt: "Pertinent avec adaptation", explorer: "À explorer", non: "Non retenu" };
const REUSE = { autorise: "Réutilisation autorisée", "a-verifier": "Licence à vérifier", reference: "Référence uniquement" };
const CONF = { confirmee: "Correspondance vidéo confirmée", probable: "Correspondance probable", possible: "Correspondance possible", nv: "Non vérifiable" };
const ORIGIN_BADGE = { kota: ["b--kota", "Kota"], genz: ["b--genz", "Gen Z"], ref: ["b--ref", "Référence"], prospect: ["b--prospect", "Prospect"], wsc: ["b--wsc", "Wow Sites"] };

const state = { origin: "all", category: null, tech: null, fit: null, reuse: null, q: "" };
let DATA = { items: [], notes: [] };

/* ---------- Lecture synchronisée ordinateur + téléphone ---------- */
class Pair {
  constructor(master, slave) {
    this.m = master;
    this.s = slave;
    this.raf = 0;
    this.on = false;
    master.muted = true; master.playsInline = true; master.preload = "metadata";
    if (slave) { slave.muted = true; slave.playsInline = true; slave.preload = "metadata"; }
    master.loop = !slave; // seul : boucle native ; en paire : on relance les deux ensemble
    master.addEventListener("ended", () => this.restart());
  }
  load() {
    for (const v of [this.m, this.s]) {
      if (!v || v.dataset.loaded) continue;
      v.dataset.loaded = "1";
      v.src = v.dataset.src;
    }
  }
  restart() {
    this.m.currentTime = 0;
    if (this.s) this.s.currentTime = 0;
    if (this.on) this.play();
  }
  play() {
    this.on = true;
    this.load();
    this.m.play().catch(() => {});
    if (this.s) this.s.play().catch(() => {});
    cancelAnimationFrame(this.raf);
    const tick = () => {
      if (this.s && !this.m.paused) {
        const d = this.s.currentTime - this.m.currentTime;
        if (Math.abs(d) > 0.12 && this.s.readyState >= 2) this.s.currentTime = this.m.currentTime;
        if (this.s.paused && !this.m.ended) this.s.play().catch(() => {});
      }
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
  pause() {
    this.on = false;
    cancelAnimationFrame(this.raf);
    this.m.pause();
    if (this.s) this.s.pause();
  }
}

const pairs = new WeakMap();
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      const p = pairs.get(e.target);
      if (!p) continue;
      if (e.isIntersecting && e.intersectionRatio > 0.35) p.play();
      else p.pause();
    }
  },
  { threshold: [0, 0.35, 0.7] }
);

function videoTag(src, poster, label) {
  if (!src) return "";
  return `<video data-src="${esc(src)}" poster="${esc(poster || "")}" muted playsinline aria-label="${esc(label)}"></video>`;
}

function deviceHTML(item, { phone = true } = {}) {
  const md = item.media || {};
  const url = item.demoLabel || (item.demo ? item.demo.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : item.name);
  const dScreen = md.d
    ? videoTag(md.d, md.dPoster, `${item.name} sur ordinateur`)
    : md.poster
      ? `<img src="${esc(md.poster)}" alt="" loading="lazy">`
      : `<div class="nomedia">Pas encore d'aperçu filmé<br>${esc(item.mediaNote || "")}</div>`;
  const hasPhone = phone && (md.m || md.mPoster);
  const mScreen = md.m ? videoTag(md.m, md.mPoster, `${item.name} sur téléphone`) : md.mPoster ? `<img src="${esc(md.mPoster)}" alt="" loading="lazy">` : "";
  return `
    <div class="dev ${hasPhone ? "" : "dev--solo"}">
      <div class="laptop"><div class="laptop__bar"><i></i><i></i><i></i><span class="laptop__url">${esc(url)}</span></div><div class="screen"${md.ratio ? ` style="aspect-ratio:${esc(md.ratio)}"` : ""}>${dScreen}</div></div>
      ${hasPhone ? `<div class="phone"><span class="phone__notch"></span><div class="screen">${mScreen}</div></div>` : ""}
    </div>`;
}

function bindPair(root) {
  const vids = root.querySelectorAll("video");
  if (!vids.length) return null;
  const p = new Pair(vids[0], vids[1] || null);
  pairs.set(root, p);
  return p;
}

/* ---------- Filtres ---------- */
function uniq(key) {
  const s = new Map();
  for (const it of DATA.items) for (const v of [].concat(it[key] || [])) s.set(v, (s.get(v) || 0) + 1);
  return [...s.entries()].sort((a, b) => b[1] - a[1]).map((x) => x[0]);
}

function match(it) {
  if (state.origin !== "all" && it.origin !== state.origin) return false;
  if (state.category && it.category !== state.category) return false;
  if (state.tech && !(it.tech || []).includes(state.tech)) return false;
  if (state.fit && it.fit !== state.fit) return false;
  if (state.reuse && it.reuse !== state.reuse) return false;
  if (state.q) {
    const hay = [it.name, it.category, it.sector, ...(it.tech || []), ...(it.effects || []), it.why].join(" ").toLowerCase();
    if (!hay.includes(state.q)) return false;
  }
  return true;
}

function renderTabs() {
  $("#tabs").innerHTML = ORIGINS.map(([k, l]) => {
    const n = k === "all" ? DATA.items.length : DATA.items.filter((i) => i.origin === k).length;
    return `<button class="tab" type="button" data-o="${k}" aria-pressed="${state.origin === k}">${l}<small>${n}</small></button>`;
  }).join("");
}

function chipGroup(label, key, values, names = {}) {
  return `<div class="fgroup"><span>${label}</span>${values
    .map((v) => `<button class="chip" type="button" data-k="${key}" data-v="${esc(v)}" aria-pressed="${state[key] === v}">${esc(names[v] || v)}</button>`)
    .join("")}</div>`;
}

function renderFilters() {
  $("#filters").innerHTML =
    `<input class="search" id="q" type="search" placeholder="Chercher : moto, parfum, three.js…" value="${esc(state.q)}">` +
    chipGroup("Secteur", "category", uniq("category")) +
    chipGroup("Techno", "tech", uniq("tech").slice(0, 10)) +
    chipGroup("Intérêt", "fit", ["tres", "adapt", "explorer", "non"], FIT) +
    chipGroup("Licence", "reuse", ["autorise", "a-verifier", "reference"], REUSE);
  $("#q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
}

/* ---------- Cartes ---------- */
function card(it) {
  const [bc, bl] = ORIGIN_BADGE[it.origin] || ["b--ref", it.origin];
  const links = [
    it.demo && `<a href="${esc(it.demo)}" target="_blank" rel="noopener noreferrer">Démo ↗</a>`,
    it.repo && `<a href="https://github.com/${esc(it.repo)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>`,
    it.reel && `<a href="${esc(it.reel)}" target="_blank" rel="noopener noreferrer">Vidéo ↗</a>`,
  ].filter(Boolean).join("");
  return `
  <article class="card" data-id="${esc(it.id)}">
    <button class="card__stage" type="button" aria-label="Ouvrir ${esc(it.name)} en grand">
      <span class="card__badges"><span class="b ${bc}">${bl}</span>${it.hasSource === false ? '<span class="b">sans code</span>' : ""}</span>
      ${deviceHTML(it)}
    </button>
    <div class="card__body">
      <h3 class="card__name">${esc(it.name)}</h3>
      <p class="card__meta">${esc(it.category || "")}${it.sector ? " · " + esc(it.sector) : ""}</p>
      <div class="tags">${(it.effects || []).slice(0, 4).map((e) => `<span class="tag">${esc(e)}</span>`).join("")}</div>
      <div class="card__foot">
        ${it.fit ? `<span class="lvl lvl--${it.fit}">${FIT[it.fit]}</span>` : ""}
        ${it.reuse ? `<span class="reuse reuse--${it.reuse}">${REUSE[it.reuse]}</span>` : ""}
        <span class="links">${links}</span>
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  const list = DATA.items.filter(match);
  $("#count").textContent = `${list.length} projet${list.length > 1 ? "s" : ""}`;
  const grid = $("#grid");
  grid.querySelectorAll(".card__stage").forEach((el) => { const p = pairs.get(el); if (p) p.pause(); io.unobserve(el); });
  grid.innerHTML = list.map(card).join("") || `<p>Aucun projet ne correspond à ces filtres.</p>`;
  grid.querySelectorAll(".card__stage").forEach((el) => {
    if (bindPair(el)) io.observe(el);
    el.addEventListener("click", () => openCine(el.closest(".card").dataset.id));
  });
}

/* ---------- Lecteur plein écran ---------- */
let cine = { item: null, vertical: false, solo: false, pair: null };

function stageHTML(it) {
  const tags = (it.tech || []).slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join("");
  if (!cine.vertical) {
    return `<div class="reel reel--wide ${cine.solo ? "reel--solo" : ""}"><div class="reel__dev">${deviceHTML(it, { phone: !cine.solo })}</div></div>`;
  }
  const md = it.media || {};
  const url = it.demoLabel || it.name;
  const d = md.d ? videoTag(md.d, md.dPoster, it.name) : md.poster ? `<img src="${esc(md.poster)}" alt="">` : `<div class="nomedia">Pas d'aperçu</div>`;
  const m = md.m ? videoTag(md.m, md.mPoster, it.name) : md.mPoster ? `<img src="${esc(md.mPoster)}" alt="">` : "";
  const side = it.reelSides || [["Pixel-perfect", "UI", "sur chaque écran"], ["Interactif", it.tech?.some((t) => /three|r3f|webgl/i.test(t)) ? "3D" : "Motion", "au scroll"]];
  return `
  <div class="reel reel--v ${cine.solo || !m ? "reel--solo" : ""}">
    <div class="reel__tags">${tags}<span class="me">kotastudio.fr</span></div>
    <div class="reel__title"><i></i>DESKTOP + MOBILE</div>
    <div class="reel__laptop"><div class="laptop"><div class="laptop__bar"><i></i><i></i><i></i><span class="laptop__url">${esc(url)}</span></div><div class="screen"${md.ratio ? ` style="aspect-ratio:${esc(md.ratio)}"` : ""}>${d}</div></div></div>
    <div class="reel__phone"><div class="phone"><span class="phone__notch"></span><div class="screen">${m}</div></div></div>
    <div class="reel__side reel__side--l">${esc(side[0][0])}<b>${esc(side[0][1])}</b>${esc(side[0][2])}</div>
    <div class="reel__side reel__side--r">${esc(side[1][0])}<b>${esc(side[1][1])}</b>${esc(side[1][2])}</div>
    <div class="reel__foot"><span>© Kota Studio</span><span>${esc(it.name)}</span></div>
  </div>`;
}

function infoHTML(it) {
  const row = (k, v) => (v ? `<dt>${k}</dt><dd>${v}</dd>` : "");
  const a = (u, l) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(l)} ↗</a>`;
  return `
    <p class="eyebrow">${esc((ORIGIN_BADGE[it.origin] || [, it.origin])[1])} · ${esc(it.category || "")}</p>
    <h2>${esc(it.name)}</h2>
    ${it.why ? `<p>${esc(it.why)}</p>` : ""}
    <dl>
      ${row("Démo", it.demo ? a(it.demo, it.demo.replace(/^https?:\/\//, "")) : it.demoNote ? esc(it.demoNote) : "")}
      ${row("Repo", it.repo ? a("https://github.com/" + it.repo, it.repo) : "")}
      ${row("Vidéo", it.reel ? a(it.reel, "reel Instagram") : "")}
      ${row("Correspond.", it.confidence ? esc(CONF[it.confidence]) + (it.confidenceWhy ? ` : ${esc(it.confidenceWhy)}` : "") : "")}
      ${row("Techno", esc((it.tech || []).join(", ")))}
      ${row("Effets", esc((it.effects || []).join(", ")))}
      ${row("Intérêt", it.fit ? esc(FIT[it.fit]) : "")}
      ${row("Licence", esc(it.license || "") + (it.reuse ? ` · ${esc(REUSE[it.reuse])}` : ""))}
      ${row("Lancer", it.build ? `<code>${esc(it.build)}</code>` : "")}
      ${row("Aperçu", esc(it.mediaNote || ""))}
      ${row("À noter", esc(it.notes || ""))}
    </dl>`;
}

function drawCine() {
  const it = cine.item;
  if (cine.pair) cine.pair.pause();
  $("#stage").innerHTML = stageHTML(it);
  $("#info").innerHTML = infoHTML(it);
  $("#cineFormat").textContent = cine.vertical ? "Format large" : "Format 9:16";
  $("#cineMode").textContent = cine.solo ? "Ordinateur + téléphone" : "Ordinateur seul";
  cine.pair = bindPair($("#stage"));
  if (cine.pair) cine.pair.play();
}

function openCine(id) {
  cine.item = DATA.items.find((i) => i.id === id);
  if (!cine.item) return;
  $("#cine").hidden = false;
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", "#" + id);
  drawCine();
}
function closeCine() {
  if (cine.pair) cine.pair.pause();
  $("#stage").innerHTML = "";
  $("#cine").hidden = true;
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname);
}
$("#cineClose").addEventListener("click", closeCine);
$("#cineFormat").addEventListener("click", () => { cine.vertical = !cine.vertical; drawCine(); });
$("#cineMode").addEventListener("click", () => { cine.solo = !cine.solo; drawCine(); });
addEventListener("keydown", (e) => {
  if ($("#cine").hidden) return;
  if (e.key === "Escape") closeCine();
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    const list = DATA.items.filter(match);
    const i = list.findIndex((x) => x.id === cine.item.id);
    const n = list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
    if (n) openCine(n.id);
  }
});

/* ---------- Notes (analyse, méthode) ---------- */
function renderNotes() {
  $("#notes").innerHTML = (DATA.notes || [])
    .map((n) => `<div class="note"><h3>${esc(n.title)}</h3><ul>${n.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>${n.src ? `<p class="src">${esc(n.src)}</p>` : ""}</div>`)
    .join("");
}

/* ---------- Événements ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest(".tab");
  if (t) { state.origin = t.dataset.o; renderTabs(); renderGrid(); return; }
  const c = e.target.closest(".chip");
  if (c) { const k = c.dataset.k, v = c.dataset.v; state[k] = state[k] === v ? null : v; renderFilters(); renderGrid(); }
});

const res = await fetch("./data.json", { cache: "no-store" });
DATA = await res.json();
renderTabs();
renderFilters();
renderGrid();
renderNotes();
if (location.hash.length > 1) openCine(decodeURIComponent(location.hash.slice(1)));

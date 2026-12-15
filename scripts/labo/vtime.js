// Horloge virtuelle injectée avant tout script de la page.
// Pendant le chargement, le temps avance normalement (mode "réel").
// Pendant l'enregistrement, il n'avance QUE quand l'enregistreur le demande (1/60 s par image),
// donc les animations (intro, GSAP, Lenis, Three.js, CSS, vidéos) gardent leur vraie vitesse,
// même si la machine met 1 s à calculer chaque image.
(() => {
  if (window.__vt) return;
  const rPerf = performance.now.bind(performance);
  const rRaf = window.requestAnimationFrame.bind(window);
  const RDate = Date;
  const base = rPerf();
  const epoch = RDate.now();
  let vt = 0, manual = false, lastReal = rPerf();
  const rafs = new Map(); let rafId = 0;
  const timers = new Map(); let tid = 0;
  const seenAnims = new WeakSet();
  const vids = new Set();
  const rPause = HTMLMediaElement.prototype.pause;

  performance.now = () => base + vt;
  class VDate extends RDate {
    constructor(...a) { if (a.length === 0) super(epoch + vt); else super(...a); }
    static now() { return epoch + vt; }
  }
  window.Date = VDate;
  window.requestAnimationFrame = (cb) => { const id = ++rafId; rafs.set(id, cb); return id; };
  window.cancelAnimationFrame = (id) => rafs.delete(id);
  const addT = (fn, ms, args, iv) => {
    const id = ++tid;
    if (typeof fn !== "function") return id;
    ms = Math.max(0, +ms || 0);
    timers.set(id, { fn, at: vt + ms, args, iv: iv ? Math.max(ms, 1) : 0 });
    return id;
  };
  window.setTimeout = (fn, ms, ...args) => addT(fn, ms, args, false);
  window.setInterval = (fn, ms, ...args) => addT(fn, ms, args, true);
  window.clearTimeout = window.clearInterval = (id) => timers.delete(id);

  function runTimers(until) {
    for (let guard = 0; guard < 5000; guard++) {
      let next = null;
      for (const [id, t] of timers) if (t.at <= until && (!next || t.at < next[1].at)) next = [id, t];
      if (!next) break;
      const [id, t] = next;
      if (t.at > vt) vt = t.at;
      if (t.iv) t.at += t.iv; else timers.delete(id);
      try { t.fn(...t.args); } catch (e) { console.error(e); }
    }
  }
  function runRafs() {
    const list = [...rafs.values()]; rafs.clear();
    const now = performance.now();
    for (const cb of list) { try { cb(now); } catch (e) { console.error(e); } }
  }
  async function step(dt) {
    const target = vt + dt;
    runTimers(target);
    vt = target;
    if (manual) {
      for (const a of document.getAnimations()) {
        try {
          if (!seenAnims.has(a)) { seenAnims.add(a); if (a.playState === "running") a.pause(); else continue; }
          if (a.playState === "paused" && a.__vtRun !== false) {
            a.currentTime = (a.currentTime || 0) + dt;
            const end = a.effect && a.effect.getComputedTiming().endTime;
            if (isFinite(end) && a.currentTime >= end) { a.finish(); }
          }
        } catch (e) {}
      }
      const waits = [];
      for (const v of document.querySelectorAll("video")) {
        if (!vids.has(v)) { vids.add(v); v.__vtPlay = !v.paused || v.autoplay; rPause.call(v); }
        if (v.__vtPlay && v.readyState >= 1) {
          let t = v.currentTime + dt / 1000;
          if (v.duration && t >= v.duration) t = v.loop ? t % v.duration : v.duration;
          v.currentTime = t;
          waits.push(new Promise((r) => { const done = () => r(); v.addEventListener("seeked", done, { once: true }); setTimeoutReal(done, 250); }));
        }
      }
      if (waits.length) await Promise.all(waits);
    }
    runRafs();
  }
  const setTimeoutReal = (fn, ms) => { const s = rPerf(); const loop = () => (rPerf() - s >= ms ? fn() : rRaf(loop)); rRaf(loop); };
  // Mode réel : on suit la vraie horloge tant que l'enregistrement n'a pas commencé.
  const realLoop = () => {
    const now = rPerf(); const dt = Math.min(100, now - lastReal); lastReal = now;
    if (!manual) { step(dt); rRaf(realLoop); }
  };
  rRaf(realLoop);
  // Si l'onglet n'a pas de rAF réel (arrière-plan), un filet de sécurité.
  window.__vt = {
    now: () => vt,
    manual: () => { manual = true; },
    step,
    // Un nouveau morceau de média lancé par le site (play()) doit continuer à avancer.
  };
  const rPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { this.__vtPlay = true; if (manual) { vids.add(this); return Promise.resolve(); } return rPlay.call(this); };
  HTMLMediaElement.prototype.pause = function () { this.__vtPlay = false; return rPause.call(this); };
})();

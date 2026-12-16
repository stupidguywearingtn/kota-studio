// Five openings on the standing drawings, behind ?open= (Sam, Nov 24: "right now it's too long till it gets to the money
// shot... they're gonna see the paper cut and wonder what's happening, so they will stay for the reveal. After the
// loader... the outline starts on the house slowly, it creates the floor plan nicely, then it's more in the background,
// then the text animation of the headline and the buttons appear... two on the left, three centred... a little camera
// movement on the card, rotate, some panning... make it super premium").
// The story starts with both walls already up (S0, where fold two has finished). On the page clock: the loader goes, the
// drawings draw themselves, the camera makes its move, the scene steps back under a veil and the headline comes in.
// The first stretch of scroll (HOLD) clears the headline and the veil and hands the camera to the story's own pose, which
// runs straight on into Projection. Everything is a function of the page clock T and the scroll, so reels are exact.
//   ?open=draft  Drafted (left): from high over the floor plan, which draws first, the camera cranes down to the three
//                quarter view while the elevation and the section draw; the cabin moves right, the headline rises line by
//                line on the left
//   ?open=pan    Pan (left): low, the camera travels along the drawings; the lines grow outward from the cabin in a red
//                ring; the words come out of a blur on the left
//   ?open=orbit  Orbit (centred): a slow turn round the corner of the walls while the three drawings draw one after the
//                other; the scene steps back; the words rise in the middle over a red rule
//   ?open=rise   Rise (centred): straight down at first, so the standing walls are thin lines and it looks like a flat
//                sheet; the camera tilts down and the walls stand up in view as the lines grow from the cabin; the
//                headline closes up letter by letter from wide spacing
//   ?open=dolly  Dolly (centred): close in the corner where the drawings meet, the camera pulls back and up as all three
//                draw at once; a red scan line writes the headline from left to right
import * as THREE from 'three';
import * as LO from './loader-options.js';
import './hv-options.js';   // the hero's three verbs, three ways, behind ?hv= (nothing changes without it)
import './hh-options.js';   // the hero's headline and eyebrow, three ways, behind ?hh=, and the quiet scroll hint (?hint=now for the old one)

const QS = new URLSearchParams('');
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const ss5 = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;
const eio = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3), out4 = (t) => 1 - Math.pow(1 - clamp(t), 4), outE = (t) => (t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.pow(2, -10 * t));

// cam(t): yaw (degrees from the story's own view), pitch (degrees above the horizon), dist (times the story's distance),
// sx / sy (the frame shifted, in screen widths / heights: positive sx puts the model to the right)
const OPTS = {
  draft: { side: 'left', text: 'mask', rev: 'wipe', veil: [3.0, 4.7], blur: 5,
    cam: (t) => { const u = eio(t / 6.6); return { yaw: lerp(-12, 4, u), pitch: lerp(68, 30, u), dist: lerp(0.8, 1.08, u), sx: 0.17 * ss(2.6, 5.6, t), sy: 0 }; } },
  pan: { side: 'left', text: 'blur', rev: 'radial', veil: [3.1, 4.8], blur: 4,
    cam: (t) => { const u = eio(t / 7.6); return { yaw: lerp(-40, 6, u), pitch: lerp(13, 23, u), dist: lerp(0.78, 1.04, u), sx: 0.16 * ss(2.8, 5.8, t), sy: 0 }; } },
  orbit: { side: 'center', text: 'rise', rev: 'wipe', veil: [3.3, 5.0], blur: 5,
    cam: (t) => { const u = eio(t / 9.5); return { yaw: lerp(-32, 14, u), pitch: lerp(37, 28, u), dist: lerp(0.98, 1.3, ss(1, 6.5, t)), sx: 0, sy: 0.02 }; } },
  rise: { side: 'center', text: 'track', rev: 'radial', veil: [3.7, 5.2], blur: 4,
    cam: (t) => { const u = eio(t / 5.8); return { yaw: lerp(-6, 0, u), pitch: lerp(86, 27, u), dist: lerp(1.0, 1.24, ss(2, 6.8, t)), sx: 0, sy: 0 }; } },
  dolly: { side: 'center', text: 'wipe', rev: 'scan', veil: [3.0, 4.5], blur: 5,
    cam: (t) => { const u = eio(t / 7.2); return { yaw: lerp(9, -4, u), pitch: lerp(13, 29, u), dist: lerp(0.48, 1.24, u), sx: 0, sy: 0 }; } },
};
// Sam's pick, round fifteen (Nov 24): the default now, =now for the old one
export const KEY = QS.get('open') === 'now' ? null : OPTS[QS.get('open')] ? QS.get('open') : 'dolly';
// three ways to give the headline contrast without the heavy dark veil, behind ?glass= (Sam, Nov 24: "it lacks life,
// it's way too dark... keep the background similar, maybe a nice glass effect behind the text, or three options for a
// better contrast with the background... keep everything in place, the floor plan as well")
//   ?glass=glass  Glass: a light veil, a frosted glass panel behind the words
//   ?glass=paper  Paper: a pale paper haze instead of the dark veil, the headline in ink and red
//   ?glass=spot   Spot: the scene at full brightness, a soft shadow only right behind the words
// Sam's pick, round seventeen (Nov 24): Paper is the default now, made cleaner (a pale area only right behind the words,
// the rest of the drawings and the mat as they are); ?glass=dark brings back the old dark veil
export const GLASS = QS.get('glass') === 'dark' ? null : ['glass', 'paper', 'spot'].includes(QS.get('glass')) ? QS.get('glass') : 'paper';
export const on = !!KEY;
const O = OPTS[KEY] || null;
// the headline on Paper (Sam, round seventeen: "three lines that all have the same weight... animate word by word, the
// text in black one style, and wild places another type of animation, slowly revealing"): the ink words rise one by one,
// each in its own mask, and "wild places." is inked in slowly from left to right, coming out of a soft blur
const TEXT = O && GLASS === 'paper' ? 'words' : O && O.text;
export const S0 = 0.186;                 // the story where both walls are up (fold two ends at 0.183)
export const HOLD = 0.05;                // story units of scroll (60vh) for the hand-over
let holdRaw = 0.07;
export function setup(segT) { holdRaw = HOLD / segT; }
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const SHOOT = QS.has('shoot');
const LE = () => (LO.on && LO.END) || 1.1;     // when the loader has gone

let emEl = null, hero = null, veil = null, rule = null, scan = null, kick = null, kickLine = null, kickSpans = [], lines = [], words = [], sub = null, btns = null, hint = null;
function splitWords(root) {                    // wrap each word (keeping <em>) in a span, for the word-by-word openings
  const out = [];
  const walk = (node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
        for (const p of parts) { if (!p) continue; if (/^\s+$/.test(p)) { frag.append(p); continue; } const w = document.createElement('span'); w.className = 'w'; w.textContent = p; frag.append(w); out.push(w); }
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    }
  };
  walk(root); return out;
}
export function mount() {
  if (!O) return;
  document.body.classList.add('op', `op-${KEY}`, `op-${O.side}`);
  if (GLASS) document.body.classList.add('gl', `gl-${GLASS}`);
  hero = document.getElementById('hero');
  // the rail's beats: the sheet and the fold have already happened when the page opens
  const rail = document.getElementById('rail'); if (rail) rail.innerHTML = '<li>Plans</li><li>Projection</li><li>Matière</li><li>Trois cabanes</li>';
  veil = document.createElement('div'); veil.className = 'op-veil'; veil.setAttribute('aria-hidden', 'true');
  document.querySelector('.hud').before(veil);
  kick = hero.querySelector('.kick'); kickLine = kick && kick.querySelector('i'); kickSpans = kick ? [...kick.querySelectorAll('span')] : [];
  lines = [...hero.querySelectorAll('h1 .ln > span')];
  sub = hero.querySelector('.sub'); btns = hero.querySelector('.btns'); hint = hero.querySelector('.hint');
  if (TEXT === 'blur' || TEXT === 'rise') words = lines.map((l) => splitWords(l));
  if (TEXT === 'words') {
    document.body.classList.add('op-words');
    words = lines.map((l) => splitWords(l).filter((w) => !w.closest('em')));
    words.forEach((ws) => ws.forEach((w) => { const m = document.createElement('span'); m.className = 'wm'; w.replaceWith(m); m.append(w); }));
    emEl = hero.querySelector('h1 em');
  }
  if (TEXT === 'rise') { rule = document.createElement('i'); rule.className = 'op-rule'; hero.querySelector('h1').after(rule); }
  if (TEXT === 'wipe') { scan = document.createElement('i'); scan.className = 'op-scan'; hero.querySelector('h1').append(scan); }
}

// ---- the drawings draw themselves --------------------------------------------------------------------------------
const CX = 7.4, CZ = 7.2;                      // the middle of the cabin's footprint on the plan (world metres)
export function reveal(T, pe, pp, ps, pq, U) {
  if (!O) return;
  const t = STILL ? 99 : T - LE(), R = U.uRevRad.value;
  const ann = ss(3.2, 4.0, t), red = ss(2.4, 3.5, t);
  if (O.rev === 'wipe') {                      // the plan first, then the elevation, then the section, each with its red pen
    pp.set(ss(0.15, 2.3, t), red, ann); pe.set(ss(1.3, 3.1, t), red, ann); ps.set(ss(1.8, 3.6, t), red, ann);
    R.w = -1;
  } else if (O.rev === 'radial') {             // a red ring grows from the cabin across the plan and up the walls
    const r = 31 * eio((t - 0.15) / 3.9), done = r >= 30.9;
    R.set(CX, 0, CZ, done ? -1 : r);
    const x = done ? 1 : 0.5; pp.set(x, red, ann); pe.set(x, red, ann); ps.set(x, red, ann);
  } else {                                     // scan: all three at once, quick
    const x = ss(0.3, 2.5, t); pp.set(x, ss(1.6, 2.8, t), ss(2.4, 3.2, t)); pe.set(x, ss(1.6, 2.8, t), ss(2.4, 3.2, t)); ps.set(x, ss(1.6, 2.8, t), ss(2.4, 3.2, t));
    R.w = -1;
  }
  pq.set(1, clamp((t - 2.4) / 1.2), ann);
}

// ---- the camera -------------------------------------------------------------------------------------------------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const _f = V(0, 0, 0), _L = V(0, 0, 0), _rel = V(0, 0, 0), _e = V(0, 0, 0), _l = V(0, 0, 0), _x = V(0, 0, 0), _y = V(0, 0, 0), _z = V(0, 0, 0), _se = V(0, 0, 0), _up = V(0, 1, 0);
const D2R = Math.PI / 180;
export function camera(T, raw, cam3, cam, phone) {
  if (!O) return;
  const k = ss5(clamp(raw / (holdRaw * 0.92)));          // how far the scroll has handed the camera to the story
  if (k >= 1) return;
  const t = STILL ? 99 : Math.max(0, T - LE());
  // the story's pose here (placeCamera has just set it): the point it looks at and where from
  _f.set(0, 0, -1).applyQuaternion(cam3.quaternion); _L.copy(cam3.position).addScaledVector(_f, cam.dist);
  _rel.copy(cam3.position).sub(_L); const d0 = _rel.length(), yaw0 = Math.atan2(_rel.x, _rel.z);
  const P = O.cam(t), drift = STILL ? 0 : 1.4 * Math.sin((t - 8) * 0.19) * ss(7, 10, t);
  const yaw = yaw0 + (P.yaw + drift) * D2R, pitch = P.pitch * D2R, dist = d0 * P.dist;
  _e.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(_L);
  _l.copy(_L);
  // the frame shifted to one side for a headline on the left; on a phone the model goes up and the text sits below
  const sx = phone ? 0 : P.sx, sy = phone ? 0.13 * ss(2.6, 5.4, t) : P.sy;
  if (sx || sy) {
    _z.copy(_e).sub(_l).normalize(); _x.crossVectors(_up, _z).normalize(); _y.crossVectors(_z, _x);
    const fh = 2 * dist * Math.tan(cam3.fov * Math.PI / 360), fw = fh * cam3.aspect;
    _e.addScaledVector(_x, -sx * fw).addScaledVector(_y, -sy * fh); _l.addScaledVector(_x, -sx * fw).addScaledVector(_y, -sy * fh);
  }
  _se.copy(cam3.position);
  _e.lerp(_se, k); _l.lerp(_L, k);
  cam3.position.copy(_e); cam3.up.set(0, 1, 0); cam3.lookAt(_l);
  cam.dist = _e.distanceTo(_l);
  cam3.updateProjectionMatrix(); cam3.updateMatrixWorld();
}

// ---- the veil, the headline and the HUD ----------------------------------------------------------------------------
const px = (v) => `${v.toFixed(2)}px`;
function textIn(t0, t) {
  const u = t - t0;
  // the kicker: its red hairline draws, then the words
  if (kickLine) { kickLine.style.transform = `scaleX(${out3(u / 0.6).toFixed(3)})`; kickLine.style.transformOrigin = 'left'; }
  kickSpans.forEach((s, i) => { const a = out3((u - 0.25 - i * 0.12) / 0.6); s.style.opacity = a.toFixed(3); s.style.transform = `translateY(${px((1 - a) * 8)})`; });
  if (kick) { kick.style.opacity = 1; kick.style.transform = 'none'; }
  const lineT = (i) => u - 0.35 - i * 0.13;
  if (TEXT === 'words') {
    words.forEach((ws, i) => ws.forEach((w, j) => { const a = outE((u - 0.3 - i * 0.2 - j * 0.085) / 1.0); w.style.transform = `translateY(${((1 - a) * 125).toFixed(2)}%)`; w.style.opacity = clamp(a * 3).toFixed(3); }));
    lines.forEach((l) => { l.style.transform = 'none'; l.style.opacity = 1; l.style.clipPath = ''; });
    if (emEl) {
      const r = clamp((u - 0.95) / 1.9), e = eio(r), p = e * 135 - 20;
      const m = r >= 1 ? '' : `linear-gradient(90deg, #000 ${p.toFixed(1)}%, transparent ${(p + 25).toFixed(1)}%)`;
      emEl.style.webkitMaskImage = m; emEl.style.maskImage = m;
      emEl.style.filter = r < 1 ? `blur(${((1 - out3(r * 1.15)) * 6).toFixed(2)}px)` : '';
    }
  }
  if (TEXT === 'mask') lines.forEach((l, i) => { const a = outE(lineT(i) / 1.15); l.style.transform = `translateY(${((1 - a) * 115).toFixed(2)}%)`; l.style.opacity = 1; l.style.filter = ''; });
  if (TEXT === 'blur') words.forEach((ws, i) => ws.forEach((w, j) => { const a = out3((lineT(i) - j * 0.07) / 0.95); w.style.opacity = a.toFixed(3); w.style.filter = a < 1 ? `blur(${((1 - a) * 14).toFixed(2)}px)` : ''; w.style.transform = `translateX(${((1 - a) * 0.45).toFixed(3)}em)`; }));
  if (TEXT === 'rise') {
    words.forEach((ws, i) => ws.forEach((w, j) => { const a = out4((lineT(i) - j * 0.05) / 0.9); w.style.opacity = a.toFixed(3); w.style.transform = `translateY(${((1 - a) * 0.65).toFixed(3)}em)`; }));
    if (rule) rule.style.transform = `translateX(-50%) scaleX(${out3((u - 1.2) / 0.9).toFixed(3)})`;
  }
  if (TEXT === 'track') lines.forEach((l, i) => { const a = out4((u - 0.3 - i * 0.17) / 1.5); l.style.opacity = clamp(a * 1.3).toFixed(3); l.style.letterSpacing = `${lerp(0.42, -0.02, a).toFixed(3)}em`; l.style.filter = a < 1 ? `blur(${((1 - a) * 6).toFixed(2)}px)` : ''; l.style.transform = 'none'; });
  if (TEXT === 'wipe') {
    let cur = -1, cx = 0;
    lines.forEach((l, i) => {
      const a = eio((u - 0.3 - i * 0.24) / 0.85); l.style.clipPath = a >= 1 ? '' : `inset(-0.2em ${((1 - a) * 100).toFixed(2)}% -0.2em 0)`; l.style.opacity = a > 0 ? 1 : 0; l.style.transform = 'none';
      if (a > 0 && a < 1) { cur = i; cx = a; }
    });
    if (scan) {
      if (cur < 0) scan.style.opacity = 0;
      else { const h = hero.querySelector('h1').getBoundingClientRect(), r = lines[cur].getBoundingClientRect(); scan.style.opacity = 1; scan.style.transform = `translate(${px(r.left - h.left + r.width * cx)}, ${px(r.top - h.top)})`; scan.style.height = px(r.height); }
    }
  }
  const fade = (el, d, dy = 12) => { if (!el) return; const a = out3((u - d) / 0.8); el.style.opacity = a.toFixed(3); el.style.transform = `translateY(${px((1 - a) * dy)})`; el.style.filter = TEXT === 'blur' && a < 1 ? `blur(${((1 - a) * 8).toFixed(2)}px)` : ''; };
  const late = TEXT === 'words' ? 0.4 : 0;   // the slow ink of "wild places." comes first
  fade(sub, 0.95 + late); fade(btns, 1.15 + late); fade(hint, 1.55 + late, 0);
}
export function frame(T, raw, el, phone) {
  if (!O) return;
  const t = STILL ? 99 : T - LE();
  const kt = ss(0, holdRaw * 0.5, raw), kv = ss(0, holdRaw * 0.85, raw);   // the text goes first, then the veil
  // the veil: the drawings step back once they're drawn, and come forward again as the scroll starts
  const a = ss(O.veil[0], O.veil[1], t) * (1 - kv);
  // Paper: no blur at all (Sam, round eighteen: the plan flashed now and then; a backdrop blur over a WebGL canvas that
  // redraws every frame flickers, worst in Safari). The pale wash alone carries the contrast.
  const bl = GLASS === 'glass' ? 2.5 : GLASS === 'paper' ? 0 : GLASS ? 1.5 : O.blur;
  veil.style.setProperty('--a', a.toFixed(3)); veil.style.setProperty('--b', `${(a * bl).toFixed(2)}px`);
  if (GLASS === 'paper') document.body.classList.toggle('gl-lit', a > 0.35);   // the header's ink look while the words are up (css, desktop)
  if (GLASS) el.hero.style.setProperty('--ga', (ss(O.veil[0] + 0.2, O.veil[1] + 0.2, t) * (1 - kv)).toFixed(3));
  // the headline
  textIn(O.veil[0] + 0.55, t);
  const shown = 1 - kt;
  el.hero.style.opacity = shown.toFixed(3); el.hero.style.visibility = shown < 0.01 ? 'hidden' : 'visible';
  const lift = `${(-kt * 34).toFixed(1)}px`;
  el.hero.style.transform = phone ? `translateY(${lift})` : O.side === 'center' ? `translate(-50%, calc(-50% + ${lift}))` : `translateY(calc(-50% + ${lift}))`;
  el.hero.style.filter = '';   // r3: it fades and lifts, no blur (a 6 px blur smeared the red 'wild places.' across the paper)
  // the HUD waits until the hand-over: no fold chip, the rail and the captions come in as the story starts
  if (raw < holdRaw) el.chip.style.opacity = 0;
  el.rail.style.opacity = ((parseFloat(el.rail.style.opacity) || 0) * ss(holdRaw * 0.6, holdRaw * 1.1, raw)).toFixed(3);
  const rx = document.querySelector('.rx'); if (rx) rx.style.opacity = el.rail.style.opacity;   // a restyled rail (?rail=) mirrors #rail
}

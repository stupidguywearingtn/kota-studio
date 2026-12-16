// Three ways to bring the Desk lamp hero to life, behind ?htext= (Sam, Nov 23: "keep the actual hero section, make it
// less dark and less static... animate design, then build, then run... it feels dim around the edges... add a little
// more interaction inside it, more premium"). All three lift the dark edges. Without the switch the hero is unchanged.
// The intro runs on the page clock T and the exit on the scroll s, so reels are frame-exact; in a reel the pointer
// follows a scripted path, live it follows the mouse and drifts on its own when the mouse rests.
//   ?htext=verbs  Verbs: "design" is drawn as an outline and inked, "build" goes up letter by letter like courses of
//                 timber, "run" comes in at a run; then a red rule keeps travelling design, build, run
//   ?htext=light  Light: the lamp's pool follows the pointer over the sheet and the sheet leans a little towards it
//   ?htext=depth  Depth: the three lines float at different depths and move with the pointer; the scroll drifts them
//                 apart sideways at different speeds
const QS = new URLSearchParams('');
// Sam picked Verbs in round thirteen (Nov 24): it is the default now, ?htext=now shows the hero as it was
export const KEY = QS.get('htext') === 'now' || QS.get('open') !== 'now' ? null : ['verbs', 'light', 'depth'].includes(QS.get('htext')) ? QS.get('htext') : 'verbs';
export const on = !!KEY;
const SHOOT = QS.has('shoot');
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3), out4 = (t) => 1 - Math.pow(1 - clamp(t), 4);
let hero = null, fxLamp = null, lines = [], rest = [], V = {}, rule = null;
const P = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, last: -99 };            // the pointer, 0..1 over the screen, eased

export function mount() {
  if (!KEY) return;
  document.body.classList.add('ht', `ht-${KEY}`);
  hero = document.querySelector('.hero');
  lines = [...hero.querySelectorAll('h1 .ln > span')];
  rest = ['.kick', '.sub', '.btns', '.hint'].map((q) => hero.querySelector(q)).filter(Boolean);
  addEventListener('pointermove', (e) => { P.tx = e.clientX / innerWidth; P.ty = e.clientY / innerHeight; P.last = performance.now() / 1000; }, { passive: true });
  if (KEY === 'verbs') {
    // "We design, build / and run cabins / in wild places.": the three verbs get their own spans
    const l0 = lines[0], l1 = lines[1];
    l0.innerHTML = 'We <span class="v v-design"><span class="o" aria-hidden="true">design,</span><span class="f">design,</span></span> <span class="v v-build">' + [...'build'].map((c) => `<i>${c}</i>`).join('') + '</span>';
    l1.innerHTML = 'and <span class="v v-run">run</span> cabins';
    rule = document.createElement('i'); rule.className = 'v-rule'; hero.querySelector('h1').append(rule);
    V = { design: l0.querySelector('.v-design'), build: l0.querySelector('.v-build'), letters: [...l0.querySelectorAll('.v-build i')], run: l1.querySelector('.v-run') };
  }
}

function pointer(T) {
  // live: ease to the mouse, or wander on its own once the mouse has rested 2.5 s; in a reel: the wandering path
  const now = performance.now() / 1000, idle = SHOOT || now - P.last > 2.5;
  const wx = 0.5 + 0.3 * Math.sin(T * 0.55) * Math.cos(T * 0.21), wy = 0.48 + 0.2 * Math.sin(T * 0.73 + 1.1);
  const gx = idle ? wx : P.tx, gy = idle ? wy : P.ty;
  if (SHOOT) { P.x = gx; P.y = gy; } else { P.x += (gx - P.x) * 0.06; P.y += (gy - P.y) * 0.06; }
  return STILL ? { x: 0.5, y: 0.5 } : P;
}

// a small lean of the camera towards the pointer while the hero is up (Light, Depth)
export function camera(s, cam) {
  if (!KEY || KEY === 'verbs' || STILL) return;
  const k = (1 - ss(0.004, 0.04, s)) * (KEY === 'light' ? 1 : 0.6);
  if (k <= 0) return;
  cam.rotateY((0.5 - P.x) * 0.032 * k); cam.rotateX((0.5 - P.y) * 0.022 * k);
}

export function frame(s, T, el, phone) {
  if (!KEY) return;
  const p = ss(0.003, 0.058, s), t = STILL ? 99 : T - 3.35, q = pointer(T);   // reduced motion: the words are simply there
  el.hero.style.opacity = p >= 0.999 ? 0 : 1; el.hero.style.visibility = p >= 0.999 ? 'hidden' : 'visible'; el.hero.style.filter = '';
  el.hero.style.transform = phone ? '' : 'translate(-50%, -50%)';
  const fade = 1 - ss(0, 0.35, p);
  for (const r of rest) r.style.filter = fade < 1 ? `opacity(${fade.toFixed(3)})` : '';
  const lamp = document.querySelector('.hero-fx .lamp'), scrim = document.querySelector('.hero-fx .scrim');
  if (KEY === 'light' && lamp) {
    // the pool of light follows the pointer, a little behind it, and the paper under it warms
    const lx = 22 + q.x * 56, ly = 26 + q.y * 48;
    lamp.style.setProperty('--lx', `${lx.toFixed(2)}%`); lamp.style.setProperty('--ly', `${ly.toFixed(2)}%`);
    if (scrim) { scrim.style.setProperty('--lx', `${(50 + (lx - 50) * 0.35).toFixed(2)}%`); scrim.style.setProperty('--ly', `${(50 + (ly - 50) * 0.35).toFixed(2)}%`); }
  }
  if (KEY === 'verbs') {
    const a = out3(t / 0.75), b = out3((t - 0.45) / 0.6);              // design: the outline, then the ink
    V.design.style.setProperty('--a', a.toFixed(4)); V.design.style.setProperty('--b', b.toFixed(4));
    V.design.style.setProperty('--oa', (1 - ss(0.8, 1, b)).toFixed(4));   // the outline goes once inked, or it thickens the word
    V.letters.forEach((l, i) => { const u = out4((t - 0.75 - i * 0.09) / 0.5); l.style.transform = `translateY(${((1 - u) * 0.9).toFixed(3)}em)`; l.style.opacity = clamp(u * 2).toFixed(3); });
    const r = out4((t - 1.35) / 0.55);                                  // run: in at a run, a short blur behind it
    V.run.style.transform = `translateX(${((1 - r) * -1.6).toFixed(3)}em) skewX(${((1 - r) * -14).toFixed(2)}deg)`; V.run.style.opacity = clamp(r * 1.5).toFixed(3);
    V.run.style.filter = r < 1 ? `blur(${((1 - r) * 5).toFixed(2)}px)` : '';
    lines.forEach((sp, i) => { if (i === 2) { const u = out3((t - 1.6) / 0.7); sp.style.transform = `translateY(${((1 - u) * 0.6).toFixed(3)}em)`; sp.style.opacity = u.toFixed(3); } });
    // the red rule: under design, then build, then run, and round again, while the hero is up
    const h1 = rule.parentElement.getBoundingClientRect(), W = [V.design, V.build, V.run].map((w) => w.getBoundingClientRect());
    const c = Math.max(0, t - 2.0) / 1.3, i0 = Math.floor(c) % 3, i1 = (i0 + 1) % 3, m = ss(0.62, 1, c % 1);
    const A = W[i0], B = W[i1], x = A.left + (B.left - A.left) * m, w = A.width + (B.width - A.width) * m, y = A.bottom + (B.bottom - A.bottom) * m;
    rule.style.transform = `translate(${(x - h1.left).toFixed(1)}px, ${(y - h1.top - 4).toFixed(1)}px) scaleX(${(w * out3((t - 1.9) / 0.5)).toFixed(1)})`;
    rule.style.opacity = (1 - ss(0, 0.3, p)).toFixed(3);
    // the plain words of the first two lines come in with their verb, not before it
    lines.forEach((sp, i) => { const e = ss(0.1 + 0.12 * i, 0.6 + 0.12 * i, p); if (i < 2) { const u = out3((t - [0, 1.25][i]) / 0.45); sp.style.opacity = (u * (1 - e)).toFixed(3); sp.style.transform = `translateY(${((1 - u) * 0.3 - e * 0.5).toFixed(3)}em)`; } else if (e > 0) { sp.style.opacity = (1 - e).toFixed(3); sp.style.transform = `translateY(${(-e * 0.5).toFixed(3)}em)`; } });
  }
  if (KEY === 'depth') lines.forEach((sp, i) => {
    const dir = i % 2 ? 1 : -1, u = out4((t - 0.13 * i) / 1.15), far = [24, 32, 18][i], z = [-18, 10, 26][i];
    const px = (q.x - 0.5) * z, py = (q.y - 0.5) * z * 0.5;
    sp.style.transform = `translate(calc(${((1 - u) * -dir * 16 + dir * p * far).toFixed(3)}vw + ${px.toFixed(1)}px), ${py.toFixed(1)}px)`;
    sp.style.opacity = (clamp(u * 1.4) * (1 - ss(0.45, 1, p))).toFixed(3);
  });
}

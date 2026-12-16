// Three openings for the hero, behind ?hero= (Sam, Nov 23: "the paper more centred, at an angle, the headline on top,
// the floor plan a bit blurred behind it, and when we start scrolling the text disappears and the 3D forms").
// Without the switch the page is exactly as before. Each option is a camera pose for the first screen (blended into the
// story's own camera path by the end of fold one), a look for the canvas (blur, dimming, a lamp) and a layout for the
// headline. The scroll does the rest: the text fades and lifts, the blur clears, the folds start.
//   ?hero=angle   Angled: the whole sheet centred at a three-quarter angle, softly blurred and dimmed, the headline centred over it
//   ?hero=rise    Rise: low over the paper, the near drawing out of focus, the headline above the paper's far edge; the
//                 elevation stands up in front of the camera and the camera rises with it
//   ?hero=lamp    Desk lamp: the sheet lying a little askew on the desk under a lamp, the headline printed on it in ink;
//                 the sheet turns square and the room light comes up
import * as THREE from 'three';
import * as WILD from './wild.js';

// Sam picked Desk lamp on Nov 23 (review round six): it is the opening now. ?hero=now shows the old one, the other two stay
// behind the switch for comparing.
const Q = new URLSearchParams('').get('hero');
export const KEY = Q === 'now' || new URLSearchParams('').get('open') !== 'now' ? null : (Q || 'lamp');   // the openings (?open=, Dolly by default since round fifteen) have their own camera and look
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const ss5 = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;

// the sheet lies flat over x 0..30.4, z -10.4..17.2 (the plan, the elevation behind it, the section and the quarter)
const OPTS = {
  angle: { tgt: [15.2, 0, 3.2], dir: [0.3, -0.83, -0.48], up: [0, 1, 0], fov: 30, fit: [35, 26.5], fitP: [32, 60], shiftP: [0, 0.06],
    blur: 5, dim: 0.64, drift: 3.5, ink: false, from: 0.03, until: 0.125 },
  rise: { eye: [7.2, 6.2, 31], look: [8.4, -0.6, 3.0], fov: 40, eyeP: [6.8, 8.5, 37], lookP: [7.6, -0.8, 3.5], fovP: 54,
    blur: 0, dim: 0.82, dof: true, drift: 2.2, ink: false, from: 0.03, until: 0.125 },
  lamp: { tgt: [15.2, 0, 3.4], dir: [0.05, -1, -0.16], up: [-0.26, 0, -0.97], fov: 26, fit: [42, 31], fitP: [34, 60], shiftP: [0, 0.13],
    blur: 3.2, dim: 0.96, lamp: true, drift: 1.6, ink: true, from: 0.004, until: 0.11 },
  // round eleven, bright and wild (wild.js builds the place): the drawing lies in a forest clearing / by a lake at dawn /
  // in a clearing seen from a drone high above the forest
  clearing: { tgt: [15.2, 0, 2.6], dir: [0.2, -1, -0.42], up: [-0.1, 0, -1], fov: 30, fit: [62, 42], fitP: [46, 84], shiftP: [0, 0.1],
    blur: 0, dim: 1, wild: true, drift: 2.2, ink: true, from: 0.01, until: 0.12 },
  lake: { eye: [9, 11, 60], look: [14, -2, -12], fov: 44, eyeP: [10, 15, 70], lookP: [14, -3, -12], fovP: 60,
    blur: 0, dim: 1, wild: true, drift: 1.8, ink: false, from: 0.02, until: 0.125 },
  aerial: { tgt: [14, 0, 1.5], dir: [0.05, -1, -0.1], up: [0, 0, -1], fov: 30, fit: [150, 104], fitP: [110, 210], shiftP: [0, 0],
    blur: 0, dim: 1, wild: true, drift: 2.6, ink: false, from: 0.0, until: 0.125 },
};
const O = OPTS[KEY] || null;
export const on = !!O;

let fx = null, gl = null, lastT = 0;
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;   // no drift for people who ask for less motion
const _Yax = new THREE.Vector3(0, 1, 0);
// the wild place around the maquette, for the three bright openings (called once the scene and its ground exist)
export function env({ scene, desk }) { return O && O.wild ? WILD.build({ scene, desk, kind: KEY }) : null; }
export function mount() {
  if (!O) return;
  document.body.classList.add('hero-opt', `hero-${KEY}`);
  gl = document.getElementById('gl');
  fx = document.createElement('div'); fx.className = 'hero-fx'; fx.setAttribute('aria-hidden', 'true');
  fx.innerHTML = '<i class="dof"></i><i class="lamp"></i><i class="scrim"></i>';
  document.querySelector('.hud').before(fx);
}

// the opening camera, blended into whatever the story's camera is doing at this point of the scroll
const _q = new THREE.Quaternion(), _m = new THREE.Matrix4(), _x = V(0, 0, 0), _y = V(0, 0, 0), _z = V(0, 0, 0), _f = V(0, 0, 0), _a = V(0, 0, 0), _b = V(0, 0, 0), _p = V(0, 0, 0);
function pose(camera, phone) {
  let eye, look, fov, up = V(0, 1, 0);
  if (O.eye) { eye = V(...(phone ? O.eyeP : O.eye)); look = V(...(phone ? O.lookP : O.look)); fov = phone ? O.fovP : O.fov; }
  else {
    const dir = V(...O.dir).normalize(), fit = phone ? O.fitP : O.fit, t = Math.tan(O.fov * Math.PI / 360), dist = Math.max(fit[1] / 2 / t, fit[0] / 2 / (t * camera.aspect));
    look = V(...O.tgt); fov = O.fov; up = V(...O.up).normalize();
    if (phone && O.shiftP) look.z += O.shiftP[1] * fit[1];
    eye = look.clone().addScaledVector(dir, -dist);
  }
  if (O.drift && !STILL) { const a = O.drift * Math.PI / 180 * Math.sin(lastT * 0.24); eye.sub(look).applyAxisAngle(_Yax, a).add(look); if (!O.eye) up.applyAxisAngle(_Yax, a); }
  _z.copy(eye).sub(look).normalize(); _x.crossVectors(up, _z).normalize(); _y.crossVectors(_z, _x); _m.makeBasis(_x, _y, _z); _q.setFromRotationMatrix(_m);
  return { eye, look, dist: eye.distanceTo(look), fov };
}
export function camera(s, camera, cam, phone) {
  if (!O || s >= O.until) return;
  const e = ss5(ss(O.from, O.until, s)), P = pose(camera, phone);
  // the story's pose: what it looks at and from how far
  _f.set(0, 0, -1).applyQuaternion(camera.quaternion); _a.copy(camera.position).addScaledVector(_f, cam.dist);
  const dist = Math.exp(lerp(Math.log(P.dist), Math.log(cam.dist), e));
  _b.copy(P.look).lerp(_a, e);
  _p.copy(camera.position); camera.quaternion.copy(_q.slerp(camera.quaternion, e));
  _f.set(0, 0, -1).applyQuaternion(camera.quaternion);
  camera.position.copy(_b).addScaledVector(_f, -dist);
  camera.fov = Math.exp(lerp(Math.log(P.fov), Math.log(cam.fov), e)); cam.dist = dist; cam.fov = camera.fov;
}

// the look of the first screen and the headline, as the scroll moves on
export function frame(s, el, phone, T = 0) {
  if (!O) return;
  lastT = T;
  const out = ss(0.0, 0.034, s), ho = 1 - ss(0.012, 0.04, s);
  const blur = O.blur * (1 - out), dim = lerp(O.dim, 1, out);
  gl.style.filter = out >= 1 ? '' : `blur(${blur.toFixed(2)}px) brightness(${dim.toFixed(3)})`;
  fx.style.opacity = (1 - out).toFixed(3); fx.style.visibility = out >= 1 ? 'hidden' : 'visible';
  el.hero.style.opacity = ho; el.hero.style.visibility = ho < 0.01 ? 'hidden' : 'visible';
  const lift = (1 - ho) * 34;
  el.hero.style.transform = phone ? '' : `translate(-50%, calc(-50% - ${lift.toFixed(1)}px))`;
  el.hero.style.filter = ho < 1 ? `blur(${((1 - ho) * 6).toFixed(2)}px)` : '';
}

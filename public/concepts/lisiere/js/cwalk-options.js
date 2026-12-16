// Three handoffs from the cabins run into "Inside the Lisière 50", behind ?cwalk= (Sam, Dec 3: "the walk is scrolling
// up, overlaying the cabin section, which is nice. But maybe reverse it: inside the Lisière sits behind the cabin section,
// so after the 80 that section scrolls away and the walk is already fixed in place. Or provide three options for the
// transition to the walk-through"). Without the switch the walk slides up over the held 80 as before. Wide screens only,
// phones keep the plain scroll (their cabins column does not pin).
//   ?cwalk=lift    Lift away (Sam's idea): the walk waits behind, fixed, and the cabins lift off it like a sheet, with
//                  their shadow on the walk easing off as they go
//   ?cwalk=gable   Gable window: the walk opens through a cabin-shaped window in the middle of the 80's photo, outlined
//                  in the drawing red, that grows until it fills the screen
//   ?cwalk=walkin  Walk in: the camera pushes into the 80's glass while the words step back, and the walk arrives out of
//                  it, still moving forward
// In all three the walk holds its first view (the porch steps) for the screen the handoff takes, then starts, so its
// first caption is never missed. The walk section is a screen longer to keep its pace.
// Sam picked Lift away, his own idea (picks19, Dec 3): the default now. ?cwalk=now brings back the walk sliding up over.
// Dec 3, Sam: "so to transition into the walkthrough, instead of that slide going up and revealing what's behind it,
// can we create that same image transition? After the Lisière 80, instead of scrolling up, the same image transition to
// reveal the inside of the Lisière 50."
//   ?cwalk=drawn   Drawn (the default now): the 80's photo dims to the dark sheet, the walk's first view is drawn on it in
//                  white line and washes in, exactly as the photos change above (js/cphoto-options.js drawWalk). The
//                  walk waits fixed behind the held 80 and keeps drawing its first view, which the change reads as its
//                  next picture, so the last frame of the change is the walk itself. ?cwalk=lift is Lift away.
import * as CP from './cphoto-options.js';
const QS = new URLSearchParams('');
export const KEY = QS.get('cwalk') === 'now' ? null : ['lift', 'gable', 'walkin', 'drawn'].includes(QS.get('cwalk')) ? QS.get('cwalk') : 'drawn';
const wide = () => innerWidth > 760;
const on = () => !!KEY && wide();
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

let stage = null, svg = null, poly = null, dim = null, shade = null, cvBlock = null, cvView = null, walkStage = null, photos = null, cvShade = null, cvName = null;
// the cabins run hands over its photos (they arrive one by one, the array is filled in place)
export function setPhotos(p) { photos = p; }
export function mount(coStage) {
  if (!KEY) return;
  document.body.classList.add('cw', `cw-${KEY}`);
  stage = coStage;
  if (KEY === 'gable') {
    // the window's outline and a dimming of the photo around it live on the cabins stage, under the walk: the walk
    // covers the inner half of the line, so the red reads as the window's frame
    stage.insertAdjacentHTML('beforeend', '<svg class="cw-win" aria-hidden="true" preserveAspectRatio="none"><rect class="cw-dim" x="0" y="0" width="100%" height="100%"/><polygon class="cw-line" points=""/></svg>');
    svg = stage.querySelector(".cw-win"); poly = svg.querySelector('polygon'); dim = svg.querySelector('rect');
  }
}
export const noHold = () => KEY === 'lift' && wide();
// Lift away: until the cabins start to lift the walk is wholly under them, so it is not drawn (it was, for a screen)
// Drawn: likewise until the handoff's screen begins (the change reads the walk's canvas from then on)
// and while the drawing plays from its snapshot of the walk (walkIdle, set by drawnFrame just before the walk draws)
let walkIdle = false, hasSnap = false, walkWasOn = false;
export const covered = (r) => (KEY === 'lift' || KEY === 'drawn') && wide() && (r.top > 1 || (KEY === 'drawn' && walkIdle));
// the scroll (px) the walk holds its first view for, while the handoff plays
export const lag = (vh) => (on() ? vh : 0);
// how far the walk's top must be above the screen before the header turns light over it
export const headAt = (vh) => !on() ? 0 : KEY === 'lift' ? vh - 64 : KEY === 'gable' ? vh * 0.78 : KEY === 'drawn' ? vh * 0.86 : vh * 0.55;

// called every frame by the walk (sections.js insideFrame) with the walk section's box
export function frame(sec, r, vh) {
  if (!KEY) return;
  if (!walkStage) walkStage = sec.querySelector('.inside-stage');
  if (!wide()) { walkStage.style.clipPath = walkStage.style.opacity = walkStage.style.transform = walkStage.style.visibility = ''; return; }
  if (KEY === 'drawn') return drawnFrame(r, vh);
  const g = clamp(-r.top / vh);                       // 0 to 1 over the handoff's screen
  const vw = innerWidth;
  if (KEY === 'lift') {
    // the cabins' shadow on the walk eases off as they lift away
    if (!shade) { shade = document.createElement('i'); shade.className = 'cw-shade'; walkStage.append(shade); }
    shade.style.opacity = (0.62 * (1 - ss(0, 1, g))).toFixed(3);
  } else if (KEY === 'gable') {
    // hidden until the 80 has had its rest, then a window opens to about a fifth of the screen, stays a window while
    // it grows slowly through the first half, and rushes out over the second
    if (g <= 0) { walkStage.style.clipPath = 'polygon(0 0, 0 0, 0 0)'; svg.style.opacity = '0'; return; }
    if (g >= 1) { walkStage.style.clipPath = 'none'; svg.style.opacity = '0'; return; }
    const H = 2.7 * Math.max(vw, vh), h0 = vh * 0.24, open = 1 - Math.pow(1 - ss(0, 0.1, g), 3), e = Math.pow(ss(0.06, 1, g), 2.6);
    const h = h0 * open + (H - h0) * e;
    const cx = vw * (0.63 - 0.08 * e), cy = vh * 0.57, hw = h * 0.42;
    const pts = [[cx - hw, cy + 0.45 * h], [cx - hw, cy - 0.05 * h], [cx, cy - 0.55 * h], [cx + hw, cy - 0.05 * h], [cx + hw, cy + 0.45 * h]];
    walkStage.style.clipPath = `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;
    // the outline lives on the cabins stage, whose box is not the screen: place it in the svg's own frame
    const sb = svg.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${sb.width.toFixed(1)} ${sb.height.toFixed(1)}`);
    poly.setAttribute('points', pts.map(([x, y]) => `${(x - sb.left).toFixed(1)},${(y - sb.top).toFixed(1)}`).join(' '));
    dim.style.opacity = (0.34 * ss(0, 0.5, g)).toFixed(3);
    svg.style.opacity = (ss(0, 0.04, g) * (1 - ss(0.75, 0.95, g))).toFixed(3);
  } else if (KEY === 'walkin') {
    if (!cvView) { cvView = stage.querySelector('.maq-view'); cvBlock = stage.querySelector('.cv-block'); }
    // the words step back first, the camera pushes into the 80's glass, the walk comes out of it still moving in
    const push = ss(0, 0.72, g), o = ss(0.42, 0.74, g);
    cvView.style.transformOrigin = '72% 63%';
    cvView.style.transform = g > 0 ? `scale(${(1 + 1.4 * push * push).toFixed(4)})` : '';
    // light through the glass, and the lens losing focus as it gets close
    cvView.style.filter = g > 0 ? `brightness(${(1 + 0.4 * push * push).toFixed(3)}) blur(${(7 * push * push).toFixed(2)}px)` : '';
    if (cvBlock) { const b = ss(0, 0.32, g); cvBlock.style.opacity = (1 - b).toFixed(3); cvBlock.style.translate = `0 ${(-26 * b).toFixed(1)}px`; }
    walkStage.style.opacity = o.toFixed(3);
    // the walk starts pushed in too and settles back to its frame, the way a zoom-through cut is made in film
    walkStage.style.transform = g < 1 ? `scale(${(1.3 - 0.3 * ss(0.4, 1, g)).toFixed(4)})` : '';
  }
}

// Drawn: g runs over the handoff's screen (the 80 held, the walk fixed behind it). The 80 rests through the first tenth,
// the change plays to 0.88, the walk's own words fade in over its last steps, and the walk then holds its first view for
// the rest of the screen before it starts walking.
const DU = (g) => clamp((g - 0.1) / 0.78);
function drawnFrame(r, vh) {
  if (!cvView) { cvView = stage.querySelector('.maq-view'); cvBlock = stage.querySelector('.cv-block'); cvShade = stage.querySelector('.cv-shade'); cvName = stage.querySelector('.maq-name'); }
  const g = clamp(-r.top / vh), u = r.top > 0 ? 0 : DU(g);
  const cvB = walkStage.querySelector('canvas'), imA = photos && photos[2];
  // the walk holds its first view all through the change, so one snapshot of it serves the whole change (one upload,
  // not one a frame), and the hidden walk stops drawing meanwhile. It draws again just before it fades in over the
  // change's last steps, so it is warm when it shows. A snapshot needs a frame the walk has actually drawn.
  if (r.top > 0 || u <= 0) hasSnap = false;
  const late = u > 0.85, fresh = u > 0 && !hasSnap && walkWasOn;
  if (fresh) hasSnap = true;
  walkIdle = u > 0 && !late && hasSnap;
  walkWasOn = r.top <= 1 && !walkIdle;
  const shader = r.top <= 0 && CP.drawWalk(cvView, imA, cvB, u, fresh);
  // the walk itself: hidden while it slides up into place under the 80, then shown once the change has finished drawing
  // it (with no shader, under reduced motion: a plain dissolve over the change's window)
  const o = r.top > 0 ? 0 : shader || CP.active() ? ss(0.9, 1, u) : ss(0.15, 0.85, u);
  walkStage.style.opacity = o >= 1 ? '1' : o.toFixed(3);
  walkStage.style.visibility = o <= 0 ? 'hidden' : 'visible';   // explicit: the stylesheet hides it until the change has run
  // the cabins' words step back while the sheet is dark, so the walk arrives clean; the shade on the photo with them
  const w = ss(0.42, 0.8, u);
  if (cvBlock) { cvBlock.style.opacity = (1 - w).toFixed(3); cvBlock.style.translate = w > 0 ? `0 ${(-18 * w).toFixed(1)}px` : ''; cvBlock.style.visibility = w >= 1 ? 'hidden' : ''; }
  if (cvShade) cvShade.style.opacity = (1 - ss(0.5, 0.9, u)).toFixed(3);
  if (cvName) cvName.style.opacity = (1 - ss(0.3, 0.6, u)).toFixed(3);
}

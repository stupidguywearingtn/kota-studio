// Three loaders, behind ?loader= (Sam, Nov 24: "more like architecture outline animations, super simple, on the three
// blocks with the red line, and then maybe on the word. And as you do the animation, fill up from the left to the
// right, like a nice scanning effect, and then it loads"). Without the switch the loader is unchanged.
// All three use one lockup: the mark (three squares, the red diagonal) beside the word, as hairlines that fill.
//   ?loader=trace   Trace: the squares are drawn one after the other, then the red line, then a pen traces the word;
//                   a red scan line crosses the lockup and fills it solid behind it, then it lifts away
//   ?loader=guides  Guides: drafting guide lines run out across the screen through every edge of the mark and the
//                   word's baseline, the mark is inked on them, the scan fills it, the guides pull back in
//   ?loader=scan    Scan: the lockup sits faint as a hairline outline over a dimension line, a red scanner beam
//                   sweeps the whole screen and fills it as it passes, a counter reads the sweep, then a second pass
//                   wipes the dark away left to right and the page is there
// The build runs on TL (seconds since the mark started, so it carries on from the first paint while the drawings
// render), in a reel on the page clock T so the clip shows all of it. The exit runs on T and is over by END.
const QS = new URLSearchParams('');
// Sam's pick, round fifteen (Nov 24): the default now, =now for the old one
export const KEY = QS.get('loader') === 'now' ? null : ['trace', 'guides', 'scan'].includes(QS.get('loader')) ? QS.get('loader') : 'guides';
export const on = !!KEY;
// page clock T when the opening may start drawing (the opening reads END), and when the loader is fully gone. Guides
// ends by flying into the mark's top-right square until its paper white fills the screen, then fades onto the
// drawings, which are already tracing as we land (Sam, Nov 24: "zoom into the square on the right, enter the white
// square, and zoom out of the white so it lands on the paper already tracing the outline")
export const END = KEY === 'guides' ? 2.45 : KEY ? 2.8 : 1.1;
const GONE = KEY === 'guides' ? 3.1 : END;
const SHOOT = QS.has('shoot');
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const io = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const o3 = (t) => 1 - Math.pow(1 - clamp(t), 3);
const VB = 480, WX0 = 150, WX1 = 452;                                   // the lockup's viewBox width, the word's span
let L = null, X = {}, started = false;

// rects and lines, not paths: main.js draws every path in the loader on its own clock while the page boots
const LOCK = `<svg class="lx-lock" viewBox="0 0 480 120" aria-hidden="true">
  <defs>
    <clipPath id="lx-cw"><rect class="lx-cwr" x="0" y="-10" width="0" height="140"/></clipPath>
    <clipPath id="lx-cf"><rect class="lx-cfr" x="0" y="-10" width="0" height="140"/></clipPath>
  </defs>
  <g class="lx-out">
    <rect class="lx-s" x="14" y="14" width="40" height="40" pathLength="1"/>
    <rect class="lx-s" x="66" y="14" width="40" height="40" pathLength="1"/>
    <rect class="lx-s" x="14" y="66" width="40" height="40" pathLength="1"/>
    <line class="lx-d" x1="66" y1="66" x2="106" y2="106" pathLength="1"/>
    <g clip-path="url(#lx-cw)">
      <text class="lx-word lx-wo" x="${WX0}" y="80" textLength="${WX1 - WX0}" lengthAdjust="spacing">LISIÈRE</text>
      <text class="lx-sub lx-so" x="${WX0 + 2}" y="106" textLength="${WX1 - WX0 - 4}" lengthAdjust="spacing">CABANES EN PLEINE NATURE</text>
    </g>
  </g>
  <g class="lx-fill" clip-path="url(#lx-cf)">
    <rect class="lx-sf" x="14" y="14" width="40" height="40"/><rect class="lx-sf" x="66" y="14" width="40" height="40"/><rect class="lx-sf" x="14" y="66" width="40" height="40"/>
    <line class="lx-df" x1="66" y1="66" x2="106" y2="106"/>
    <text class="lx-word lx-wf" x="${WX0}" y="80" textLength="${WX1 - WX0}" lengthAdjust="spacing">LISIÈRE</text>
    <text class="lx-sub lx-sf2" x="${WX0 + 2}" y="106" textLength="${WX1 - WX0 - 4}" lengthAdjust="spacing">CABANES EN PLEINE NATURE</text>
  </g>
  <line class="lx-pen" x1="0" y1="28" x2="0" y2="92"/>
  <line class="lx-scan" x1="0" y1="-6" x2="0" y2="126"/>
</svg>`;

export function mount() {
  if (!KEY) { document.body.classList.add('lx-old'); return; }   // the old loader shows its marks (hidden until a loader is picked)
  document.body.classList.add('lx', `lx-${KEY}`);
  L = document.getElementById('loader');
  L.insertAdjacentHTML('afterbegin', LOCK);
  const lock = L.querySelector('.lx-lock');
  X = { lock, s: [...lock.querySelectorAll('.lx-s')], d: lock.querySelector('.lx-d'), cw: lock.querySelector('.lx-cwr'), cf: lock.querySelector('.lx-cfr'),
    pen: lock.querySelector('.lx-pen'), scan: lock.querySelector('.lx-scan'), out: lock.querySelector('.lx-out'), fill: lock.querySelector('.lx-fill') };
  if (KEY === 'guides') {
    // guide lines through every edge of the three squares, the word's cap line and baseline and its two ends
    const H = [14, 54, 66, 106, 37, 80], Vv = [14, 54, 66, 106, WX0, WX1];
    const g = document.createElement('div'); g.className = 'lx-gd';   // not lx-guides: that is also a class on <body>, and its rule (no clicks) turned off every link on the page
    g.innerHTML = H.map((y, i) => `<i class="lx-g h" data-y="${y}" data-i="${i}"></i>`).join('') + Vv.map((x, i) => `<i class="lx-g v" data-x="${x}" data-i="${i}"></i>`).join('')
      + '<i class="lx-g r"></i>';
    L.prepend(g);
    X.h = [...g.querySelectorAll('.lx-g.h')]; X.v = [...g.querySelectorAll('.lx-g.v')]; X.r = g.querySelector('.lx-g.r');
  }
  if (KEY === 'scan') {
    L.insertAdjacentHTML('beforeend', `<div class="lx-dim"><i class="lx-tk"></i><span class="lx-l">Lecture des plans</span><b class="lx-n">000</b><span class="lx-r">Feuille F50 · 1:50</span><i class="lx-tk"></i></div>
      <i class="lx-bed"></i><i class="lx-beam"></i>`);
    X.n = L.querySelector('.lx-n'); X.dim = L.querySelector('.lx-dim'); X.beam = L.querySelector('.lx-beam'); X.bed = L.querySelector('.lx-bed');
  }
  // r9: nothing draws until the page's clock starts (Sam, Nov 25: "one or two lines appear alone, and we wait 1 or 2
  // seconds before the loader animation"). It used to start on real time at the first paint, then the 3D's boot froze
  // the page for about 2 s with the first guide lines out, and the page clock replayed it from zero. Now the screen
  // stays plain dark through the boot and the loader plays whole, once.
  render(0, -1);
}

// the lockup's box on screen and a viewBox x to a screen x
const box = () => X.lock.getBoundingClientRect();
const sx = (r, x) => r.left + (x / VB) * r.width;
const sy = (r, y) => r.top + (y / 120) * r.height;

// b: the build clock, T: the page clock (-1 before it starts)
function render(b, T) {
  if (STILL) b = 9;
  const e = T < 0 ? 0 : io((T - 1.95) / 0.8);                          // the exit, 1.95 to 2.75 on the page clock
  if (KEY === 'trace') {
    X.s.forEach((p, i) => { p.style.strokeDashoffset = (1 - io((b - 0.05 - i * 0.22) / 0.42)).toFixed(4); });
    X.d.style.strokeDashoffset = (1 - io((b - 0.78) / 0.26)).toFixed(4);
    const w = io((b - 0.95) / 0.6), wx = WX0 - 4 + (WX1 - WX0 + 8) * w;   // the pen traces the word
    X.cw.setAttribute('width', w > 0 ? wx.toFixed(2) : 0);
    pen(wx, w > 0.001 && w < 0.999 ? 1 : 0);
    const s = io((b - 1.5) / 0.55), x = -6 + (VB + 12) * s;              // then the scan fills it, left to right
    X.cf.setAttribute('width', Math.max(0, x).toFixed(2));
    scan(x, s > 0.001 && s < 0.999 ? 1 : 0);
    X.lock.style.transform = `translateY(${(-14 * e).toFixed(2)}px)`;
    X.lock.style.opacity = (1 - ss(0, 0.7, e)).toFixed(3);
  }
  if (KEY === 'guides') {
    const r = box(), W = innerWidth, Hh = innerHeight;
    const gin = (i) => o3((b - 0.05 - i * 0.05) / 0.5), gout = 1 - io((b - 1.75 - (T < 0 ? 0 : 0)) / 0.45);
    X.h.forEach((g, i) => { const y = sy(r, +g.dataset.y), k = gin(i) * gout; g.style.top = `${y.toFixed(1)}px`; g.style.transformOrigin = `${(r.left + r.width / 2).toFixed(1)}px 0`; g.style.transform = `scaleX(${k.toFixed(4)})`; g.style.opacity = (0.55 * ss(0, 0.2, k)).toFixed(3); });
    X.v.forEach((g, i) => { const x = sx(r, +g.dataset.x), k = gin(i + 1) * gout; g.style.left = `${x.toFixed(1)}px`; g.style.transformOrigin = `0 ${(r.top + r.height / 2).toFixed(1)}px`; g.style.transform = `scaleY(${k.toFixed(4)})`; g.style.opacity = (0.55 * ss(0, 0.2, k)).toFixed(3); });
    { // the red construction line at 45 degrees through the diagonal, then trimmed back to the mark
      const px = sx(r, 86), py = sy(r, 86), len = Math.hypot(W, Hh) * 1.2, k = o3((b - 0.75) / 0.4) * gout;
      X.r.style.left = `${px.toFixed(1)}px`; X.r.style.top = `${py.toFixed(1)}px`; X.r.style.width = `${len.toFixed(0)}px`;
      X.r.style.transform = `translate(-50%, -50%) rotate(45deg) scaleX(${k.toFixed(4)})`; X.r.style.opacity = (0.7 * ss(0, 0.15, k)).toFixed(3);
    }
    X.s.forEach((p, i) => { p.style.strokeDashoffset = (1 - io((b - 0.5 - i * 0.12) / 0.4)).toFixed(4); });
    X.d.style.strokeDashoffset = (1 - io((b - 1.0) / 0.25)).toFixed(4);
    // round five: the word and its tag line are written a quarter second sooner (0.72 to 1.17 s, was 0.95 to 1.45), so
    // at 1.2 s the whole lockup is on screen and reads centred, not just the mark and "FER"
    const w = io((b - 0.72) / 0.45); X.cw.setAttribute('width', (WX0 - 4 + (WX1 - WX0 + 8) * w).toFixed(2));
    pen(0, 0);
    const s = io((b - 1.35) / 0.55), x = -6 + (VB + 12) * s;
    X.cf.setAttribute('width', Math.max(0, x).toFixed(2));
    scan(x, s > 0.001 && s < 0.999 ? 1 : 0);
    // into the square: the lockup grows about the top-right square, slow then fast, until its paper white fills
    // everything. r22 (Sam, Dec 3: "it goes straight, shifting a little to the right, then halfway it shifts back to
    // the left, so it feels like a curve"): the square used to slide to the middle of the screen while it grew, and once
    // the growth overtook the slide its left edge swung back (690 px out to 769, then away left). Now it stays where it
    // is and only grows, so every edge moves straight out from the first frame, like flying straight at it.
    const z = T < 0 || STILL ? 0 : clamp((T - 1.95) / 0.72), zi = z * z * z;
    if (z > 0) {
      const k = Math.exp(zi * Math.log(90));
      X.lock.style.transformOrigin = `${(86 / VB * 100).toFixed(3)}% ${(34 / 120 * 100).toFixed(3)}%`;
      X.lock.style.transform = `scale(${k.toFixed(3)})`;
      X.lock.querySelectorAll('.lx-word, .lx-sub').forEach((n) => { n.style.opacity = (1 - ss(0, 0.35, z)).toFixed(3); });
    } else X.lock.style.transform = '';
    X.lock.style.opacity = 1;
  }
  if (KEY === 'scan') {
    const r = box(), W = innerWidth;
    const a = ss(0.0, 0.35, b);                                        // the faint hairlines are simply there
    X.s.forEach((p) => { p.style.strokeDashoffset = 0; }); X.d.style.strokeDashoffset = 0;
    X.cw.setAttribute('width', VB);
    X.out.style.opacity = (0.4 * a).toFixed(3); X.dim.style.opacity = a.toFixed(3);
    const s = io((b - 0.35) / 1.45), bx = -0.06 * W + 1.12 * W * s;      // the beam crosses the whole screen
    const fx = clamp((bx - r.left) / r.width) * VB;
    X.cf.setAttribute('width', fx.toFixed(2));
    X.n.textContent = String(Math.round(100 * s)).padStart(3, '0');
    X.dim.style.setProperty('--k', s.toFixed(4));
    let beam = bx, show = s > 0.001 && s < 0.999 ? 1 : 0;
    if (e > 0) { beam = -0.02 * W + 1.06 * W * e; show = e < 0.999 ? 1 : 0; } // the second pass takes the dark away
    X.beam.style.transform = `translateX(${beam.toFixed(1)}px)`; X.bed.style.transform = `translateX(${beam.toFixed(1)}px)`;
    X.beam.style.opacity = show; X.bed.style.opacity = (show * (e > 0 ? 0 : 1)).toFixed(3);
    const cut = e > 0 ? `inset(0 0 0 ${(clamp(beam / W) * 100).toFixed(3)}%)` : 'none';
    L.style.clipPath = cut; L.style.webkitClipPath = cut;
    scan(0, 0); pen(0, 0);
  }
  return e;
}
function pen(x, o) { X.pen.setAttribute('x1', x.toFixed(2)); X.pen.setAttribute('x2', x.toFixed(2)); X.pen.style.opacity = o; }
function scan(x, o) { X.scan.setAttribute('x1', x.toFixed(2)); X.scan.setAttribute('x2', x.toFixed(2)); X.scan.style.opacity = o; }

// TL: seconds since the mark started drawing; T: the page clock
export function frame(TL, T, el) {
  if (!KEY) return;
  started = true;
  // r13: the boot screen (index.html) hands over: clear as soon as this draws, its faint lockup gone once the mark is inked
  if (T > 0.02) window.lsk_bootGo?.();
  if (T > 1.3) window.lsk_bootDone?.();
  // the page clock live too (Sam, Nov 24: a guide line sometimes showed alone, or the loader not at all): TL ran ahead
  // by the boot time, so a slow load started the drawing half done, or after it had already finished
  const e = render(T, T);
  el.loader.style.visibility = T > GONE ? 'hidden' : 'visible';
  el.loader.style.opacity = KEY === 'scan' ? 1 : KEY === 'guides' ? (1 - ss(2.66, 3.08, T)).toFixed(3) : (1 - ss(0.15, 1, e)).toFixed(3);
}

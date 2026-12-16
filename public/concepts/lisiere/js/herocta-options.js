// The hero's primary action, three new ones behind ?hc= (Sam, 2 Dec: "In the navigation we have the Voir les disponibilités. Maybe
// on the hero section, we can replace the Voir les disponibilités with something else. Maybe you can suggest something."). The header
// keeps Voir les disponibilités (the compass). The hero's ink block, its red corner square and its hover stay; the label, where it
// goes and a small motion of its own change. Build with us stays as it is in all three.
//   ?hc=walk   Walk-through: "Visiter la 50". A plan of the 50 in a cell of the block, a red route drawing
//              through it from the porch to the bedroom. Lands at the start of the walk-through (#inside, through the
//              page's own landing in main.js).
//   ?hc=site   Site pin: "Trouver votre site". A small map of the four sites, a red pin dropping on one after another, the
//              site's name beside it. Lands on that site's film in Stays (the journey's own markers, #st-at-0 to 3).
//   ?hc=built  Time-lapse: "La voir se construire". A play mark, and the story's five beats as a rail under the words that
//              fills like a timer. The click plays the 3D story under the hero (sheet, fold, projection, material, the
//              three cabins) at an even pace and stops on its end card. Any wheel, touch or key hands the scroll back.
// &hcdemo=1 hovers the hero's primary on a clock (3 to 6 s after the page is ready) and clicks it at 6.6 s, so a
// recording shows the hover and where it leads. It works without ?hc= too, for the Now clip.
// Without ?hc= or &hcdemo= this file is not loaded at all (the hook in js/btn-options.js reads the URL first).
// Reduced motion: the route drawn, the pin still on Grands Pins, the rail full, and the story jumps to its end card.
const QS = new URLSearchParams('');
// Sam's pick (picks15, Dec 3): Walk-through is the default, ?hc=now for the old Voir les disponibilités, ?hc=site|built for the other two
export const KEY = QS.get('hc') === 'now' ? null : ['walk', 'site', 'built'].includes(QS.get('hc')) ? QS.get('hc') : 'walk';
const DEMO = QS.has('hcdemo');
const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const io = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const held = (b) => b.classList.contains('is-hover') || b.matches(':hover, :focus-visible');
// the hero is gone once the story is under way: nothing to draw then
const away = () => scrollY > innerHeight * 1.2;
const whenReady = (f) => { const w = () => (window.lsk_ready ? f() : setTimeout(w, 60)); w(); };

export function mount(b) {
  b = b || document.querySelector('#hero .btns .btn');
  if (!b) return;
  if ((KEY || DEMO) && !document.querySelector('link[href="css/herocta-options.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/herocta-options.css'; document.head.append(l); }
  if (KEY) {
    document.body.classList.add('hc', `hc-${KEY}`);
    b.classList.add('hc-btn');
    ({ walk, site, built })[KEY](b);
  }
  if (DEMO) demo(b);
}

// a recording can't hover or click: from the moment the page is ready, hover 3 to 6 s, press, click at 6.6 s
function demo(b) {
  let t0 = 0, clicked = false;
  const tick = () => {
    if (!t0) { if (window.lsk_ready) t0 = performance.now(); requestAnimationFrame(tick); return; }
    const u = (performance.now() - t0) / 1000;
    b.classList.toggle('is-hover', u > 3 && u < 6);
    b.classList.toggle('is-press', u > 6.45 && u < 6.62);
    if (u >= 6.6 && !clicked) { clicked = true; b.click(); }
    if (u < 7) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---- 01 Walk-through: a route drawn through the plan of the 50 ---------------------------------------------------- */
// The plan at 2.9 px a metre from the 50's own (js/sections.js PLANS.m1): the bedroom on the left, the core (boot room
// and wet room) in the middle, the living room behind the glazed gable on the right, the porch deck outside it.
const PLAN = `<svg viewBox="0 0 40 22" aria-hidden="true">
  <path class="hc-dk" d="M33.5 5.2H38.6V17.8H33.5"/>
  <path class="hc-w" d="M33.5 9.7V3.5H2.5V19.5H33.5V13.3"/>
  <path class="hc-p" d="M11.5 6.9V19.5M16.5 3.5V6.3M16.5 8.9V19.5M11.5 11.2H16.5M26.5 19.5V16.4"/>
  <path class="hc-r" pathLength="1" d="M38.4 11.5H25.6C21.8 11.5 20.6 7.6 17.6 7.6H14.6C12.9 7.6 12.7 5.2 11 5.2C8.4 5.2 6.6 7.9 6.6 11.8"/>
  <circle class="hc-dot" r="1.5" cx="38.4" cy="11.5"/>
</svg>`;
function walk(b) {
  b.setAttribute('href', '#inside');
  b.innerHTML = `<span class="bl">Visiter la 50</span><span class="hc-cell hc-plan" aria-hidden="true">${PLAN}</span>`;
  const r = b.querySelector('.hc-r'), dot = b.querySelector('.hc-dot'), L = r.getTotalLength();
  const put = (p, ro, dO) => {
    r.style.strokeDashoffset = (1 - p).toFixed(4); r.style.opacity = ro.toFixed(3);
    const q = r.getPointAtLength(p * L); dot.setAttribute('cx', q.x.toFixed(2)); dot.setAttribute('cy', q.y.toFixed(2)); dot.style.opacity = dO.toFixed(3);
  };
  if (RM) { put(1, 1, 1); return; }
  // one walk every 6.6 s: the route draws from the porch to the bed, holds, fades, and the dot waits on the porch steps
  const CYC = 6.6, D0 = 0.3, D1 = 2.7, H1 = 4.9, F1 = 5.5;
  let t = 0, p = 0, was = false, prev = performance.now();
  const step = (now) => {
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
    requestAnimationFrame(step);
    if (away()) return;
    const h = held(b);
    if (h) { p += (1 - p) * (1 - Math.exp(-dt * 6)); put(p, 1, 1); was = true; return; }
    if (was) { was = false; t = D1 + 0.2; }   // let go: hold the route a moment, then the loop goes on
    t = (t + dt) % CYC;
    p = t < D1 ? io((t - D0) / (D1 - D0)) : t < F1 ? 1 : 0;
    const ro = t < H1 ? 1 : 1 - clamp((t - H1) / (F1 - H1));    // the route and its dot fade together
    put(p, ro, t < F1 ? ro : clamp((t - 5.9) / 0.5));           // then the dot comes back on the porch steps
  };
  requestAnimationFrame(step);
}

/* ---- 02 Site pin: a pin dropping on the four sites, the click lands on the one it is on ----------------------------- */
// where they sit on the Stays map (js/stays-options.js SITES), squeezed into the cell
const SITES = [['Grands Pins', [38, 62]], ['Eau Dormante', [57, 40]], ['Haut Mélèze', [24, 22]], ['Vent Salé', [80, 26]]];
const PIN = 'M0 0C-.9-2.3-3.1-3.5-3.1-5.9A3.1 3.1 0 1 1 3.1-5.9C3.1-3.5.9-2.3 0 0Z';
function site(b) {
  const xy = SITES.map(([, [x, y]]) => [4 + x / 100 * 28, 8 + y / 100 * 16]);
  // the journey's markers exist only in the default Stays layout; otherwise the section itself
  const to = (i) => (document.getElementById(`st-at-${i}`) ? `#st-at-${i}` : '#stays');
  b.innerHTML = `<span class="bl">Trouver votre site</span><span class="hc-cell hc-map" aria-hidden="true"><svg viewBox="0 0 36 24">
      ${xy.map(([x, y]) => `<circle class="hc-st" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.3"/>`).join('')}
      <circle class="hc-ring" r="1" cx="0" cy="0"/>
      <g class="hc-pin"><path d="${PIN}"/><circle class="hc-hole" cx="0" cy="-5.9" r="1.15"/></g>
    </svg><span class="hc-nm">${SITES.map(([n]) => `<b>${n}</b>`).join('')}</span></span>`;
  const pin = b.querySelector('.hc-pin'), ring = b.querySelector('.hc-ring'), names = [...b.querySelectorAll('.hc-nm b')], st = [...b.querySelectorAll('.hc-st')];
  let i = 0;
  const show = (k) => {
    names.forEach((n, j) => { const was = n.classList.contains('on'); n.classList.toggle('on', j === k); n.classList.toggle('out', j !== k && was); });
    st.forEach((s, j) => s.classList.toggle('on', j === k));
    b.setAttribute('href', to(k)); b.setAttribute('aria-label', `Trouver votre site, à commencer par ${SITES[k][0]}`);
  };
  const at = (dy, sx, sy, o) => { const [x, y] = xy[i]; pin.setAttribute('transform', `translate(${x.toFixed(2)} ${(y + dy).toFixed(2)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`); pin.style.opacity = o.toFixed(3); };
  let rt = 9;   // the ring's age in seconds
  const ringAt = () => { const [x, y] = xy[i]; ring.setAttribute('cx', x.toFixed(2)); ring.setAttribute('cy', y.toFixed(2)); rt = 0; };
  show(0); at(0, 1, 1, 1);
  if (RM) return;
  // every 2.6 s: the pin falls onto the next site (0.55 s, a little bounce, the ring at the impact), rests, lifts off
  const P = 2.6, DROP = 0.55, LIFT = 0.22, IMP = 0.6;
  let t = DROP, was = false, hop = 9, prev = 0;
  whenReady(() => {
    t = 0; i = 0; show(0); prev = performance.now();
    const step = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      requestAnimationFrame(step);
      if (away()) return;
      const h = held(b);
      if (h && !was && t >= DROP) hop = 0;                              // pointed at while resting: one small hop
      if (!h && was && t > DROP) t = DROP;                              // let go: a full rest before it moves on
      was = h;
      const tPrev = t;
      t += dt;
      if (h && t > P - LIFT - 0.01) t = P - LIFT - 0.01;                // held: it stays where it is
      if (t >= P) { t -= P; i = (i + 1) % SITES.length; show(i); }
      let dy = 0, sx = 1, sy = 1, o = 1;
      if (t < DROP) {
        const u = t / DROP;
        dy = u < IMP ? -7 * (1 - (u / IMP) ** 2) : -1.3 * Math.sin(Math.PI * (u - IMP) / (1 - IMP));
        o = clamp(u / 0.25);
        const s = Math.max(0, 1 - Math.abs(u - 0.63) / 0.09); sy = 1 - 0.2 * s; sx = 1 + 0.14 * s;
        if (tPrev / DROP < IMP && u >= IMP) ringAt();
      } else if (t > P - LIFT) { const u = (t - (P - LIFT)) / LIFT; dy = -5 * u * u; o = 1 - u; }
      if (hop < 0.45) { hop += dt; dy += -3 * Math.sin(Math.PI * clamp(hop / 0.45)); if (hop >= 0.3 && hop - dt < 0.3) ringAt(); }
      at(dy, sx, sy, o);
      rt += dt; const k = clamp(rt / 0.75);
      ring.setAttribute('r', (1 + 4.2 * (1 - (1 - k) ** 2)).toFixed(2)); ring.style.opacity = (0.9 * (1 - k)).toFixed(3);
    };
    requestAnimationFrame(step);
  });
}

/* ---- 03 Time-lapse: a play mark, a five-beat rail that fills like a timer, the click plays the story ----------------- */
function built(b) {
  b.setAttribute('href', '#about');   // without the script: the page under the story
  b.innerHTML = `<span class="hc-play" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 1.4 10.4 6 2.6 10.6Z"/></svg></span><span class="bl">La voir se construire</span><span class="hc-rail" aria-hidden="true">${'<i></i>'.repeat(5)}</span>`;
  b.setAttribute('aria-label', 'La voir se construire : l’histoire d’une cabane, du plan au feu de bois');
  const seg = [...b.querySelectorAll('.hc-rail i')], rail = b.querySelector('.hc-rail');
  const put = (ks, o) => { seg.forEach((s, j) => s.style.setProperty('--k', ks[j].toFixed(3))); rail.style.setProperty('--o', o.toFixed(3)); };
  b.addEventListener('click', (e) => {
    if (document.body.classList.contains('locked')) return;   // before the opening is done, the page's own link takes it
    e.preventDefault(); e.stopPropagation(); play();
  });
  if (RM) { put([1, 1, 1, 1, 1], 1); return; }
  // one run every 6 s: the five beats fill one after another, hold, fade
  const CYC = 6, F = 3.6, HO = 4.8, FO = 5.4;
  let t = 0, ks = [0, 0, 0, 0, 0], was = false, prev = performance.now();
  const step = (now) => {
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
    requestAnimationFrame(step);
    if (away()) return;
    const h = held(b);
    if (h) { ks = ks.map((k, j) => k + (1 - k) * (1 - Math.exp(-dt * (11 - j * 1.6)))); put(ks, 1); was = true; return; }   // pointed at: the rest of the run, quickly, left to right
    if (was) { was = false; t = F; }
    t = (t + dt) % CYC;
    ks = seg.map((_, j) => (t < FO ? io((t - 0.2 - j * 0.66) / 0.6) : 0));
    put(ks, t < HO ? 1 : t < FO ? 1 - (t - HO) / (FO - HO) : 0);
  };
  requestAnimationFrame(step);
}
// the story is 0 to 1 of the page's scroll (main.js sOfY): its end, s = 1, is the end card, where #scroll's height less
// a screen has been scrolled. An even glide there, a little slower than a brisk scroll, then the visitor has it again.
let gliding = null;
function play() {
  const story = document.getElementById('scroll'); if (!story) return;
  const end = Math.max(0, story.offsetHeight - innerHeight), y0 = scrollY;
  if (end - y0 < 4) return;
  if (RM) { scrollTo(0, end); return; }
  const dur = clamp(1.6 + (end - y0) / 1000, 2.2, 9) * 1000, t0 = performance.now();
  const stop = () => { gliding = null; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((k) => removeEventListener(k, stop, true)); };
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((k) => addEventListener(k, stop, { capture: true, passive: true }));
  const me = {}; gliding = me;
  const f = (now) => {
    if (gliding !== me) return;
    const u = clamp((now - t0) / dur), e = 0.5 - 0.5 * Math.cos(Math.PI * u);   // in and out like a dolly, even in the middle
    scrollTo(0, Math.round(y0 + (end - y0) * e));
    if (u < 1) requestAnimationFrame(f); else stop();
  };
  requestAnimationFrame(f);
}

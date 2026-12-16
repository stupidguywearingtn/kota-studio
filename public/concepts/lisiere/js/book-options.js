// The header's Voir les disponibilités, its own button (Sam, 2 Dec: "for the main button in the navigation, let's have a different
// and unique one for that button only, provide 3 options, make it animated also"). Only the header button changes: the
// hero's and the page's other Book buttons keep the ink block. Without ?book= nothing loads.
//   ?book=flap    Split flap: the price cell is a little departure board. Every few seconds it flips, letter by letter,
//                 through the next free night at each site (TLM 06 DEC, STW 08 DEC...) and back to the price.
//   ?book=plot    Plotter: an outlined button, drawn by a red drafting pen that runs round its frame and rests in the
//                 corner, with crop marks at the corners. On hover the pen hatches it full of red.
//   ?book=tag     Key tag: a leather key fob with a brass ring, hanging from the header. It sways on its ring when the
//                 page scrolls and settles; on hover it lifts level and the ring catches the light.
// &bookdemo=1 hovers it on a clock (6 to 8.5 s after the page is ready, again at 15 to 17), so a recording shows the
// hover. It works without ?book= too, for the Now clip.
// Reduced motion: every option holds still in its resting state.
const QS = new URLSearchParams('');
// Round two (picks13: none of those three, "make three new ones"):
//   ?book=dusk     Golden hour: the button is a strip of sky over a spruce line. The sun goes down behind the trees, the
//                  sky turns to dusk and night with a few stars, a cabin window lights, then the evening starts again.
//                  On hover the window lights at once.
//   ?book=compass  Compass: a small compass in the button. Its needle settles on north the way a real one does, swings
//                  when the page scrolls, and on hover swings round to point into the button.
//   ?book=ticker   Ticker: the label runs slowly through the four sites and the price, between red squares, like a line
//                  of type on a departures screen. On hover it stops and Voir les disponibilités sets in the middle.
// Sam's pick, picks14 (2 Dec): Compass is the header's Voir les disponibilités. ?book=now for the ink block it had, the other five
// stay behind ?book= to compare.
export const KEY = QS.get('book') === 'now' ? null : ['flap', 'plot', 'tag', 'dusk', 'compass', 'ticker'].includes(QS.get('book')) ? QS.get('book') : 'compass';
const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mount() {
  const cta = document.querySelector('.top .cta'); if (!cta) return;
  if (QS.has('bookdemo')) demoHover(cta);   // also without ?book=, so the Now clip hovers on the same beats
  if (!KEY) return;
    document.body.classList.add('bk', `bk-${KEY}`);
  cta.setAttribute('aria-label', 'Voir les disponibilités');
  if (KEY === 'flap') flap(cta);
  if (KEY === 'plot') plot(cta);
  if (KEY === 'tag') tag(cta);
  if (KEY === 'dusk') dusk(cta);
  if (KEY === 'compass') compass(cta);
  if (KEY === 'ticker') ticker(cta);
}
// a recording can't hover: from the moment the page is ready, hover 6 to 8.5 s and again 15 to 17 s
function demoHover(cta) {
  let t0 = 0;
  const tick = () => {
    if (!t0) { if (window.lsk_ready) t0 = performance.now(); requestAnimationFrame(tick); return; }
    const u = (performance.now() - t0) / 1000; cta.classList.toggle('is-hover', (u > 6 && u < 8.5) || (u > 15 && u < 17)); if (u < 25) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---- 01 Split flap -------------------------------------------------------------------------------------------- */
// The next free night at each site, counted from today, shown as a board shows a flight: a site code and a date.
const SITES = [['TLM', 4], ['STW', 6], ['HLC', 11], ['SLW', 13]];   // Grands Pins, Eau Dormante, Haut Mélèze, Vent Salé
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const W = 10, GLYPHS = 'ABCDEFGHIJKLMNOPRSTUVWXY0123456789$';
function flap(cta) {
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${String(d.getDate()).padStart(2, '0')} ${MON[d.getMonth()]}`; };
  const words = ['TARIFS', ...SITES.map(([s, n]) => `${s} ${day(n)}`)];
  cta.innerHTML = `<span class="bl">Voir les disponibilités</span><span class="pc bk-board" aria-hidden="true">${'<i class="bk-c"><b> </b></i>'.repeat(W)}</span>`;
  const cells = [...cta.querySelectorAll('.bk-c b')];
  const put = (text, animate) => {
    const t = text.padEnd(W, ' ').slice(0, W);
    cells.forEach((b, i) => {
      const to = t[i];
      if (!animate || RM) { b.textContent = to; return; }
      if (b.textContent === to) return;
      // a few flaps through other letters, then the right one, each flap a quick fold about the cell's middle
      const steps = 2 + ((i * 7 + to.charCodeAt(0)) % 3);
      for (let k = 0; k <= steps; k++) setTimeout(() => {
        b.textContent = k === steps ? to : GLYPHS[(i * 13 + k * 7 + to.charCodeAt(0)) % GLYPHS.length];
        b.animate([{ transform: 'scaleY(.12)', filter: 'brightness(.6)' }, { transform: 'scaleY(1)', filter: 'none' }], { duration: 70, easing: 'ease-out' });
      }, i * 38 + k * 72);
    });
  };
  put(words[0], false);
  let n = 0, held = false;
  cta.addEventListener('pointerenter', () => { held = true; n = 0; put(words[0], true); });
  cta.addEventListener('pointerleave', () => { held = false; });
  if (RM) return;
  setInterval(() => { if (held || cta.classList.contains('is-hover') || document.hidden) return; n = (n + 1) % words.length; put(words[n], true); }, 3400);
}

/* ---- 02 Plotter ----------------------------------------------------------------------------------------------- */
function plot(cta) {
  cta.innerHTML = `<span class="bl">Voir les disponibilités</span><span class="pc">sur demande</span>
    <svg class="bk-pl" aria-hidden="true" preserveAspectRatio="none"><rect class="bk-fr" pathLength="1"/><rect class="bk-pen" pathLength="1"/></svg>
    <svg class="bk-hatch" aria-hidden="true"><defs><pattern id="bk-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="2.2" height="6" fill="currentColor"/></pattern></defs><rect width="100%" height="100%" fill="url(#bk-h)"/></svg>
    <i class="bk-cm a"></i><i class="bk-cm b"></i><i class="bk-cm c"></i><i class="bk-cm d"></i>`;
  // the frame is drawn in the button's own pixels, so the pen's corners land on the button's corners at any width
  const svg = cta.querySelector('.bk-pl');
  const fit = () => { const r = cta.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`); svg.querySelectorAll('rect').forEach((e) => { e.setAttribute('x', .5); e.setAttribute('y', .5); e.setAttribute('width', r.width - 1); e.setAttribute('height', r.height - 1); }); };
  fit(); addEventListener('resize', fit); document.fonts && document.fonts.ready.then(fit);
}

/* ---- 03 Key tag ----------------------------------------------------------------------------------------------- */
function tag(cta) {
  cta.innerHTML = `<i class="bk-ring" aria-hidden="true"></i><span class="bk-fob"><i class="bk-hole" aria-hidden="true"></i><span class="bl">Voir les disponibilités</span><span class="pc"><small>No</small> 50 <em>sur demande</em></span></span>`;
  const fob = cta.querySelector('.bk-fob');
  if (RM) return;
  // a pendulum on the ring: scroll speed kicks it, it rings down over a few seconds; hover holds it level
  let a = 0, v = 0, last = scrollY, lastT = performance.now(), hover = false;   // a: degrees, v: degrees a second
  addEventListener('scroll', () => { const t = performance.now(), dy = scrollY - last, dt = Math.max(16, t - lastT); last = scrollY; lastT = t; v += Math.max(-1.6, Math.min(1.6, dy / dt)) * 22; }, { passive: true });
  cta.addEventListener('pointerenter', () => { hover = true; });
  cta.addEventListener('pointerleave', () => { hover = false; v += 20; });
  cta.addEventListener('pointerdown', () => { v -= 40; });
  let prev = performance.now();
  const step = (t) => {
    const dt = Math.min(.05, (t - prev) / 1000); prev = t;
    const held = hover || cta.classList.contains('is-hover');
    const idle = Math.sin(t / 1900) * .9 + Math.sin(t / 830 + 1) * .25;   // a breath of air, never quite still
    v += (-60 * (a - (held ? 0 : idle)) - (held ? 14 : 2.4) * v) * dt; a += v * dt;   // a spring on the ring, about a second a swing
    a = Math.max(-14, Math.min(14, a));
    fob.style.transform = `rotate(${a.toFixed(2)}deg)`;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}


/* ---- round two: 04 Golden hour ------------------------------------------------------------------------------- */
function dusk(cta) {
  // a spruce line along the bottom, drawn once in the button's own units (200 x 40, stretched to its size), low enough
  // that the tips stay under the label
  let tips = 'M0 40 L0 33';
  for (let x = 0, i = 0; x <= 200; i++) { const w = 6 + ((i * 37) % 8), h = 4 + ((i * 53) % 7); tips += ` L${(x + w / 2).toFixed(1)} ${(33 - h).toFixed(1)} L${(x + w).toFixed(1)} ${(33 - h * .25).toFixed(1)}`; x += w; }
  tips += ' L200 40 Z';
  const stars = [[22, 8], [61, 5], [97, 11], [132, 6], [171, 9], [188, 4]].map(([x, y], i) => `<circle class="bk-st" cx="${x}" cy="${y}" r=".7" style="animation-delay:${(-i * .37).toFixed(2)}s"/>`).join('');
  cta.innerHTML = `<span class="bk-sky" aria-hidden="true"><svg viewBox="0 0 200 40" preserveAspectRatio="none">${stars}<circle class="bk-sun" cx="121" cy="13" r="4"/><path class="bk-trees" d="${tips}"/><path class="bk-cab" d="M171 40 V31 L176 27 L181 31 V40 Z"/><rect class="bk-win" x="174.6" y="33" width="2.8" height="2.8"/></svg></span><span class="bl">Voir les disponibilités</span>`;
}

/* ---- round two: 05 Compass ----------------------------------------------------------------------------------- */
function compass(cta) {
  // picks14 (Sam: "a little bit more depth to it"): a brass medallion set into the button's edge, a recessed card with
  // fine ticks, the needle casting its shadow on the card, a glass dome over it, and the plate tilting to the pointer
  const ticks = Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, r0 = i % 6 ? 8.6 : 7.4; return `M${(Math.sin(a) * r0).toFixed(2)} ${(-Math.cos(a) * r0).toFixed(2)}L${(Math.sin(a) * 9.6).toFixed(2)} ${(-Math.cos(a) * 9.6).toFixed(2)}`; }).join('');
  cta.innerHTML = `<span class="bk-cp" aria-hidden="true"><svg viewBox="-12 -12 24 24"><defs><radialGradient id="bk-card" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#2c2925"/><stop offset="1" stop-color="#0d0c0b"/></radialGradient></defs>
    <circle class="bk-cd" r="10.2" fill="url(#bk-card)"/><path class="bk-tk" d="${ticks}"/><text class="bk-nn" y="-4.2" text-anchor="middle">N</text>
    <g class="bk-nd"><path class="bk-n" d="M0 -8.4 L1.9 0 H-1.9Z"/><path class="bk-s" d="M0 8.4 L1.9 0 H-1.9Z"/></g><circle class="bk-pv" r="1.15"/>
    <path class="bk-gl" d="M-7.6 -4.2 A8.8 8.8 0 0 1 4.4 -7.7 A10 10 0 0 0 -7.6 -4.2Z"/></svg></span><span class="bl">Voir les disponibilités</span>`;
  const nd = cta.querySelector('.bk-nd');
  // the plate leans toward the pointer a few degrees, so the medallion and the label sit at different depths
  if (!RM) {
    cta.addEventListener('pointermove', (e) => { const r = cta.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; cta.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`); cta.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`); });
    cta.addEventListener('pointerleave', () => { cta.style.setProperty('--rx', '0deg'); cta.style.setProperty('--ry', '0deg'); });
  }
  if (RM) return;
  // a damped needle: it starts off north and settles in a few swings, as a real compass does when you pick it up
  let a = 140, v = 0, last = scrollY, lastT = performance.now(), hover = false, prev = performance.now();
  addEventListener('scroll', () => { const t = performance.now(), dy = scrollY - last, dt = Math.max(16, t - lastT); last = scrollY; lastT = t; v += Math.max(-1.6, Math.min(1.6, dy / dt)) * 70; }, { passive: true });
  cta.addEventListener('pointerenter', () => { hover = true; });
  cta.addEventListener('pointerleave', () => { hover = false; });
  const step = (t) => {
    const dt = Math.min(.05, (t - prev) / 1000); prev = t;
    const held = hover || cta.classList.contains('is-hover');
    const wander = Math.sin(t / 2300) * 3 + Math.sin(t / 970 + 2) * 1.2;   // a needle is never quite still
    const target = held ? 90 : wander;                                     // on hover it points into the button: this way
    v += (-34 * (a - target) - 3.1 * v) * dt; a += v * dt;
    nd.setAttribute('transform', `rotate(${a.toFixed(2)})`);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---- round two: 06 Ticker ------------------------------------------------------------------------------------ */
function ticker(cta) {
  const run = ['Voir les disponibilités', 'Sur demande', 'Grands Pins', 'Eau Dormante', 'Haut Mélèze', 'Vent Salé'].map((w) => `<span>${w}</span><i class="bk-sq"></i>`).join('');
  cta.innerHTML = `<span class="bk-tw" aria-hidden="true"><span class="bk-trk">${run}${run}</span></span><span class="bl bk-still">Voir les disponibilités</span>`;
}

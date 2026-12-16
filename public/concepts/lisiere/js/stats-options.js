// The four numbers in About, three ways, behind ?stats= (Sam, Nov 29: "This section is nice. I love the video, but the
// numbers, they have nice animation, but it feels a little bit empty. I like to scan, to know exactly what's happening.
// Right now I read 'okay, four sites, 38 cabins built', but it should be more obvious at first sight. Give me three
// options that fix that. Maybe have some kind of visual next to the number, and with text combined, so it feels more
// obvious."). Without the switch this file does nothing and the block is exactly as before.
//   ?stats=count   Count them: each number reads together with its label, and under them a small diagram counts the
//                  unit: the four sites as stops on the road from the city at their real driving times, the 38 cabins
//                  as 38 gables grouped by site (12, 10, 8 and 8), the nights as 112 dots of a hundred nights each, the
//                  weeks as ten blocks under a dimension line
//   ?stats=line    Read as a line: the four facts as four lines of a list, the number and its words set as one phrase
//                  ("38 cabins built"), a concrete second line under each, and a small drawn mark beside it (the four
//                  sites on one section through the land, the three cabins in elevation, the moon's path over a lit
//                  cabin, the ten weeks on a dimension line)
//   ?stats=sheet   Drawing sheet: each fact is a detail from a set of drawings. A framed drawing (the site plan with
//                  the four sites, every cabin built in one row in perspective, a section through the bedroom at
//                  night, the build schedule), and under it the number and label as the drawing's title, its detail
//                  number in a circle and a note under a double rule
// The drawings come from the page's own facts (the stays: 12 + 10 + 8 + 8 cabins and the drive from the city, the
// build's six phases as sections.js schedules them), because the line icons of ?ledger=marks read as a stock stats block.
// Timing: on a desktop the four start when the section locks in, on a phone (no pin) each one once any of it is on
// screen (r16), always a short stagger after the one before. The number counts and its drawing counts with it, on the page
// clock: __frame's T in ?shoot, the frame's own timestamp live, always after the page's own frame, so stills and live
// recordings agree. about-options.js still writes its count in every frame, this file writes after it and has the
// last word. Transforms, opacity and SVG stroke only. Reduced motion: the final state.
const QS = new URLSearchParams('');
let refit = null;   // measures the numbers' final widths again (after the stylesheet or the font arrives)
// Sam's pick (review round fourteen, picks9, Nov 30): Read as a line is the default. ?stats=now for the numbers as they were,
// ?stats=count and ?stats=sheet keep the other two
export const KEY = null;   // Kota : chiffres retirés (concept, aucune statistique réelle)
const SHOOT = QS.has('shoot');
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3);
const inv3 = (y) => 1 - Math.cbrt(1 - clamp(y));         // the t at which out3 reaches y
const f3 = (v) => v.toFixed(3);
const DUR = 1.8;      // the count, seconds
const STAG = 0.16;    // from one cell's start to the next
const POP = 0.34;     // one counted mark coming in
const cAt = (n, k) => DUR * inv3((k - 0.5) / n);        // when the number on screen reaches k

// ---- a small SVG writer ----------------------------------------------------------------------------------------------
// An animated element carries data-an="kind a u": what it does, when it starts (seconds after its cell starts, or cK:
// the moment the number reaches K) and for how long. Kinds: dr (the stroke draws), pop (fades and grows in), drop
// (fades in from just above), gx (grows from the left), fade (text: fades and rises), and three that follow the count
// itself: bar (a schedule bar fills as the week passes it), cur (moves across with the count), arc (rides an arc).
const tag = (name, at, an) => `<${name}${Object.entries(at).map(([k, v]) => ` ${k}="${v}"`).join('')}${an ? ` data-an="${an.join(' ')}"` : ''}${an && an[0] === 'dr' ? ' pathLength="1"' : ''}/>`;
const path = (d, c, an) => tag('path', { d, class: c }, an);
const dot = (cx, cy, r, c, an) => tag('circle', { cx, cy, r, class: c }, an);
const box = (x, y, width, height, c, an) => tag('rect', { x, y, width, height, class: c }, an);
const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;     // a circle that can draw itself
const gable = (x, y, w, h, e) => `M${x} ${y + h}V${y + e}L${x + w / 2} ${y}L${x + w} ${y + e}V${y + h}`;
const svg = (w, h, body) => `<svg class="nm-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${body}</svg>`;
const g = (an, body) => `<g data-an="${an.join(' ')}">${body}</g>`;
const r1 = (v) => Math.round(v * 10) / 10;

// the four sites (index.html, Stays): drive from the city in hours, and how many cabins each has
const SITES = [{ h: 2 + 10 / 60, n: 12 }, { h: 2 + 40 / 60, n: 10 }, { h: 3.5, n: 8 }, { h: 4, n: 8 }];

// ---- 1. Count them ---------------------------------------------------------------------------------------------------
function countFigs() {
  // the road from the city (the square), a tick an hour, the four sites at their driving times
  const X = (h) => 6 + h * 56;
  let s0 = path('M6 24H236', 's-f') + path('M6 24H236', 's-i dr', ['dr', 0, 0.9])
    + path(`M${X(1)} 24v5M${X(2)} 24v5M${X(3)} 24v5`, 's-i', ['pop', 0.2, 0.4]) + box(2.5, 20.5, 7, 7, 'f-i', ['pop', 0, 0.3]);
  SITES.forEach((s, k) => { const x = r1(X(s.h)); s0 += dot(x, 24, 4.6, 's-f') + g(['pop', `c${k + 1}`, POP], dot(x, 24, 4.6, 's-r f-p') + dot(x, 24, 1.5, 'f-r')); });
  // 38 gables, site by site: 12, 10, 8 and 8, each group on its own red ground line
  let s1 = '', k = 0;
  SITES.forEach((s, gi) => {
    const x0 = 4 + gi * 61;
    s1 += path(`M${x0 - 3} 41.5H${x0 + 48}`, 's-r dr', ['dr', `c${k + 1}`, 0.5]);
    for (let j = 0; j < s.n; j++, k++) { const x = x0 + (j % 4) * 12, y = 30 - Math.floor(j / 4) * 12.5, d = gable(x, y, 9, 10, 4.2); s1 += path(d, 's-f') + path(d, 's-i', ['drop', `c${k + 1}`, POP]); }
  });
  // 112 dots, a hundred nights each, filling column by column, the last one red
  let s2 = '';
  for (let c = 0; c < 28; c++) for (let r = 0; r < 4; r++) {
    const x = r1(4.3 + c * 8.57), y = 8 + r * 9, i = c * 4 + r;
    s2 += dot(x, y, 1.5, 'f-f') + dot(x, y, 1.9, i === 111 ? 'f-r' : 'f-i', ['pop', `c${(i + 1) * 100}`, POP]);
  }
  // ten weeks: a dimension line over ten blocks that fill red as the weeks count
  let s3 = path('M3 2V30M237 2V30', 's-f') + path('M3 7H237', 's-i dr', ['dr', 0, 0.8]) + path('M0 10L6 4M234 10L240 4', 's-i', ['pop', 0.3, 0.3]);
  for (let w = 0; w < 10; w++) { const x = r1(5 + w * 23.2); s3 += box(x, 16, 20.4, 11, 's-f') + box(x, 16, 20.4, 11, 'f-r', ['gx', `c${w + 1}`, 0.3]); }
  return [s0, s1, s2, s3].map((b) => svg(240, 44, b));
}

// ---- 2. Read as a line -----------------------------------------------------------------------------------------------
function lineMarks() {
  // one section through the land: pines, the lake, the ridge, the coast, a red dot on each site
  const land = 'M1 26C5 25.5 8 24 12 24.2S18 25.5 21 27.5L23.5 30.5Q25 32.5 28 32.5H34Q37 32.5 38.5 30.5L41 27C44 21 46 12 48.5 9C51 12 53 18 54.5 22.5L57 26L59 31.5H63';
  let m0 = path(land, 's-i dr', ['dr', 0, 0.9]) + path('M3.5 25.4L6 16.5L8.5 25.4M9.5 24.4L12 14.5L14.5 24.4M15 24.6L17 18L19 24.6', 's-i th dr', ['dr', 0.2, 0.6])
    + path('M24.5 30.5H37.5M60 34.5H63', 's-f');
  [[20.5, 27], [31, 30.5], [48.5, 9], [56, 24.6]].forEach(([x, y], k) => { m0 += dot(x, y, 2.1, 'f-r s-p', ['pop', `c${k + 1}`, POP]); });
  // the three cabins in elevation, one scale: the A-frame 30, the 50, the long 80, on a red ground line
  const m1 = path('M1 34.5H63', 's-r dr', ['dr', 0, 0.8]) + path('M3 34L10 17L17 34', 's-i dr', ['dr', 'c1', 0.55])
    + path('M21 34V25L30 16.5L39 25V34', 's-i dr', ['dr', 'c13', 0.55]) + path('M43 34V27L52.5 20.5L62 27V34', 's-i dr', ['dr', 'c26', 0.55]);
  // a night: the moon rides its arc over a cabin with a lit window
  const m2 = path('M2 34H62', 's-i dr', ['dr', 0, 0.7]) + path('M6 34A26 26 0 0 1 58 34', 's-f dr', ['dr', 0.1, 1.1]) + path('M24 34V27.5L31 21L38 27.5V34', 's-i dr', ['dr', 0.15, 0.6])
    + box(29.5, 28.5, 3, 3.2, 'f-r', ['pop', 0.6, 0.4]) + dot(0, 0, 2.3, 'f-r', ['arc', 32, 34, 26, 3.1416, 0.9]);
  // ten weeks on a dimension line
  let m3 = path('M3 8V31M61 8V31', 's-f') + path('M3 12H61', 's-i dr', ['dr', 0, 0.7]) + path('M1 14.5L5 9.5M59 14.5L63 9.5', 's-i', ['pop', 0.25, 0.3]);
  for (let w = 0; w < 10; w++) { const x = r1(4 + w * 5.7); m3 += box(x, 19, 4.5, 10, 's-f') + box(x, 19, 4.5, 10, 'f-r', ['gx', `c${w + 1}`, 0.3]); }
  return [m0, m1, m2, m3].map((b) => svg(64, 40, b));
}

// ---- 3. Drawing sheet ------------------------------------------------------------------------------------------------
function sheetFigs() {
  // site plan: pines as plan circles, the lake, the ridge's contours, the coast and the sea, north, the four sites
  const trees = [[20, 18, 4], [31, 13, 4.5], [43, 18, 4], [25, 27, 4.5], [37, 29, 4], [50, 25, 4], [17, 37, 3.6], [30, 39, 4], [44, 38, 4], [56, 34, 3.2]];
  let hatch = ''; for (let y = 4; y < 70; y += 8) hatch += `M212 ${y + 5}l9 -5`;
  let s0 = path(trees.map(([x, y, r]) => ring(x, y, r)).join(''), 's-i th dr', ['dr', 0, 0.9])
    + path('M70 48C70 41 84 38 96 39.5C109 41 116 45.5 112.5 50.5C109 55.5 93 57 83 55.5C75 54 70 52 70 48Z', 's-i dr', ['dr', 0.1, 0.8]) + path('M80 46.5h15M87 51h12', 's-f')
    + path('M118 25C120 13 140 6 158 10C172 13 176 23 166 30C154 36 128 35 118 25ZM128 24C130 16.5 142 12.5 154 15C163 17 164 24 157 27C148 31 133 30 128 24ZM139 22.5C141 18.5 148 17.5 152 19C156 20.5 155 24 150 24.8C145 25.6 140 25 139 22.5Z', 's-i th dr', ['dr', 0.2, 0.9])
    + path('M198 0C192 10 204 18 199 28S187 44 194 53S205 66 202 72', 's-i dr', ['dr', 0.3, 0.8]) + path(hatch, 's-f')
    + g(['pop', 0.6, 0.4], path('M229 24V6', 's-r') + path('M229 6L225 13H229Z', 'f-r'));
  [[37, 22], [116, 47], [147, 21], [191, 40]].forEach(([x, y], k) => { s0 += g(['pop', `c${k + 1}`, POP], dot(x, y, 4.4, 's-r f-p') + dot(x, y, 1.5, 'f-r')); });
  // every cabin built, one row in perspective: red construction lines to the vanishing point, 38 gables, front first
  const VP = [232, 30], P = [[6, 68], [6, 49], [21, 37], [36, 49], [36, 68]];
  let s1 = path('M0 30H240', 's-f') + path(`M21 37L${VP}M6 68L${VP}M36 68L${VP}`, 's-r th dr', ['dr', 0, 0.9]) + dot(VP[0], VP[1], 1.6, 'f-r', ['pop', 0.5, 0.3]);
  for (let k = 37; k >= 0; k--) {
    const z = 1 + 0.2 * k, q = P.map(([x, y]) => `${r1(VP[0] + (x - VP[0]) / z)} ${r1(VP[1] + (y - VP[1]) / z)}`);
    s1 += path(`M${q[0]}L${q[1]}L${q[2]}L${q[3]}L${q[4]}`, `s-i f-p${k > 14 ? ' th' : ''}`, ['drop', `c${k + 1}`, POP]);
  }
  // a section through the bedroom at night: the bed faces the glass, the moon and the stars outside
  let gh = ''; for (let x = 0; x < 236; x += 8) gh += `M${x} 72l6 -6`;
  const stars = [[156, 10], [170, 34], [210, 11], [226, 30], [162, 50], [202, 44], [222, 54], [178, 6], [233, 8], [150, 26], [214, 26], [188, 52]];
  let s2 = path(gh, 's-f') + path('M0 66H240', 's-i dr', ['dr', 0, 0.8]) + path('M32 61V66M128 61V66M22 61H138M22 61V35.3M16 38L80 9L144 38', 's-i dr', ['dr', 0.1, 0.9])
    + path('M136 61V34.4M139.5 61V36', 's-i th dr', ['dr', 0.3, 0.6])
    + g(['pop', 0.45, 0.45], box(44, 51, 58, 5.5, 's-i') + path('M46 56.5V61M100 56.5V61M44 43V56.5', 's-i') + box(47, 48, 11, 3, 's-i th'))
    + g(['pop', 0.3, 0.5], dot(186, 20, 6.5, 'f-r') + dot(189.4, 17.6, 6, 'f-p'));
  stars.forEach(([x, y], k) => { s2 += dot(x, y, 1, 'f-i', ['pop', `c${Math.round((k + 1) * 11200 / 12)}`, POP]); });
  // the build schedule as sections.js runs it: six phases (piles, floor, walls, roof, glass, fit-out) over ten weeks,
  // a red line for today that runs to week 10 with the count
  const WX = (w) => 8 + w * 22.6;
  let s3 = '', ticks = '';
  for (let w = 0; w <= 10; w++) { s3 += path(`M${r1(WX(w))} 9V70`, 's-f'); ticks += `M${r1(WX(w))} 2V6`; }
  s3 += path(ticks, 's-i dr', ['dr', 0, 0.7]);
  for (let p = 0; p < 6; p++) { const s = p * 1.585, x = r1(WX(s)), y = r1(12 + p * 9.6), w = r1(22.6 * 2.075); s3 += box(x, y, w, 4.6, 'f-f') + box(x, y, w, 4.6, 'f-i', ['bar', s, 2.075]); }
  s3 += path('M8 0V72', 's-r', ['cur', 8, 234]);
  return [s0, s1, s2, s3].map((b) => svg(240, 72, b));
}

// what each option says, cell by cell (the dd keeps the number, the dt the words)
const OPT = {
  count: () => {
    const f = countFigs(), cap = ['2 to 4 hours from the city', '12, 10, 8 and 8, site by site', 'One dot, a hundred nights', 'One block a week'];
    return { label: ['Sites', 'Cabins built', 'Nights hosted', 'Weeks from drawings to keys'],
      html: (i) => `<span class="nm-fig" aria-hidden="true">${f[i]}</span><span class="nm-cap" data-an="fade 0.5 0.6">${cap[i]}</span>` };
  },
  line: () => {
    const m = lineMarks(), sub = ['A pine forest, a lake shore, a ridge and the coast.', '12 in the pines, 10 on the lake, 8 on the ridge and 8 by the sea.',
      'Since 2019, when it was one cabin in the pines.', 'Piles, floor, walls, roof, glass, fit-out. Then the\u00a0keys.'];
    return { label: ['sites', 'cabins built', 'nights hosted', 'weeks, drawings to keys'],
      html: (i) => `<span class="nm-mk" aria-hidden="true">${m[i]}</span><span class="nm-sub" data-an="fade 0.35 0.6">${sub[i]}</span>` };
  },
  sheet: () => {
    const f = sheetFigs(), note = ['Site plan · not to scale', 'Perspective · all 38 in one row', 'Section · the bedroom at night', 'Schedule · weeks 0 to 10'];
    return { label: ['Sites', 'Cabins built', 'Nights|hosted', 'Weeks, drawings|to keys'],
      html: (i) => `<span class="nm-fig" aria-hidden="true">${f[i]}</span><span class="nm-bub" aria-hidden="true" data-an="pop 0.1 0.4">${i + 1}</span>`
        + `<span class="nm-rule" aria-hidden="true" data-an="gx 0.15 0.8"></span><span class="nm-note" data-an="fade 0.45 0.6">${note[i]}</span>` };
  },
};

// ---- the block ---------------------------------------------------------------------------------------------------------
let cells = [];
const put = (e, k, v) => { const c = e.__st || (e.__st = {}); if (c[k] !== v) { c[k] = v; e.style.setProperty(k, v); } };

function build() {
  const b = document.body, figs = document.querySelector('#about .figs');
  if (!figs || !b.classList.contains('about-split') || !b.classList.contains('figs-ledger')) return false;
  b.classList.add('nm', `nm-${KEY}`);
  const O = OPT[KEY]();
  cells = [...figs.children].slice(0, 4).map((d, i) => {
    const dt = d.querySelector('dt'), dd = d.querySelector('dd');
    const n = +dd.dataset.n || +((dd.textContent.match(/[\d,]+/) || ['0'])[0].replace(/,/g, ''));
    dd.dataset.n = n; dd.dataset.suf = '';                            // about-options counts into .n, without a unit
    dd.innerHTML = '<b class="n">0</b>';
    dt.innerHTML = O.label[i].replace('|', '<br>');                    // a | is where a two-line label breaks
    d.classList.add('nm-c');
    d.insertAdjacentHTML('beforeend', O.html(i));
    const an = [...d.querySelectorAll('[data-an]')].map((el) => {
      const [k, ...a] = el.dataset.an.split(' ');
      const t = (s) => (s[0] === 'c' ? cAt(n, +s.slice(1)) : +s);
      const o = { el, k, a: t(a[0]), u: +a[1], x: a.map(Number) };
      if (['pop', 'drop', 'gx', 'bar'].includes(k) && el instanceof SVGElement) { el.style.transformBox = 'fill-box'; el.style.transformOrigin = k === 'pop' || k === 'drop' ? '50% 50%' : '0 50%'; }
      o.end = ['bar', 'cur', 'arc'].includes(k) ? DUR : o.a + o.u;
      return o;
    });
    return { el: d, dd, nEl: dd.querySelector('.n'), n, an, t0: STILL ? -1e6 : null, end: Math.max(DUR, ...an.map((o) => o.end)) + 0.1, done: false };
  });
  // The number keeps its final width while it counts, so the words beside it never move. In Line the digits sit to the
  // right of that width (css), so the number grows leftward into its place and "0 nights hosted" stays one tight
  // phrase with no hole (Sam's pick: the words stepped right each time the count gained a digit)
  const fit = refit = () => cells.forEach((c) => {
    const el = c.nEl, keep = el.textContent; el.style.minWidth = ''; el.textContent = c.n.toLocaleString('en-US');
    const w = el.getBoundingClientRect().width, fs = parseFloat(getComputedStyle(el).fontSize); el.textContent = keep;
    if (w && fs) el.style.minWidth = `${(w / fs).toFixed(3)}em`;
  });
  if (document.fonts) document.fonts.load('300 60px Barlow', '0123456789,').then(fit, fit); else fit();
  return true;
}

function lock(T) {
  const vh = innerHeight;
  // where the About pins (a desktop), nothing starts before it has locked in: then all four are on screen together
  const split = document.querySelector('#about .ab-split');
  if (split && cells.some((c) => c.t0 === null) && getComputedStyle(split).position === 'sticky' && split.parentElement.getBoundingClientRect().top > 2) return;
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]; if (c.t0 !== null) continue;
    if (i && cells[i - 1].t0 === null) return;
    const r = c.el.getBoundingClientRect();
    // r16 (the judges saw "0 cabins built" on a phone, and it was real): a cell waited until it was 82 % of the way up the
    // screen, so with the four rows under the lede the lower two sat at 0 for as long as the visitor read; and a fling
    // past the first row left the others at 0 until it came back. Now a row starts as soon as any of it is on screen, and
    // one already scrolled past shows its final number, so a 0 never stays on screen
    if (!r.height) return;
    if (r.bottom <= 0) { c.t0 = -1e6; continue; }
    if (r.top >= vh) return;
    c.t0 = i ? Math.max(T, cells[i - 1].t0 + STAG) : T;
  }
}

function draw(c, T) {
  const e = c.t0 === null ? -1 : T - c.t0;
  // once done, the final number is held: about-options.js writes its own count into the same element every frame, and
  // with reduced motion (the final state at once) its count showed through, climbing from 0
  if (c.done) { const fin = c.n.toLocaleString('en-US'); if (c.nEl.textContent !== fin) c.nEl.textContent = fin; return; }
  const p = e <= 0 ? 0 : out3(e / DUR), v = Math.round(c.n * p), txt = v.toLocaleString('en-US');
  if (c.nEl.textContent !== txt) c.nEl.textContent = txt;
  put(c.el, '--d', f3(e <= 0 ? 0 : out3(e / 0.9)));                    // the cell's own hairlines (about-options.css)
  for (const o of c.an) {
    const q = out3((e - o.a) / o.u), el = o.el;
    switch (o.k) {
      case 'dr': put(el, 'stroke-dashoffset', f3(1 - q)); break;
      case 'pop': put(el, 'opacity', f3(q)); put(el, 'transform', `scale(${f3(0.4 + 0.6 * q)})`); break;
      case 'drop': put(el, 'opacity', f3(q)); put(el, 'transform', `translateY(${f3((q - 1) * 4)}px)`); break;
      case 'gx': put(el, 'transform', `scaleX(${f3(q)})`); break;
      case 'fade': put(el, 'opacity', f3(q)); put(el, 'transform', `translateY(${f3((1 - q) * 8)}px)`); break;
      case 'bar': put(el, 'transform', `scaleX(${f3(clamp((10 * p - o.x[0]) / o.x[1]))})`); break;              // bar: start week, length
      case 'cur': put(el, 'transform', `translateX(${f3((o.x[1] - o.x[0]) * p)}px)`); break;                    // cur: from x, to x
      case 'arc': { const a = o.x[3] + (o.x[4] - o.x[3]) * p;                                                   // arc: cx, cy, r, from, to (radians)
        put(el, 'opacity', f3(out3(e / 0.3))); put(el, 'transform', `translate(${f3(o.x[0] + o.x[2] * Math.cos(a))}px, ${f3(o.x[1] - o.x[2] * Math.sin(a))}px)`); break; }
    }
  }
  if (e > c.end) c.done = true;
}

function tick(T) {
  if (!cells.length) return;
  lock(T);
  for (const c of cells) draw(c, T);
}

function mount() {
  // the stylesheet is in index.html's head now that Line is the default (it was injected here, after the first measure);
  // a page without it still gets it, and the held widths are measured again once it is in
  let css = document.querySelector('link[href$="css/stats-options.css"]');
  if (!css) { css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/stats-options.css'; document.head.append(css); }
  css.addEventListener('load', () => refit && refit());
  // about-options.js reshapes the four cells in its mount (sections.js calls it from main.js): right after it, before
  // the page measures anything, the cells are rebuilt here
  const mo = new MutationObserver(() => { if (document.body.classList.contains('about-opt')) { mo.disconnect(); build(); } });
  mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  // main.js sets __ready once its loop runs and (in ?shoot) __frame exists: from then on this runs after the page's frame
  let ready = window.lsk_ready;
  Object.defineProperty(window, '__ready', { configurable: true, get: () => ready, set: (v) => {
    ready = v; if (!v) return;
    mo.disconnect();
    Object.defineProperty(window, '__ready', { value: v, writable: true, configurable: true });
    if (SHOOT) { const f = window.lsk_frame; window.lsk_frame = (T, s) => { const r = f(T, s); tick(T); return r; }; }
    else { const loop = (now) => { tick(now / 1000); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  } });
}
if (KEY) mount();

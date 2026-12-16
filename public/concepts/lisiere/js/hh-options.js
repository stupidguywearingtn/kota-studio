const _dbg = {};   // Kota : anciens outils de mise au point, gardés en local (aucun crochet global)
// The hero's headline and eyebrow (Sam, Nov 27: "I really love the animation you put on some of the headlines, for
// example 'Every cabin, drawn, built and run by us'. Right now our hero header lacks something like that... 'Design':
// maybe use another font that is more architecture and has more outline, and animate the outline. 'Build' can be a
// little bit bolder. 'Wild places', since it's another colour, maybe a different font that feels nature. And maybe the
// eyebrow you can animate, because it says four sites, three cabins. Maybe the Lisière square can illuminate brightly.
// And 'Faites défiler pour voir comment elle se construit' competes with the two buttons, so change that, make it more subtle, towards the
// bottom.")
// Sam picked Drawn (round twelve, Nov 29: "I like pick one, but the font for wild places maybe can be better... I like
// the animation, so just explore new ways to display the words"). Drawn was the default until picks19 (Dec 3), when Sam
// picked Ink set (below). ?hh=drawn for Drawn, ?hh=now for the headline before both.
//   (default)   Drawn, built, grown: a technical pen draws "design," as a hollow outline in a wide architect's face
//               (Michroma) and lays a fine hatch inside it, "build" drops into place in heavy Barlow and lands with a
//               thud that shakes its line, "run" runs in from the left, and "wild places." grows up out of the
//               baseline letter by letter in a soft italic serif (Fraunces). The Lisière square lights up bright red and
//               settles to a glow, then four site markers light one by one and three of them hold for the cabins. The
//               sub line and the buttons wait until the words are done
//   ?hh=now     the headline and the eyebrow as they were before
//   ?hh=setout  Setting out: pencil construction lines and a dimension are ruled round "DESIGN," (Syncopate) and the
//               pen draws it as an outline on them, "BUILD" and "RUN" are pressed in like Ink set but heavier (Barlow
//               Condensed, light inking up to 800 and 600), "wild places." is written in by a red pen (Instrument
//               Serif italic), then filled, and two hand drawn contour lines run under it. The square flashes like a
//               survey beacon and pings twice, the counts roll up like an odometer: 4 sites, 3 cabins
//   ?hh=fold    Fold up: every word folds up off the page like the drawings do, hinged on its baseline. "design," stands
//               up slowly as a solid tall face (Big Shoulders), then an inline is cut through it, "build" slams up
//               heavy and rebounds, and the letters of "wild places." (Alegreya italic) pop up one after another like
//               the trees on the plan. The eyebrow flips up letter by letter and the square lights as it lands
// Three ways to show the words of Drawn, behind ?hw= (round twelve, Drawn's moves kept, a better face for "wild places."):
//   ?hw=field   Field guide: "wild places." in the old letterpress italic of a natural history book (IM Fell English),
//               grown as in Drawn, then the red pen draws a sprig under it and its leaves come out along the stem
//   ?hw=script  Pen script: "wild places." in a monoline script (Gwendolyn bold), a little larger, written by the red
//               pen letter after letter in one run, like a signature
//   ?hw=big     Big wild: the place is the hero. "wild places." much larger on its own line in a high contrast italic
//               (Cormorant Garamond), the first two lines a touch smaller and lighter (Barlow ExtraLight)
// And for every version: the quiet scroll hint. Small, dim, at the foot of the screen, a thin line with a slow red drop
// running down it, out of the buttons' way (Sam approved it, round twelve). ?hint=now brings back the old pill.
//
// How it runs (as in hv-options.js): open-options.js still splits the words and runs the headline's own entrance. This
// file runs after it in every frame and takes over the words it restyles, the eyebrow and the hint. It reads the page
// clock T from the hero timeline in main.js (live) or from __frame (?shoot), so stills and live reels agree. Transforms,
// opacity, masks and SVG stroke only. The faces each option adds load only when it is on, and nothing is measured until
// they are in. Reduced motion: the final state.
import * as LO from './loader-options.js';

const QS = new URLSearchParams('');
// r15: the green of "wild places." (css/page.css --wild, --wild-lt). ?wild=moss|spruce|red tries the other two greens of
// the sheet in demo/fonts/green.html, or the red it was
{ const W = { pine: ['#2f5a3f', '#93c29c'], moss: ['#4f6a2c', '#b0c97e'], spruce: ['#22564e', '#86c2b5'], red: ['#c8372d', '#e3594b'] }[QS.get('wild')];
  if (W) { document.documentElement.style.setProperty('--wild', W[0]); document.documentElement.style.setProperty('--wild-lt', W[1]); } }
const OPTS = ['drawn', 'setout', 'fold', 'settle', 'serif', 'inkset'];
const VEIL0 = { draft: 3.0, pan: 3.1, orbit: 3.3, rise: 3.7, dolly: 3.0 };   // open-options' veils, the words start 0.55 s after
const OPEN = QS.get('open') === 'now' ? null : VEIL0[QS.get('open')] !== undefined ? QS.get('open') : 'dolly';
const PAPER = !['dark', 'glass', 'spot'].includes(QS.get('glass'));          // the word by word headline only runs on Paper
// Sam's pick, picks19 (Dec 3): Ink set, with "wild places." in its current face and growth. ?hh=drawn for Drawn
const HH = QS.get('hh') === 'now' ? null : OPTS.includes(QS.get('hh')) ? QS.get('hh') : 'inkset';
export const KEY = HH && OPEN && PAPER && !QS.get('hv') ? HH : null;
export const HW = KEY === 'drawn' && ['field', 'script', 'big'].includes(QS.get('hw')) ? QS.get('hw') : null;
export const HINT = QS.get('hint') !== 'now';
export const on = !!KEY;
const SHOOT = QS.has('shoot');
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const T_TEXT = () => ((LO.on && LO.END) || 1.1) + VEIL0[OPEN] + 0.55;      // page T where the headline's own clock starts

// the faces each option adds (Barlow 300 to 500 and Barlow Condensed 400 to 600 are on the page already)
const WILD = {                                    // Drawn's face for "wild places.", and each ?hw= treatment's
  // Sam's pick for "wild places." (Nov 30, from a sheet of five serifs): EB Garamond italic. Fraunces was the first face
  drawn: { css: 'family=Barlow:wght@800&family=EB+Garamond:ital,wght@1,500', load: ['italic 500 60px "EB Garamond"'] },
  field: { css: 'family=Barlow:wght@800&family=IM+Fell+English:ital@1', load: ['italic 400 60px "IM Fell English"'] },
  script: { css: 'family=Barlow:wght@800&family=Gwendolyn:wght@700', load: ['700 60px Gwendolyn'] },
  big: { css: 'family=Barlow:wght@200;800&family=Cormorant+Garamond:ital,wght@1,600', load: ['italic 600 60px "Cormorant Garamond"', '200 60px Barlow'] },
};
const FONTS = {
  drawn: { css: `family=Michroma&${WILD[HW || 'drawn'].css}`, load: ['400 60px Michroma', '800 60px Barlow', ...WILD[HW || 'drawn'].load] },
  setout: { css: 'family=Syncopate:wght@700&family=Barlow+Condensed:wght@300;800&family=Instrument+Serif:ital@1',
    load: ['700 60px Syncopate', '300 60px "Barlow Condensed"', '600 60px "Barlow Condensed"', '800 60px "Barlow Condensed"', 'italic 400 60px "Instrument Serif"'] },
  settle: { css: 'family=EB+Garamond:ital,wght@1,500', load: ['italic 500 60px "EB Garamond"'] },
  serif: { css: 'family=Cormorant+Garamond:ital,wght@0,500;1,600', load: ['500 60px "Cormorant Garamond"', 'italic 600 60px "Cormorant Garamond"'] },
  inkset: { css: 'family=Barlow+Condensed:wght@300;600&family=EB+Garamond:ital,wght@1,500', load: ['300 60px "Barlow Condensed"', '600 60px "Barlow Condensed"', 'italic 500 60px "EB Garamond"'] },
  fold: { css: 'family=Big+Shoulders+Inline+Display:wght@700&family=Big+Shoulders+Display:wght@700;900&family=Alegreya:ital@1',
    load: ['700 60px "Big Shoulders Inline Display"', '700 60px "Big Shoulders Display"', '900 60px "Big Shoulders Display"', 'italic 400 60px Alegreya'] },
};

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const eio = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3), out4 = (t) => 1 - Math.pow(1 - clamp(t), 4);
const outE = (t) => (t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.pow(2, -10 * t));
// a damped spring from 0 to 1: k is how fast it dies away, w how fast it swings (k = w gives about 4 % overshoot)
const spring = (p, k = 7, w = 7) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 - Math.exp(-k * p) * Math.cos(w * p));
// a CSS cubic-bezier as a function, for the Ink set curves in hl-options.js
const bez = (x1, y1, x2, y2) => (x) => {
  if (x <= 0) return 0; if (x >= 1) return 1;
  let t = x;
  for (let i = 0; i < 8; i++) {
    const c = 1 - t, X = 3 * x1 * t * c * c + 3 * x2 * t * t * c + t * t * t - x, D = 3 * x1 * c * c + 6 * (x2 - x1) * t * c + 3 * (1 - x2) * t * t;
    if (Math.abs(D) < 1e-6) break; t = clamp(t - X / D);
  }
  const c = 1 - t; return 3 * y1 * t * c * c + 3 * y2 * t * t * c + t * t * t;
};
const SETTLE = bez(0.2, 0.9, 0.25, 1), INK = bez(0.3, 0, 0.2, 1);
const f2 = (v) => v.toFixed(2), f3 = (v) => v.toFixed(3);

// ---- small DOM helpers -----------------------------------------------------------------------------------------
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, a = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (parent) parent.append(e); return e; };
const at = (e, k, v) => { const c = e.__hha || (e.__hha = {}); if (c[k] !== v) { c[k] = v; e.setAttribute(k, v); } };          // our own elements: write on change
const st = (e, k, v) => { const c = e.__hhs || (e.__hhs = {}); if (c[k] !== v) { c[k] = v; e.style.setProperty(k, v); } };
const mask = (e, m) => { e.style.webkitMaskImage = m; e.style.maskImage = m; };                                    // open-options writes these every frame: always write
const sweep = (edge, soft) => `linear-gradient(90deg, #000 ${f2(edge - soft)}px, transparent ${f2(edge)}px)`;         // ink up to edge (px), soft before it
const unsweep = (edge, soft) => `linear-gradient(90deg, transparent ${f2(edge - soft)}px, #000 ${f2(edge)}px)`;      // the other side of the same edge
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// each character of an element's text in its own inline block (spaces stay plain), for moves letter by letter
const letters = (e, cls) => { const t = e.textContent; e.innerHTML = [...t].map((c) => (/\s/.test(c) ? c : `<span class="${cls}">${esc(c)}</span>`)).join(''); return [...e.querySelectorAll(`.${cls}`)]; };

// the length of a glyph's whole outline (all its contours), as a fraction of the font size: stroke it on a canvas and count the ink
const LEN = new Map(), CV = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
// (Sam, Nov 30: the outlines of "s" and "n" in design were not closed. At 100 px with a 2 px line, Michroma's tight
// curves overlapped on the canvas and the count came out short, so the dash ran out before the contour closed. Now it
// is measured at 200 px with a 1.2 px line, and trace() drops the dash once a letter is drawn, so the rest is whole.)
function lenOf(c, font) {
  const k = font + '|' + c; if (LEN.has(k)) return LEN.get(k);
  const cv = document.createElement('canvas'); cv.width = cv.height = 560;
  const x = cv.getContext('2d', { willReadFrequently: true });
  x.font = font.replace(/[\d.]+px/, '200px'); x.lineWidth = 1.2; x.strokeText(c, 90, 360);
  const d = x.getImageData(0, 0, 560, 560).data; let a = 0; for (let i = 3; i < d.length; i += 4) a += d[i];
  const L = a / 255 / 1.2 / 200; LEN.set(k, L); return L;
}
const ink = (font, s) => { CV.font = font; return CV.measureText(s); };

// ---- the headline, measured ----------------------------------------------------------------------------------------
let h1 = null, hero = null, kick = null, layer = null, svg = null, ws = [], V = {}, em = null, G = null, dirty = true, cssOK = false, fontsOK = !KEY, K = null;
function measure() {
  const els = [...ws, em, ...(O.moved ? O.moved() : [])], keep = els.map((e) => e.style.transform);
  els.forEach((e) => { e.style.transform = 'none'; });                          // every move off: measure the words at rest
  const r0 = h1.getBoundingClientRect(), fs = parseFloat(getComputedStyle(h1).fontSize), phone = matchMedia('(max-width: 760px)').matches;
  const rng = document.createRange(), lns = [...h1.querySelectorAll('.ln')];
  const word = (e) => {
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    const b = { e, x: r.left - r0.left, y: r.top - r0.top, w: r.width, h: r.height, g: [], fs: parseFloat(cs.fontSize),
      font: `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}` };
    const walk = (n) => {
      if (n.nodeType === 3) for (let i = 0; i < n.length; i++) {
        const c = n.data[i]; if (/\s/.test(c)) continue;
        rng.setStart(n, i); rng.setEnd(n, i + 1); const q = rng.getBoundingClientRect(); b.g.push({ c, x: q.left - r0.left, w: q.width, n: n.parentElement });
      } else if (n.nodeType === 1 && !n.hasAttribute('aria-hidden')) [...n.childNodes].forEach(walk);
    };
    walk(e);
    const p = document.createElement('i'); p.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    e.append(p); b.base = p.getBoundingClientRect().top - r0.top; p.remove();
    b.line = lns.findIndex((l) => l.contains(e));
    const m = ink(b.font, e.textContent.trim()); b.asc = m.actualBoundingBoxAscent; b.desc = m.actualBoundingBoxDescent;
    return b;
  };
  const all = ws.map(word).concat([word(em)]);
  const lines = lns.map((_, i) => { const on = all.filter((w) => w.line === i); return { x0: Math.min(...on.map((w) => w.x)), x1: Math.max(...on.map((w) => w.x + w.w)), base: on[0].base }; });
  G = { fs, phone, w: r0.width, h: r0.height, left: r0.left, top: r0.top, all, lines,
    v: { design: all[ws.indexOf(V.design)], build: all[ws.indexOf(V.build)], run: all[ws.indexOf(V.run)], em: all[all.length - 1] },
    sw: clamp(fs / 88, 0.8, 1.2) };                                         // the pen: 1.2 px on a desktop, 0.8 on a phone
  // the soft paper panel behind the words (open-options.css, desktop) grows with the widest line
  h1.style.setProperty('--hh-pw', `${f2(Math.max(...lines.map((l) => l.x1 - l.x0)) / fs + 0.9)}em`);
  at(svg, 'width', f2(G.w)); at(svg, 'height', f2(G.h));
  svg.replaceChildren(); layer.querySelectorAll('.hh-x').forEach((n) => n.remove());
  O.layout(G);
  els.forEach((e, i) => { e.style.transform = keep[i]; });
  dirty = false;
}
// a glyph outline per letter, at the letter's own place, in the word's own face, with its dash length
const glyphs = (wd, cls, parent = svg) => wd.g.map((g) => {
  const t = sv('text', { x: f2(g.x), y: f2(wd.base), class: cls }, parent); t.style.font = wd.font; t.textContent = g.c;
  const L = lenOf(g.c, wd.font) * wd.fs * 1.12 + 2, da = `${f2(L)} ${f2(L)}`; at(t, 'stroke-dasharray', da);
  return { t, g, L, da };
});
const trace = (o, p, alpha, width) => {          // p 0..1 of the outline drawn
  if (o.da) at(o.t, 'stroke-dasharray', clamp(p) >= 0.999 ? 'none' : o.da);   // drawn: the whole outline, however long it really is
  at(o.t, 'stroke-dashoffset', f2(o.L * (1 - clamp(p))));
  st(o.t, 'opacity', p > 0 && alpha > 0.001 ? f3(alpha) : '0');
  if (width) st(o.t, 'stroke-width', `${f3(width)}px`);
};
const hline = (l, x0, x1, alpha = 1) => { at(l, 'x1', f2(x0)); at(l, 'x2', f2(Math.max(x0, x1))); st(l, 'opacity', x1 - x0 > 0.4 && alpha > 0.001 ? f3(alpha) : '0'); };
const vline = (l, y0, y1, alpha = 1) => { at(l, 'y1', f2(y0)); at(l, 'y2', f2(y1)); st(l, 'opacity', Math.abs(y1 - y0) > 0.4 && alpha > 0.001 ? f3(alpha) : '0'); };
const drawPath = (o, p, alpha = 1) => { at(o.p, 'stroke-dashoffset', f2(o.L * (1 - clamp(p)))); st(o.p, 'opacity', p > 0 && alpha > 0.001 ? f3(alpha) : '0'); };
const show = (e, o, tr = 'none') => { e.style.opacity = typeof o === 'number' ? f3(o) : o; e.style.transform = tr; };
const origin = (e, wd, x = '50%') => { e.style.transformOrigin = `${x} ${f2(wd.base - wd.y)}px`; };   // on the word's own baseline

// ---- the eyebrow ---------------------------------------------------------------------------------------------------
// the Lisière square becomes our own element (the page draws it as .kick::before), so it can light up: a white hot
// core flashes, a red glow blooms round it and settles to a soft halo, two rings for a beacon's ping
function kickSetup() {
  const sq = el('b', 'hh-sq', '<s class="hh-glow"></s><s class="hh-ring"></s><s class="hh-ring"></s><s class="hh-core"></s>');
  sq.setAttribute('aria-hidden', 'true'); kick.prepend(sq); kick.classList.add('hh-kick');
  const [s1, s2] = kick.querySelectorAll(':scope > span');
  return { sq, glow: sq.querySelector('.hh-glow'), core: sq.querySelector('.hh-core'), rings: [...sq.querySelectorAll('.hh-ring')], s1, s2, dv: kick.querySelector(':scope > i') };
}
function light(q, settle = 0.32) {                 // q: seconds since the square came on (below 0: not yet)
  const on = q >= 0;
  st(K.sq, 'opacity', on ? '1' : '0');
  st(K.core, 'opacity', f3(on ? out3(q / 0.07) * (1 - ss(0.12, 0.8, q)) : 0));
  st(K.glow, 'opacity', f3(on ? ss(0, 0.12, q) * (1 - (1 - settle) * ss(0.25, 1.6, q)) : 0));
  st(K.glow, 'transform', `scale(${f3(on ? 0.35 + 0.85 * out3(q / 0.32) - 0.25 * ss(0.32, 1.6, q) : 0.35)})`);
  st(K.sq, 'transform', `scale(${f3(1 + (on ? 0.55 * out3(q / 0.06) * (1 - out3((q - 0.06) / 0.5)) : 0))})`);
}
const rise = (e, t, dy = 6, dur = 0.55) => { const a = out3(t / dur); e.style.opacity = f3(a); e.style.transform = `translateY(${f2((1 - a) * dy)}px)`; };
const kickBase = () => { kick.style.opacity = 1; kick.style.transform = 'none'; };

// ---- 01 Drawn, built, grown (the default) and its three treatments (?hw=) ------------------------------------------
// "wild places." keeps its own kerned text for the layout (hidden), with a copy of each letter laid on top at the
// letter's real place, so the letters can move one by one and still sit exactly where the face sets them
function clones(e) {
  const t = e.textContent.replace(/\s+/g, ' ').trim();
  e.innerHTML = `<span class="hh-et">${esc(t)}</span><span class="hh-lc" aria-hidden="true">${[...t].filter((c) => !/\s/.test(c)).map((c) => `<span>${esc(c)}</span>`).join('')}</span>`;
  e.classList.add('hh-cl');
  return [...e.querySelectorAll('.hh-lc > span')];
}
const cloneLayout = (L, wd) => L.forEach((l, i) => { const g = wd.g[i]; if (!g) return; l.style.left = `${f2(g.x - wd.x)}px`; l.style.transformOrigin = `50% ${f2(wd.base - wd.y)}px`; });
// a leaf on the field guide's sprig: an almond shape from its base along +x, turned to its angle on the stem
const leaf = (g, x, y, ang, len, wd, t) => {
  const h = sv('g', { transform: `translate(${f2(x)} ${f2(y)}) rotate(${f2(ang)})` }, g);
  const p = sv('path', { d: `M0 0C${f2(len * 0.22)} ${f2(-wd * 0.72)} ${f2(len * 0.7)} ${f2(-wd * 0.68)} ${f2(len)} 0C${f2(len * 0.7)} ${f2(wd * 0.68)} ${f2(len * 0.22)} ${f2(wd * 0.72)} 0 0Z`, class: 'hh-leaf' }, h);
  return { p, t };
};
const drawn = {
  free: ['design', 'build', 'run'],
  setup() {
    if (HW === 'script') { em.innerHTML = `<span class="hh-et">${esc(em.textContent.replace(/\s+/g, ' ').trim())}</span>`; em.classList.add('hh-sc'); this.L = []; }
    else this.L = clones(em);
    this.et = em.querySelector('.hh-et');
    this.sway = this.L.map((_, i) => (i % 2 ? -1 : 1) * (5 + ((i * 37) % 5)) * (HW === 'big' ? 0.55 : 1));   // each stem leans its own way as it grows
    // when the words are done (the sub line, the buttons and the hint come after them, not while "wild places." grows)
    this.W = { field: 2.4, script: 2.35, big: 2.4 }[HW] || 2.2;   // +0.2 s since run became a stamp after build
    this.sub = hero.querySelector('.sub'); this.btns = hero.querySelector('.btns'); this.hint = hero.querySelector('.hint');
    K = kickSetup();
    K.s2.innerHTML = K.s2.textContent.split(' ').map((w) => `<span class="hh-kw">${esc(w)}</span>`).join(' ');
    K.ws = [...K.s2.querySelectorAll('.hh-kw')];
    // the four site markers hang off the end of the label, out of the flow, so the label stays centred where it was
    K.mk = el('span', 'hh-mks', '<b class="hh-mk"><s></s></b><b class="hh-mk"><s></s></b><b class="hh-mk"><s></s></b><b class="hh-mk"><s></s></b>');
    K.mk.setAttribute('aria-hidden', 'true'); K.s2.classList.add('hh-k2'); K.s2.append(K.mk);
    K.mks = [...K.mk.querySelectorAll('.hh-mk')];
  },
  moved() { return this.L; },
  layout(G) {
    const d = G.v.design, E = G.v.em;
    // the hatch, cut to the letters, under the outline (a phone gets a faint flat fill instead, css)
    this.dg = sv('g', { class: 'hh-dg' }, svg);
    const defs = sv('defs', {}, svg);
    if (!G.phone) {
      const pat = sv('pattern', { id: 'hh-hatch', width: '4.2', height: '4.2', patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
      sv('line', { x1: '0', y1: '-1', x2: '0', y2: '6', stroke: 'currentColor', 'stroke-width': '0.85' }, pat);
      const clip = sv('clipPath', { id: 'hh-dclip' }, defs);
      d.g.forEach((g) => { const t = sv('text', { x: f2(g.x), y: f2(d.base), class: 'hh-solid' }, clip); t.style.font = d.font; t.textContent = g.c; });
      this.hatch = sv('rect', { y: f2(d.base - d.asc - 4), height: f2(d.asc + d.desc + 8), fill: 'url(#hh-hatch)', 'clip-path': 'url(#hh-dclip)', class: 'hh-hatch' }, this.dg);
    } else this.hatch = null;
    this.pen = glyphs(d, 'hh-pen', this.dg);
    cloneLayout(this.L, E);
    if (HW === 'script') {
      // the pen script: each letter's outline stroked wide enough to cover the whole stroke of the letter, and cut to the
      // letter, so as the pen runs round the outline the letter fills in behind it, like ink
      const clip = sv('clipPath', { id: 'hh-wclip' }, defs);
      E.g.forEach((g) => { const t = sv('text', { x: f2(g.x), y: f2(E.base), class: 'hh-solid' }, clip); t.style.font = E.font; t.textContent = g.c; });
      this.ink = sv('g', { 'clip-path': 'url(#hh-wclip)', class: 'hh-wink' }, svg);
      this.wp = glyphs(E, 'hh-paint', this.ink);
      this.wp.forEach((o) => st(o.t, 'stroke-width', `${f2(0.22 * E.fs)}px`));
      // one speed for the pen: each letter takes the time its outline needs, the next starts once it is half way round
      let acc = 0; this.wp.forEach((o) => { o.a = acc; acc += o.L * 0.5; });
      this.wTot = acc + this.wp[this.wp.length - 1].L * 0.5;
    }
    if (HW === 'field') {
      // the field guide's sprig, under "wild" (clear of the tail of the p): a stem drawn just under the baseline, rising
      // a little to the right, with leaves along it
      const fs = G.fs, gw = E.g.slice(0, 4), xa = gw[0].x + 0.02 * fs, xb = gw[3].x + gw[3].w - 0.01 * fs, y0 = E.base + 0.25 * fs;
      const yAt = (t) => y0 + 0.022 * fs * Math.sin(t * Math.PI * 1.1) - 0.075 * fs * Math.pow(t, 3);   // a shoot, turning up at its tip
      const n = Math.max(8, Math.round((xb - xa) / 4)); let dd = '';
      for (let i = 0; i <= n; i++) { const t = i / n; dd += `${i ? 'L' : 'M'}${f2(xa + (xb - xa) * t)} ${f2(yAt(t))}`; }
      const g = sv('g', { class: 'hh-sprig' }, svg), p = sv('path', { d: dd, class: 'hh-stem' }, g), L = p.getTotalLength() + 2;
      at(p, 'stroke-dasharray', `${f2(L)} ${f2(L)}`); st(p, 'stroke-width', `${f2(clamp(fs / 70, 0.9, 1.6))}px`);
      this.stem = { p, L };
      // the leaves, one side then the other, wide and pointing on along the stem, smaller toward the tip, and one at the tip
      const slope = (t) => Math.atan((yAt(t + 0.01) - yAt(t - 0.01)) / (0.02 * (xb - xa))) * 180 / Math.PI;
      this.leaves = [];
      [0.2, 0.4, 0.58, 0.76].forEach((t, k) => {
        const sd = k % 2 ? 1 : -1, len = 0.19 * fs * (1 - 0.18 * k);
        this.leaves.push(leaf(g, xa + (xb - xa) * t, yAt(t), slope(t) + sd * 52, len, len * 0.5, t));
      });
      this.leaves.push(leaf(g, xb - 0.01 * fs, yAt(1), slope(1), 0.17 * fs, 0.085 * fs, 1));
    }
  },
  frame(u) {
    const G0 = G, d = G0.v.design;
    // design: the pen draws each letter's outline, left to right, then the hatch is laid in behind it, left to right
    this.pen.forEach((o, k) => trace(o, eio((u - 0.25 - 0.07 * k) / 0.7), 1, G0.sw * 1.2));
    const hp = eio((u - 1.0) / 0.8);
    if (this.hatch) { at(this.hatch, 'x', f2(d.x - 4)); at(this.hatch, 'width', f2(Math.max(0, (d.w + 8) * hp))); st(this.hatch, 'opacity', hp > 0 ? '1' : '0'); }
    show(V.design, u < 1.0 ? 0 : 1); mask(V.design, hp >= 1 ? '' : sweep(-0.2 * G0.fs + (d.w + 0.4 * G0.fs) * hp, 0.2 * G0.fs));
    // build: drops into place, falling faster as it comes, lands with a squash and settles, and its line takes the knock
    const b = V.build, t = u - 0.8, FALL = 0.3, tau = t - FALL;
    if (t <= 0) show(b, 0);
    else {
      const p = clamp(t / FALL), y = -0.6 * (1 - p * p);
      const sq = tau < 0 ? 0.035 * p * p : 0.075 * Math.exp(-tau * 8) * Math.cos(tau * 19);
      const sy = tau < 0 ? 1 + sq : 1 - sq, sx = tau < 0 ? 1 - sq * 0.45 : 1 + sq * 0.5;
      origin(b, G0.v.build); show(b, clamp(p * 4), `translateY(${f3(y)}em) scale(${f3(sx)}, ${f3(sy)})`);
    }
    const knock = tau > 0 && tau < 0.7 ? 0.028 * Math.exp(-tau * 9) * Math.sin(tau * 30) : 0;
    if (knock) ws[0].style.transform = `translateY(${f3(knock)}em)`;
    st(this.dg, 'transform', `translateY(${f2(knock * G0.fs)}px)`);
    V.design.style.transform = knock ? `translateY(${f3(knock * G0.fs / G0.v.design.fs)}em)` : 'none';
    // run (Sam's pick, Nov 30: "04 Stamp"): a red rubber stamp pressed onto the page. It comes down a little large and
    // turned, faint while it is in the air, lands with the ink, overshoots a hair and settles at its own angle, and its
    // line takes a small knock, like build's
    const rt = u - 0.96, RD = 0.24, rl = rt - RD;   // lands at 1.2, just after build (1.1): read in order
    if (rt <= 0) show(V.run, 0);
    else {
      const p = clamp(rt / RD), sc = rl < 0 ? 1.55 - 0.55 * p * p : 1 - 0.05 * Math.exp(-rl * 11) * Math.cos(rl * 24);
      const rot = rl < 0 ? -13 + 6 * p * p : -6 - 0.8 * Math.exp(-rl * 9) * Math.sin(rl * 20);
      V.run.style.transformOrigin = '50% 55%';
      show(V.run, rl < 0 ? 0.18 + 0.2 * p : 1, `rotate(${f2(rot)}deg) scale(${f3(sc)})`);
      const rk = rl > 0 && rl < 0.6 ? 0.02 * Math.exp(-rl * 10) * Math.sin(rl * 32) : 0;
      for (const w of ws) if (w !== V.run && w.closest('.ln') === V.run.closest('.ln')) w.style.transform = rk ? `translateY(${f3(rk)}em)` : '';
    }
    // wild places.
    mask(em, ''); em.style.filter = ''; show(em, 1);
    if (HW === 'script') {
      // written by the pen in one run, slow at the start and the end like a signature, then the letters themselves
      const x = clamp((u - 1.2) / 1.05), P = this.wTot * (1 - Math.cos(Math.PI * x)) / 2, done = x >= 1;
      this.wp.forEach((o) => trace(o, (P - o.a) / o.L, done ? 0 : 1));
      st(this.et, 'opacity', done ? '1' : '0');
    } else {
      // each letter grows up out of the baseline, overshoots a little and settles, its stem swaying
      const gap = HW === 'big' ? 0.058 : 0.05, dur = HW === 'big' ? 1.05 : 0.95;
      this.L.forEach((l, i) => {
        const p = (u - 1.25 - gap * i) / dur, g = spring(p, 7, 7.5);
        l.style.opacity = f3(clamp(p * 5));
        l.style.transform = p <= 0 ? 'scale(0.7, 0.01)' : p >= 1 ? 'none' : `rotate(${f2((1 - out3(p)) * this.sway[i])}deg) scale(${f3(0.72 + 0.28 * Math.min(1, g / 0.9))}, ${f3(Math.max(0.01, g))})`;
      });
    }
    if (this.stem) {
      // the sprig: the pen draws the stem, the leaves come out as it passes them
      // (the stem slows toward its tip, each leaf starts when the stem reaches it)
      const x = clamp((u - 1.7) / 0.65);
      drawPath(this.stem, out3(x));
      this.leaves.forEach((o) => { const s = spring((u - 1.7 - 0.65 * (1 - Math.cbrt(1 - o.t))) / 0.42, 6, 9); st(o.p, 'opacity', s > 0 ? '1' : '0'); st(o.p, 'transform', `scale(${f3(Math.max(0.001, s))})`); });
    }
    // then the sub line, the buttons, and the hint after them (open-options brings them in earlier: this sets them later)
    const late = (e, d0, dy) => { if (!e) return; const a = out3((u - d0) / 0.8); e.style.opacity = f3(a); e.style.transform = `translateY(${f2((1 - a) * dy)}px)`; };
    late(this.sub, this.W, 12); late(this.btns, this.W + 0.2, 12); late(this.hint, this.W + 0.55, 0);
  },
  kick(u) {
    kickBase();
    light(u + 0.3);
    rise(K.s1, u - 0.08); K.dv.style.transform = `scaleY(${f3(out3((u - 0.2) / 0.4))})`; K.dv.style.transformOrigin = '50% 100%';
    show(K.s2, 1);
    [0.34, 0.46, 0.84, 0.96].forEach((t0, i) => rise(K.ws[i], u - t0));
    // four sites light one after another, then the fourth goes back to an outline as "three cabins" comes in
    st(K.mk, 'opacity', f3(ss(0.22, 0.42, u)));
    K.mks.forEach((m, i) => {
      const t0 = 0.36 + 0.1 * i, lit = ss(t0, t0 + 0.05, u) * (i === 3 ? 1 - ss(0.86, 1.02, u) : 1);
      st(m.firstChild, 'opacity', f3(lit));
      st(m, 'transform', `scale(${f3(1 + 0.7 * (u > t0 ? 1 - out3((u - t0) / 0.35) : 0))})`);
    });
  },
};

// ---- 02 Setting out ------------------------------------------------------------------------------------------------
// the Ink set press (hl-options.js), heavier: the word lands light from above and a little large, its heavy weight
// thickens over the light letters, then the light layer goes
function inkSplit(w) {
  const t = w.textContent;
  w.innerHTML = `<span class="hh-hv">${esc(t)}</span><span class="hh-lt" aria-hidden="true"></span>`;
  return { w, hv: w.querySelector('.hh-hv'), lt: w.querySelector('.hh-lt') };
}
function inkLayout(o) {                             // each light letter centred on the heavy letter it stands for
  const t = o.hv.firstChild, wr = o.w.getBoundingClientRect(), r = document.createRange(); let html = '';
  for (let i = 0; i < t.length; i++) { r.setStart(t, i); r.setEnd(t, i + 1); const c = r.getBoundingClientRect(); if (c.width) html += `<span style="left:${f2(c.left + c.width / 2 - wr.left)}px">${esc(t.data[i])}</span>`; }
  o.lt.innerHTML = html;
}
function press(o, t, wd) {                          // t: seconds since the word started landing
  const p = clamp(t / 0.7), e = SETTLE(p);
  const dent = t > 0.62 ? 0.022 * Math.exp(-(t - 0.62) * 9) * Math.sin((t - 0.62) * 22) : 0;   // the press: a small give as the ink takes
  origin(o.w, wd);
  show(o.w, t <= 0 ? 0 : clamp(p / 0.35), t <= 0 ? 'none' : `translateY(${f3(-0.42 * (1 - e))}em) scale(${f3(1 + 0.14 * (1 - e) - dent)})`);
  st(o.hv, 'opacity', f3(INK(clamp((t - 0.32) / 0.32))));
  st(o.lt, 'opacity', f3(1 - clamp((t - 0.6) / 0.14)));
}
const setout = {
  free: ['design', 'build', 'run'],
  setup() {
    // Syncopate draws lowercase as a unicase set (it read "DesIGn"), so the word goes to capitals like BUILD and RUN
    V.design.textContent = V.design.textContent.toUpperCase();
    this.b = inkSplit(V.build); this.r = inkSplit(V.run);
    K = kickSetup();
    const sr = K.s2.textContent;
    const odo = (n) => `<span class="hh-odo"><span class="hh-odo-n">${n}</span><span class="hh-odo-c">${Array.from({ length: n + 1 }, (_, i) => `<b>${i}</b>`).join('')}</span></span>`;
    K.s2.innerHTML = `<span class="hh-sr">${esc(sr)}</span><span aria-hidden="true">${odo(4)} sites, ${odo(3)} cabanes</span>`;
    K.odo = [...K.s2.querySelectorAll('.hh-odo-c')];
  },
  moved() { return []; },
  layout(G) {
    const fs = G.fs, d = G.v.design, L0 = G.lines[d.line], E = G.v.em;
    inkLayout(this.b); inkLayout(this.r);
    // the construction: long pencil guides through the tops and the foot of the letters, extension lines up from each
    // end of the word and a dimension between them with slash ticks, as an architect sets out lettering
    const g = this.cg = sv('g', { class: 'hh-con' }, svg);
    const top = d.base - d.asc, ext = 0.48 * fs, x0 = Math.max(L0.x0 - 0.55 * fs, 8 - G.left), x1 = Math.min(L0.x1 + 0.55 * fs, innerWidth - 8 - G.left);
    const first = d.g[0], last = d.g[d.g.length - 2] || d.g[0];
    const xa = first.x - ink(d.font, first.c).actualBoundingBoxLeft, xb = last.x + ink(d.font, last.c).actualBoundingBoxRight;
    this.guides = [[top, 0.0], [d.base, 0.1]].map(([y, t0]) => ({ l: sv('line', { class: 'hh-hair', y1: f2(y), y2: f2(y), x1: f2(x0), x2: f2(x0) }, g), x0, x1, t0 }));
    this.ext = [[xa, 0.28], [xb, 0.36]].map(([x, t0]) => ({ l: sv('line', { class: 'hh-hair', x1: f2(x), x2: f2(x), y1: f2(d.base + 0.16 * fs), y2: f2(d.base + 0.16 * fs) }, g), y0: d.base + 0.16 * fs, y1: top - ext, t0 }));
    const yd = top - 0.3 * fs, tk = 0.07 * fs;
    this.dim = { y: yd, xa, xb, l: sv('line', { class: 'hh-ink', y1: f2(yd), y2: f2(yd) }, g),
      ta: sv('line', { class: 'hh-ink hh-tick', x1: f2(xa - tk), y1: f2(yd + tk), x2: f2(xa + tk), y2: f2(yd - tk) }, g),
      tb: sv('line', { class: 'hh-ink hh-tick', x1: f2(xb - tk), y1: f2(yd + tk), x2: f2(xb + tk), y2: f2(yd - tk) }, g) };
    this.pen = glyphs(d, 'hh-pen');
    // wild places.: the red pen, then two contour lines under it, drawn by hand (a slow wave and a quick wobble)
    this.wp = glyphs(E, 'hh-pen hh-redpen');
    const wave = (x0, x1, y, a, f, ph) => { let s = ''; for (let x = x0, i = 0; x <= x1 + 0.01; x += 5, i++) { const k = (x - x0) / fs; s += `${i ? 'L' : 'M'}${f2(x)} ${f2(y + a * (0.68 * Math.sin(k * f + ph) + 0.32 * Math.sin(k * f * 2.7 + ph * 1.9)))}`; } return s; };
    const mk = (dd, cls) => { const p = sv('path', { d: dd, class: cls }, svg); const L = p.getTotalLength() + 2; at(p, 'stroke-dasharray', `${f2(L)} ${f2(L)}`); return { p, L }; };
    const yc = E.base + Math.max(0.16 * fs, E.desc + 0.05 * fs);
    this.c1 = mk(wave(E.x - 0.06 * fs, E.x + E.w + 0.12 * fs, yc, 0.032 * fs, 4.6, 0.7), 'hh-contour');
    this.c2 = mk(wave(E.x + 0.22 * fs, E.x + E.w - 0.25 * fs, yc + 0.11 * fs, 0.026 * fs, 5.3, 2.2), 'hh-contour hh-c2');
    st(this.c1.p, 'stroke-width', `${f2(G.sw * 1.5)}px`); st(this.c2.p, 'stroke-width', `${f2(G.sw * 1.05)}px`);
  },
  frame(u) {
    const fs = G.fs, d = G.v.design, E = G.v.em;
    // the construction lines rule in, then step back to a faint drawing once the word is made
    this.guides.forEach((o) => hline(o.l, o.x0, o.x0 + (o.x1 - o.x0) * eio((u - o.t0) / 0.6)));
    this.ext.forEach((o) => vline(o.l, o.y0, o.y0 + (o.y1 - o.y0) * eio((u - o.t0) / 0.38)));
    const D = this.dim, dl = eio((u - 0.62) / 0.4), mid = (D.xa + D.xb) / 2;
    hline(D.l, mid - (mid - D.xa) * dl, mid + (D.xb - mid) * dl);
    const tk = out3((u - 0.98) / 0.2); st(D.ta, 'opacity', f3(tk)); st(D.tb, 'opacity', f3(tk));
    st(this.cg, 'opacity', f3(1 - 0.55 * ss(2.2, 2.9, u)));
    // DESIGN,: the pen draws it on the guides, and it stays an outline
    this.pen.forEach((o, k) => trace(o, eio((u - 0.55 - 0.07 * k) / 0.62), 1, G.sw * 1.05));
    show(V.design, 0);
    // BUILD and RUN: pressed in, heavy
    press(this.b, u - 1.0, G.v.build); press(this.r, u - 1.22, G.v.run);
    // wild places.: the red pen writes it, the red fills in behind the pen, the outline goes as the fill passes
    const e = -0.4 * fs + (E.w + 0.8 * fs) * eio((u - 1.95) / 0.85), soft = 0.32 * fs;
    this.wp.forEach((o, k) => trace(o, eio((u - 1.4 - 0.05 * k) / 0.55), 1 - clamp((e - soft - (o.g.x + o.g.w - E.x)) / (0.3 * fs)), G.sw * 1.05));
    show(em, u < 1.95 ? 0 : 1); em.style.filter = ''; mask(em, e - soft >= E.w + 0.05 * fs ? '' : sweep(e, soft));
    drawPath(this.c1, eio((u - 2.35) / 0.75)); drawPath(this.c2, eio((u - 2.6) / 0.6), 0.55);
  },
  kick(u) {
    kickBase();
    // the survey beacon: two short flashes, then it stays on and pings twice
    const blink = (a, b) => (u >= a && u < b ? 1 : 0), on = Math.max(blink(-0.62, -0.54), blink(-0.44, -0.36), u >= -0.24 ? 1 : 0);
    st(K.sq, 'opacity', on ? '1' : '0');
    const fl = Math.max(...[-0.62, -0.44, -0.24].map((t0) => (u >= t0 ? out3((u - t0) / 0.04) * (1 - ss(0.04, 0.3, u - t0)) : 0)));
    st(K.core, 'opacity', f3(fl));
    st(K.glow, 'opacity', f3(Math.max(fl * 0.85, u >= -0.24 ? 0.22 * (1 - ss(0.6, 1.8, u)) : 0)));
    st(K.glow, 'transform', 'scale(0.75)');
    K.rings.forEach((r, i) => { const t = u - (-0.24 + i * 0.62), p = clamp(t / 1.0); st(r, 'opacity', f3(t > 0 && p < 1 ? 0.9 * (1 - p) : 0)); st(r, 'transform', `scale(${f3(1 + 5 * out3(p))})`); });
    st(K.sq, 'transform', 'none');
    rise(K.s1, u - 0.02); K.dv.style.transform = `scaleY(${f3(out3((u - 0.15) / 0.4))})`; K.dv.style.transformOrigin = '50% 100%';
    rise(K.s2, u - 0.22);
    // the counts roll up like an odometer, slowing as they arrive
    K.odo.forEach((c, i) => { const n = c.children.length - 1, v = n * out4((u - 0.3 - 0.22 * i) / 1.0); st(c, 'transform', `translateY(${f3(-v)}em)`); });
  },
};

// ---- 03 Fold up ----------------------------------------------------------------------------------------------------
// every word stands up off the page on its baseline, as the drawings stand up off the sheet
const fold = {
  setup() {
    // design: the tall face in its inline cut sets the word, a solid copy of each letter sits on top to stand up first
    V.design.innerHTML = `<span class="hh-in">${esc(V.design.textContent)}</span><span class="hh-sl" aria-hidden="true"></span>`;
    this.inl = V.design.querySelector('.hh-in'); this.sl = V.design.querySelector('.hh-sl');
    this.L = clones(em);
    K = kickSetup();
    K.ls = [...letters(K.s1, 'hh-fl'), ...letters(K.s2, 'hh-fl')];
  },
  moved() { return this.L; },
  layout(G) {
    const t = this.inl.firstChild, wr = V.design.getBoundingClientRect(), r = document.createRange(); let html = '';
    for (let i = 0; i < t.length; i++) { r.setStart(t, i); r.setEnd(t, i + 1); const c = r.getBoundingClientRect(); if (c.width) html += `<span style="left:${f2(c.left + c.width / 2 - wr.left)}px">${esc(t.data[i])}</span>`; }
    this.sl.innerHTML = html;
    cloneLayout(this.L, G.v.em);
    this.P = 3.6 * G.fs;
  },
  frame(u) {
    const P = this.P, fs = G.fs;
    // when each word stands up (reading order), and how: design slow and soft, build fast and heavy
    const AT = [0.1, 0.24, 0.62, 0.74, 0.86, 0.98, 1.1];   // We, design, build, and, run, cabins, in
    ws.forEach((w, i) => {
      const t0 = AT[i] !== undefined ? AT[i] : 1 + 0.1 * i, wd = G.all[i];
      let th, a;
      if (w === V.build) {                              // slams up, hits the stop and rebounds
        const p = (u - t0) / 0.42, q = u - t0 - 0.42;
        th = p <= 0 ? 90 : p < 1 ? 90 * (1 - p * p) : 8 * Math.exp(-q * 7) * Math.abs(Math.sin(q * 15));
        a = clamp(p * 6);
      } else {
        const dur = w === V.design ? 1.25 : 0.95, p = (u - t0) / dur;
        th = 90 * (1 - (w === V.design ? spring(p, 5, 6) : spring(p, 7, 7)));
        a = clamp(p * 6);
      }
      origin(w, wd);
      show(w, a, th === 0 ? 'none' : `perspective(${f2(P)}px) rotateX(${f2(th)}deg)`);
      mask(w, '');
    });
    // design: it stands up solid, then the inline is cut through it from the left (the solid letters give way to the
    // inline ones along one soft edge)
    const d = G.v.design, e = -0.3 * fs + (d.w + 0.6 * fs) * eio((u - 1.45) / 0.8), soft = 0.25 * fs, done = e - soft >= d.w;
    mask(this.inl, done ? '' : sweep(e, soft));
    mask(this.sl, done ? '' : unsweep(e, soft)); st(this.sl, 'opacity', done ? '0' : '1');
    // wild places.: the letters pop up one by one, like the trees on the plan
    mask(em, ''); em.style.filter = ''; show(em, 1);
    this.L.forEach((l, i) => {
      const p = (u - 1.28 - 0.065 * i) / 0.85;
      l.style.opacity = f3(clamp(p * 6));
      const th = 90 * (1 - spring(p, 6, 8));
      l.style.transform = th === 0 ? 'none' : `perspective(${f2(P)}px) rotateX(${f2(th)}deg)`;
    });
  },
  kick(u) {
    kickBase();
    // the square flips up first and lights as it lands, then the letters flip up after it
    const q = u + 0.12, sp = (u + 0.42) / 0.3;
    light(q);
    if (q < 0) { st(K.sq, 'opacity', sp > 0 ? '1' : '0'); st(K.sq, 'transform', `perspective(40px) rotateX(${f2(90 * (1 - out3(sp)))}deg)`); }
    show(K.s1, 1); show(K.s2, 1);
    K.ls.forEach((l, i) => {
      const p = (u - 0.0 - 0.017 * i) / 0.45, th = 90 * (1 - spring(p, 7, 8));
      l.style.opacity = f3(clamp(p * 5)); l.style.transform = th === 0 ? 'none' : `perspective(60px) rotateX(${f2(th)}deg)`;
    });
    const dp = out3((u - 0.12) / 0.35); K.dv.style.transform = `scaleY(${f3(dp)})`; K.dv.style.transformOrigin = '50% 100%';
  },
};


// ---- Dec 3, one voice for the headline (Sam: "do you think we have too much mix and match, or it feels creative?
// Should we use one more premium font and make it consistent, but just add some animation instead?"). Drawn has five
// voices in seven words (light sans, hatched outline, heavy black, red stamp, green serif). These three end in one face
// with one accent, and keep the story of design, build and run in the motion. Drawn's eyebrow, hint and timing stay.
//   ?hh=settle  Settle: all in our own Barlow Light. The pen draws "design," and the ink fills it, "build" drops in with
//               its thud, "run" is stamped down red and turned, then straightens into the line and the red dries to ink.
//               "wild places." keeps its green serif and grows as in Drawn: the one accent
//   ?hh=serif   One serif: the whole line in one premium serif (Cormorant Garamond), each line rising out of its mask
//               (the editorial move), "wild places." in the same family's italic, inked in letter by letter, and a red
//               hairline drawing out under it from the middle
//   ?hh=inkset  Ink set: the headline speaks like the section titles. "We design, build / and run cabins" in condensed
//               capitals pressed in word by word, light first, then the heavy ink, "in" in the light face. Sam picked
//               it (picks19): the default now, and "wild places." keeps its current face and style, EB Garamond italic
//               in the green, grown up out of the baseline as in Drawn
const lateIn = (o, u) => {
  const late = (e, d0, dy) => { if (!e) return; const a = out3((u - d0) / 0.8); e.style.opacity = f3(a); e.style.transform = `translateY(${f2((1 - a) * dy)}px)`; };
  late(o.sub, o.W, 12); late(o.btns, o.W + 0.2, 12); late(o.hint, o.W + 0.55, 0);
};
const growWild = (o, u, t0 = 1.25) => o.L.forEach((l, i) => {   // Drawn's growth: up out of the baseline, swaying
  const p = (u - t0 - 0.05 * i) / 0.95, g = spring(p, 7, 7.5);
  l.style.opacity = f3(clamp(p * 5));
  l.style.transform = p <= 0 ? 'scale(0.7, 0.01)' : p >= 1 ? 'none' : `rotate(${f2((1 - out3(p)) * o.sway[i])}deg) scale(${f3(0.72 + 0.28 * Math.min(1, g / 0.9))}, ${f3(Math.max(0.01, g))})`;
});
const inkWild = (o, u, t0) => o.L.forEach((l, i) => {        // letter by letter: up a little, out of a soft blur
  const a = out3((u - t0 - 0.045 * i) / 0.7);
  l.style.opacity = f3(a); l.style.transform = a >= 1 ? 'none' : `translateY(${f3((1 - a) * 0.22)}em)`;
  l.style.filter = a >= 1 ? '' : `blur(${f2((1 - a) * 6)}px)`;
});
const dropBuild = (u) => {                                    // Drawn's drop, squash and knock
  const b = V.build, t = u - 0.8, FALL = 0.3, tau = t - FALL;
  if (t <= 0) show(b, 0);
  else {
    const p = clamp(t / FALL), y = -0.6 * (1 - p * p);
    const sq = tau < 0 ? 0.035 * p * p : 0.075 * Math.exp(-tau * 8) * Math.cos(tau * 19);
    const sy = tau < 0 ? 1 + sq : 1 - sq, sx = tau < 0 ? 1 - sq * 0.45 : 1 + sq * 0.5;
    origin(b, G.v.build); show(b, clamp(p * 4), `translateY(${f3(y)}em) scale(${f3(sx)}, ${f3(sy)})`);
  }
  return tau > 0 && tau < 0.7 ? 0.028 * Math.exp(-tau * 9) * Math.sin(tau * 30) : 0;
};
const settle = Object.assign(Object.create(drawn), {
  free: ['design', 'build', 'run'],
  setup() { drawn.setup.call(this); this.inkCol = getComputedStyle(ws[0]).color; },
  layout(G) { this.dg = sv('g', { class: 'hh-dg' }, svg); this.pen = glyphs(G.v.design, 'hh-pen', this.dg); cloneLayout(this.L, G.v.em); },
  frame(u) {
    const d = G.v.design;
    // design: the pen draws each letter's outline, the ink fills in behind it left to right, the outline goes
    this.pen.forEach((o, k) => trace(o, eio((u - 0.25 - 0.07 * k) / 0.7), 1 - ss(1.35, 1.75, u), G.sw * 1.1));
    const hp = eio((u - 0.95) / 0.75);
    show(V.design, hp > 0 ? 1 : 0); mask(V.design, hp >= 1 ? '' : sweep(-0.2 * G.fs + (d.w + 0.4 * G.fs) * hp, 0.2 * G.fs));
    const knock = dropBuild(u);
    if (knock) ws[0].style.transform = `translateY(${f3(knock)}em)`;   // only while it knocks: open-options' rise stays
    st(this.dg, 'transform', `translateY(${f2(knock * G.fs)}px)`);
    V.design.style.transform = knock ? `translateY(${f3(knock)}em)` : 'none';
    // run: stamped down red, large and turned, then it straightens into the line and the red dries to the ink
    const rt = u - 0.96, RD = 0.24, rl = rt - RD;
    if (rt <= 0) show(V.run, 0);
    else {
      const p = clamp(rt / RD), sc = rl < 0 ? 1.5 - 0.5 * p * p : 1 - 0.04 * Math.exp(-rl * 11) * Math.cos(rl * 24);
      const rot = rl < 0 ? -12 + 5 * p * p : (-7 - 0.8 * Math.exp(-rl * 9) * Math.sin(rl * 20)) * (1 - eio((rl - 0.3) / 0.55));
      V.run.style.transformOrigin = '50% 60%';
      show(V.run, rl < 0 ? 0.25 + 0.25 * p : 1, `rotate(${f2(rot)}deg) scale(${f3(sc)})`);
      const red = 1 - ss(0.45, 1.1, rl);
      V.run.style.color = red <= 0 ? '' : `color-mix(in srgb, var(--red) ${f2(red * 100)}%, ${this.inkCol})`;
      const rk = rl > 0 && rl < 0.6 ? 0.02 * Math.exp(-rl * 10) * Math.sin(rl * 32) : 0;
      if (rk) for (const w of ws) if (w !== V.run && w.closest('.ln') === V.run.closest('.ln')) w.style.transform = `translateY(${f3(rk)}em)`;
    }
    mask(em, ''); em.style.filter = ''; show(em, 1);
    growWild(this, u);
    lateIn(this, u);
  },
});
const serif = Object.assign(Object.create(drawn), {
  free: [],
  setup() { drawn.setup.call(this); this.W = 2.1; },
  layout(G) {
    cloneLayout(this.L, G.v.em);
    this.li = new Map(G.all.map((b) => [b.e, b.line]));
    const E = G.v.em, L2 = G.lines[E.line];
    this.rule = sv('line', { class: 'hh-rule', y1: f2(E.base + 0.24 * G.fs), y2: f2(E.base + 0.24 * G.fs), x1: '0', x2: '0' }, svg);
    this.rc = (L2.x0 + L2.x1) / 2; this.rw = (L2.x1 - L2.x0) * 0.36;
  },
  frame(u) {
    // each line rises out of its mask together, one after another, on a long heavy ease
    ws.forEach((w) => { const i = this.li.get(w) || 0, a = outE((u - 0.2 - i * 0.17) / 1.15); show(w, 1, `translateY(${f2((1 - a) * 112)}%)`); });
    mask(em, ''); em.style.filter = ''; show(em, 1);
    inkWild(this, u, 0.85);
    // a red hairline draws out from the middle under "wild places."
    const r = eio((u - 1.45) / 0.9);
    hline(this.rule, this.rc - this.rw * r, this.rc + this.rw * r, 1);
    lateIn(this, u);
  },
});
// ---- Dec 3, the headline at rest (Sam: "if the user stares at the hero, the headline feels too static. Three options
// for a subtle animation on the headline so it always creates motion"), on Ink set, behind ?hidle=. Each starts once
// the entrance is done (u = I0) and eases in; reduced motion keeps the headline still.
//   ?hidle=wind    Wind: "wild places." keeps swaying letter by letter about its baseline, like grass in a slow
//                  breeze, the gusts coming and going; the capitals hold still
//   ?hidle=tide    Ink tide: every seven seconds a soft band of light ink runs through the capitals, line after line,
//                  the letters going light as it passes and inking up again behind it
//   ?hidle=survey  Survey: a red dimension line, with its slash ticks, is drawn under one line at a time, holds, and
//                  is wiped off left to right, then the next line, like a drafter checking the lettering
// Sam's pick (picks21, Dec 3): Ink tide, "and let's apply wind to wild places": both together are the default now.
// ?hidle=now keeps the headline still, ?hidle=wind|tide|survey shows one on its own
const IDLE = (() => { const q = QS.get('hidle'); return q === 'now' ? [] : ['wind', 'tide', 'survey'].includes(q) ? [q] : ['tide', 'wind']; })(), I0 = 3.4;
function idleFrame(o, u) { for (const k of IDLE) idleOne(o, u, k); }
function idleOne(o, u, IDLE) {
  const t = u - I0, ramp = ss(0, 1.6, t);
  if (IDLE === 'wind') {
    if (t <= 0) return;
    const gust = 0.5 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.37) * Math.sin(t * 0.23 + 1.3));
    o.L.forEach((l, i) => {
      const a = ramp * gust * (1.5 + 0.5 * Math.sin(i * 1.7)) * Math.sin(t * 1.3 - i * 0.45);
      l.style.transform = `rotate(${f2(a)}deg) skewX(${f2(-0.5 * a)}deg)`;
    });
  } else if (IDLE === 'tide') {
    const bw = 0.55 * G.fs;
    o.ink.forEach((k) => {
      const wd = o.wd.get(k.w); if (!wd) return;
      const Ln = G.lines[wd.line], ph = t <= 0 ? 1 : clamp((((t / 7) - wd.line * 0.07) % 1) / 0.42);
      if (ph >= 1 || ph <= 0) { mask(k.hv, ''); return; }
      st(k.lt, 'opacity', '1');                                     // the light letters under the heavy ink show where it thins
      const X = Ln.x0 - bw + (Ln.x1 - Ln.x0 + 2 * bw) * eio(ph), lx = X - wd.x, dip = 0.72 * ramp;
      mask(k.hv, `linear-gradient(90deg, #000 ${f2(lx - bw)}px, rgba(0,0,0,${f3(1 - dip)}) ${f2(lx)}px, #000 ${f2(lx + bw)}px)`);
    });
  } else if (IDLE === 'survey') {
    const C = 3.5, cyc = 3 * C + 1.5, tt = t <= 0 ? -1 : t % cyc, li = tt < 0 ? -1 : Math.floor(tt / C), lt = tt - li * C;
    o.sv.forEach((d, k) => {
      const Ln = G.lines[k], y = d.y;
      if (k !== li) { hline(d.l, 0, 0, 0); st(d.a, 'opacity', '0'); st(d.b, 'opacity', '0'); return; }
      const w = eio(lt / 1.1), e = lt > 2.7 ? eio((lt - 2.7) / 0.8) : 0, x0 = Ln.x0 + (Ln.x1 - Ln.x0) * e, x1 = Ln.x0 + (Ln.x1 - Ln.x0) * w;
      hline(d.l, x0, x1, ramp);
      st(d.a, 'opacity', w > 0 && e < 0.01 ? f3(ramp) : '0'); st(d.b, 'opacity', w > 0.98 && e < 0.99 ? f3(ramp) : '0');
      at(d.l, 'y1', f2(y)); at(d.l, 'y2', f2(y));
    });
  }
}
const inkset = Object.assign(Object.create(drawn), {
  free: ['design', 'build', 'run'],
  setup() {
    drawn.setup.call(this); this.W = 2.25;
    this.caps = ws.filter((w) => { const l = w.closest('.ln'); return l && [...h1.querySelectorAll('.ln')].indexOf(l) < 2; });
    this.ink = this.caps.map(inkSplit);
    this.rest = ws.filter((w) => !this.caps.includes(w));
  },
  layout(G) {
    this.ink.forEach(inkLayout); cloneLayout(this.L, G.v.em); this.wd = new Map(G.all.map((b) => [b.e, b]));
    if (IDLE.includes('survey')) this.sv = G.lines.map((Ln) => {          // a dimension line under each line, with a slash tick at each end
      const y = Ln.base + 0.16 * G.fs, k = 0.07 * G.fs, g = sv('g', { class: 'hh-survey' }, svg);
      const l = sv('line', { class: 'hh-contour', x1: '0', x2: '0', y1: f2(y), y2: f2(y) }, g);
      const tick = (x) => sv('line', { class: 'hh-contour', x1: f2(x - k), y1: f2(y + k), x2: f2(x + k), y2: f2(y - k) }, g);
      [l].forEach((n) => st(n, 'stroke-width', `${f2(clamp(G.fs / 80, 1, 1.6))}px`));
      const a = tick(Ln.x0), b = tick(Ln.x1); [a, b].forEach((n) => st(n, 'stroke-width', `${f2(clamp(G.fs / 70, 1.1, 1.8))}px`));
      return { l, a, b, y };
    });
  },
  frame(u) {
    // the capitals pressed in word by word in reading order, light from above, then the heavy ink takes
    this.ink.forEach((o, i) => press(o, u - 0.2 - 0.13 * i, this.wd.get(o.w)));
    this.rest.forEach((w) => { const a = out3((u - 1.05) / 0.8); show(w, f3(a), `translateY(${f3((1 - a) * 0.3)}em)`); });
    mask(em, ''); em.style.filter = ''; show(em, 1);
    growWild(this, u, 1.15);   // Sam (picks19): "wild places." as it is now
    lateIn(this, u);
    if (IDLE.length && !STILL) idleFrame(this, u);
  },
});

const O = { drawn, setout, fold, settle, serif, inkset }[KEY] || null;

// ---- the quiet hint (every version unless ?hint=now) --------------------------------------------------------------
// The old hint stays in the hero, hidden, so nothing else moves. A new one sits at the foot of the screen: the words
// small and dim, a thin line under them running to the bottom edge with a slow red drop running down it. It comes
// and goes with the old one (same clock, same fade as the story starts).
let hintOld = null, hintQ = null, hintDrop = null;
function hintSetup() {
  hintOld = document.querySelector('.hero .hint'); const hud = document.querySelector('.hud');
  if (!hintOld || !hud) return;
  document.body.classList.add('hh-hq');
  hintQ = el('p', 'hh-hint', `<span>${esc(hintOld.textContent.trim())}</span><i><b></b></i>`);
  hud.append(hintQ); hintDrop = hintQ.querySelector('b');
}
function hintFrame(T) {
  if (!hintQ) return;
  const ho = hero.style.visibility === 'hidden' ? 0 : parseFloat(hero.style.opacity), oo = parseFloat(hintOld.style.opacity);
  const a = (Number.isNaN(ho) ? 1 : ho) * (Number.isNaN(oo) ? 0 : oo);
  st(hintQ, 'opacity', f3(a)); st(hintQ, 'visibility', a < 0.005 ? 'hidden' : 'visible');
  // the drop: falls the length of the line in 1.9 s, then a pause, every 3.2 s
  const k = STILL ? 1 : (((T % 3.2) + 3.2) % 3.2) / 1.9;
  st(hintDrop, 'transform', `translateY(${f2(-100 + 330 * eio(k))}%)`);
  st(hintDrop, 'opacity', k >= 1 ? '0' : '1');
}

// ---- the clock and the loop ----------------------------------------------------------------------------------------
// Live, T is main.js's page clock: the hero timeline is set to min(T, its length) every frame, so while it runs it
// tells us T exactly, and from then on T counts on from the same frame timestamps.
let tl = null, T0 = null;
function pageT(now) {
  if (!tl) { const k = window.gsap && gsap.getTweensOf(document.querySelector('.hero .kick')); tl = k && k.length ? k[0].parent : null; if (!tl) return 99; }
  if (T0 === null) {
    const t = tl.time(), d = tl.duration();
    if (t > 0 && t < d) T0 = now - t * 1000; else return t >= d ? 99 : 0;   // ?p= (the page opened mid-story): the end state
  }
  return (now - T0) / 1000;
}
let okHint = false, okOpt = false;
function tick(T) {
  if (!cssOK) return;
  if (okHint) hintFrame(T);
  if (!okOpt || !fontsOK) return;
  if (dirty) measure();
  const u = STILL ? 99 : T - T_TEXT();
  O.frame(u); O.kick(u);
  _dbg.hh = { T, u };
}
function setup() {
  hero = document.getElementById('hero');
  if (HINT && !okHint) { hintSetup(); okHint = !!hintQ; }
  if (!O) return true;
  h1 = hero.querySelector('h1'); kick = hero.querySelector('.kick');
  ws = [...h1.querySelectorAll('.w')].filter((w) => !w.closest('em'));   // the plain words and the verbs ("wild places." is the em)
  const find = (t) => ws.find((w) => w.textContent.trim() === t);
  V = { design: find('dessinons,'), build: find('bâtissons'), run: find('ouvrons') };
  em = h1.querySelector('em');
  if (!V.design || !V.build || !V.run || !em || !kick) return true;
  document.body.classList.add('hh', `hh-${KEY}`); if (HW) document.body.classList.add(`hw-${HW}`);
  for (const k in V) { V[k].classList.add('hh-v', `hh-${k}`); if (!O.free || O.free.includes(k)) V[k].parentElement.classList.add('hh-m'); }
  em.classList.add('hh-wild');
  layer = el('div', 'hh-layer'); layer.setAttribute('aria-hidden', 'true');
  svg = sv('svg', { class: 'hh-svg' }); layer.append(svg); h1.append(layer);
  O.setup();
  new ResizeObserver(() => { dirty = true; }).observe(h1);
  addEventListener('resize', () => { dirty = true; });
  okOpt = true;
  return true;
}
function mount() {
  if (!KEY && !HINT) return;
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/hh-options.css';
  css.onload = () => { cssOK = true; dirty = true; }; document.head.append(css);
  if (KEY) {
    const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = `https://fonts.googleapis.com/css2?${FONTS[KEY].css}&display=swap`;
    const done = () => { if (!fontsOK) { fontsOK = true; dirty = true; } };
    f.onload = () => Promise.all(FONTS[KEY].load.map((q) => document.fonts.load(q))).then(done, done);
    f.onerror = done; document.head.append(f);
    setTimeout(done, 6000);                       // no network: go on in the fallback faces rather than never show the words
  }
  // after main.js and open-options.js: open-options splits the words in its mount, and main.js's loop is queued first
  if (SHOOT) {
    // ?shoot: catch __frame as main.js sets it, so even the first still is ours (and waits for the faces)
    let inner = null, ok = false;
    const wrapped = (T, s) => {
      const r = inner(T, s);
      if (!ok && window.lsk_ready) ok = setup();
      if (!ok) return r;
      if (!cssOK || !fontsOK) return new Promise((res) => { const w = () => (cssOK && fontsOK ? res() : setTimeout(w, 30)); w(); }).then(() => { inner(T, s); tick(T); return r; });
      tick(T); return r;
    };
    Object.defineProperty(window, '__frame', { configurable: true, get: () => inner && wrapped,
      set: (f) => { if (!inner) inner = f; else Object.defineProperty(window, '__frame', { value: f, writable: true, configurable: true }); } });   // a later wrapper (hl-options) wraps ours
    return;
  }
  const start = () => {
    if (!window.lsk_ready || !window.lsk_frame) { setTimeout(start, 40); return; }
    setup();
    const loop = (now) => { tick(pageT(now)); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  };
  start();
}
mount();

const _dbg = {};   // Kota : anciens outils de mise au point, gardés en local (aucun crochet global)
// The hero's three verbs, three ways, behind ?hv= (Sam, Nov 26: "The main headline in the hero, 'We design, build and
// run cabins in wild places.' Maybe some outline animation on the word 'design'. It can be different for each: 'build'
// maybe another style of animation that's related to architecture. I think that would be great."). Each option gives
// "design", "build" and "run" their own move, taken from drawing and building. Without ?hv= this file does nothing.
//   ?hv=drafting   Drafting: pencil guides rule the first two lines, a pen traces "design," letter by letter and the
//                  ink washes in behind it; "build" goes up in courses laid from left and right in turn, like a log
//                  wall; a red pen line writes "run", runs off, and picks up under "wild places." to ink it
//   ?hv=blueprint  Blueprint: the whole headline is drawn first as a pale hairline drawing; "design," sharpens into a
//                  crisp outline with a red dimension over it and stays drawn; "build" is scanned into solid ink
//                  through a band of hatching; "run" switches on, warm red first, then ink over a red underline; the
//                  rest of the words ink in after them
//   ?hv=pressed    Pressed: the verbs in the Ink set capitals (Barlow Condensed 600). "DESIGN," is pressed in as an
//                  outline and inks up from light to heavy, "BUILD" is lowered in letter by letter like modules on a
//                  crane, a red rule runs under "RUN" and the letters follow it in; the rule stays
// The headline's own entrance (js/open-options.js: the plain words rise, "wild places." inks in) runs as it is. This
// file runs after it in every frame and takes over the verbs (and, where an option says so, the rest). It reads the page
// clock T from the hero timeline in main.js (live) or from __frame (?shoot), so reels are exact. Transforms, opacity,
// masks, SVG stroke and clip only. Reduced motion: the final state.
import * as LO from './loader-options.js';

const QS = new URLSearchParams('');
const OPTS = ['drafting', 'blueprint', 'pressed'];
const VEIL0 = { draft: 3.0, pan: 3.1, orbit: 3.3, rise: 3.7, dolly: 3.0 };   // open-options' veils; the words start 0.55 s after
const OPEN = QS.get('open') === 'now' ? null : VEIL0[QS.get('open')] !== undefined ? QS.get('open') : 'dolly';
const PAPER = !['dark', 'glass', 'spot'].includes(QS.get('glass'));          // the word-by-word headline only runs on Paper
export const KEY = OPTS.includes(QS.get('hv')) && OPEN && PAPER ? QS.get('hv') : null;
export const on = !!KEY;
const SHOOT = QS.has('shoot');
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const T_TEXT = () => ((LO.on && LO.END) || 1.1) + VEIL0[OPEN] + 0.55;      // page T where the headline's own clock starts

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const eio = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3), out4 = (t) => 1 - Math.pow(1 - clamp(t), 4);
const f2 = (v) => v.toFixed(2), f3 = (v) => v.toFixed(3);

// ---- small DOM helpers -----------------------------------------------------------------------------------------
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, a = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (parent) parent.append(e); return e; };
const at = (e, k, v) => { const c = e.__hva || (e.__hva = {}); if (c[k] !== v) { c[k] = v; e.setAttribute(k, v); } };          // our own elements: write on change
const st = (e, k, v) => { const c = e.__hvs || (e.__hvs = {}); if (c[k] !== v) { c[k] = v; e.style.setProperty(k, v); } };
const mask = (e, m) => { e.style.webkitMaskImage = m; e.style.maskImage = m; };                                      // open-options writes these every frame: always write
const sweep = (edge, soft) => `linear-gradient(90deg, #000 ${f2(edge - soft)}px, transparent ${f2(edge)}px)`;          // ink up to edge (px), soft before it

// the length of a glyph's whole outline (all its contours), in em: stroke it on a canvas and count the ink
const LEN = new Map();
function lenOf(c, font) {
  const k = font + '|' + c; if (LEN.has(k)) return LEN.get(k);
  const cv = document.createElement('canvas'); cv.width = cv.height = 240;
  const x = cv.getContext('2d', { willReadFrequently: true });
  x.font = font.replace(/[\d.]+px/, '100px'); x.lineWidth = 2; x.strokeText(c, 50, 160);
  const d = x.getImageData(0, 0, 240, 240).data; let a = 0; for (let i = 3; i < d.length; i += 4) a += d[i];
  const L = a / 255 / 2 / 100; LEN.set(k, L); return L;
}

// ---- the headline, measured ----------------------------------------------------------------------------------------
let h1 = null, layer = null, svg = null, ws = [], V = {}, em = null, G = null, dirty = true, cssOK = false;
function measure() {
  const r0 = h1.getBoundingClientRect(), cs = getComputedStyle(h1), fs = parseFloat(cs.fontSize);
  const font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
  const keep = ws.map((w) => w.style.transform); ws.forEach((w) => { w.style.transform = 'none'; });   // the rise moves the words: measure them at rest
  const rng = document.createRange(), lns = [...h1.querySelectorAll('.ln')];
  const word = (e) => {
    const r = e.getBoundingClientRect(), b = { e, x: r.left - r0.left, y: r.top - r0.top, w: r.width, h: r.height, g: [] };
    const walk = (n) => {
      if (n.nodeType === 3) for (let i = 0; i < n.length; i++) {
        const c = n.data[i]; if (/\s/.test(c)) continue;
        rng.setStart(n, i); rng.setEnd(n, i + 1); const q = rng.getBoundingClientRect(); b.g.push({ c, x: q.left - r0.left, w: q.width });
      } else if (n.nodeType === 1 && !n.hasAttribute('aria-hidden')) [...n.childNodes].forEach(walk);
    };
    walk(e);
    const p = document.createElement('i'); p.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    e.append(p); b.base = p.getBoundingClientRect().top - r0.top; p.remove();
    b.line = lns.findIndex((l) => l.contains(e));
    return b;
  };
  const words = ws.map(word), E = em ? word(em) : null;
  ws.forEach((w, i) => { w.style.transform = keep[i]; });
  const cx = document.createElement('canvas').getContext('2d'); cx.font = font;
  const lines = lns.map((_, i) => {
    const on = words.filter((w) => w.line === i).concat(E && E.line === i ? [E] : []);
    return { x0: Math.min(...on.map((w) => w.x)), x1: Math.max(...on.map((w) => w.x + w.w)), base: on[0].base };
  });
  G = { fs, font, w: r0.width, h: r0.height, left: r0.left, top: r0.top, words, em: E, lines,
    v: { design: words[ws.indexOf(V.design)], build: words[ws.indexOf(V.build)], run: words[ws.indexOf(V.run)] },
    asc: cx.measureText('d').actualBoundingBoxAscent, xh: cx.measureText('x').actualBoundingBoxAscent,
    sw: clamp(fs / 88, 0.75, 1.2) };                                       // the pen: 1.2 px on a desktop, 0.75 on a phone
  at(svg, 'width', f2(G.w)); at(svg, 'height', f2(G.h));
  svg.replaceChildren(); layer.querySelectorAll('.hv-clone, .hv-rule').forEach((n) => n.remove());
  O.layout(G);
  dirty = false;
}
// a glyph outline per letter, at the letter's own place, with its dash length
const glyphs = (wd, cls, parent = svg) => wd.g.map((g) => {
  const t = sv('text', { x: f2(g.x), y: f2(wd.base), class: cls }, parent); t.textContent = g.c;
  const L = lenOf(g.c, G.font) * G.fs * 1.06 + 2; at(t, 'stroke-dasharray', `${f2(L)} ${f2(L)}`);
  return { t, g, L };
});
const trace = (o, p, alpha, width) => {          // p 0..1 of the outline drawn
  at(o.t, 'stroke-dashoffset', f2(o.L * (1 - clamp(p))));
  st(o.t, 'opacity', p > 0 && alpha > 0.001 ? f3(alpha) : '0');
  if (width) st(o.t, 'stroke-width', `${f3(width)}px`);
};
const hline = (l, x0, x1, alpha = 1) => {        // a horizontal line drawn between x0 and x1 (nothing if they meet)
  at(l, 'x1', f2(x0)); at(l, 'x2', f2(Math.max(x0, x1))); st(l, 'opacity', x1 - x0 > 0.4 && alpha > 0.001 ? f3(alpha) : '0');
};
const vline = (l, y0, y1, alpha = 1) => { at(l, 'y1', f2(y0)); at(l, 'y2', f2(y1)); st(l, 'opacity', Math.abs(y1 - y0) > 0.4 && alpha > 0.001 ? f3(alpha) : '0'); };
const plain = (w, o = 1) => { w.style.transform = 'none'; w.style.opacity = o; };

// ---- 01 Drafting: guides, a pen, courses and a red line ------------------------------------------------------------
const drafting = {
  layout(G) {
    const fs = G.fs, v = G.v;
    // pencil guides through the ascenders, the x-height and the baseline of the first two lines, and ticks at each verb
    this.gg = sv('g', { class: 'hv-guides' }, svg); this.guides = []; this.ticks = [];
    G.lines.slice(0, 2).forEach((L, i) => {
      const x0 = Math.max(L.x0 - 0.45 * fs, 10 - G.left), x1 = Math.min(L.x1 + 0.45 * fs, innerWidth - 10 - G.left);
      [L.base - G.asc, L.base - G.xh, L.base].forEach((y, j) => this.guides.push({ l: sv('line', { class: 'hv-hair', y1: f2(y), y2: f2(y), x1: f2(x0), x2: f2(x0) }, this.gg), x0, x1, t0: i * 0.14 + j * 0.07 }));
    });
    [['design', 0.24], ['build', 0.78], ['run', 1.28]].forEach(([k, t0]) => {
      const w = v[k], y0 = w.base - G.asc - 0.14 * fs, y1 = w.base + 0.14 * fs;
      for (const x of [w.x, w.x + w.w]) this.ticks.push({ l: sv('line', { class: 'hv-hair', x1: f2(x), x2: f2(x), y1: f2(y0), y2: f2(y0) }, this.gg), y0, y1, t0 });
    });
    // design: the pen's outline, letter by letter
    this.pen = glyphs(v.design, 'hv-pen');
    // build: five courses, each a copy of the word cut to one band, laid from the left and the right in turn
    const b = v.build, top = b.base - G.asc - 0.05 * fs, bot = b.base + 0.03 * fs, N = 5, y0 = G.top;
    const snap = (y) => Math.round(y0 + y) - y0;                         // band edges on whole screen pixels, so no seams show
    this.courses = [];
    for (let c = 0; c < N; c++) {
      const yb = c === 0 ? b.y + b.h + fs : snap(bot - (bot - top) * c / N), yt = c === N - 1 ? b.y - fs : snap(bot - (bot - top) * (c + 1) / N);
      const e = document.createElement('span'); e.className = 'hv-clone'; e.textContent = V.build.textContent;
      e.style.left = `${f2(b.x)}px`; e.style.top = `${f2(b.y)}px`; e.style.height = `${f2(b.h)}px`;   // the word's own box (with its room below), so the bands meet
      e.style.clipPath = `inset(${f2(yt - b.y)}px -0.6em ${f2(b.y + b.h - yb)}px -0.6em)`;
      layer.append(e); this.courses.push({ e, dir: c % 2 ? 1 : -1, t0: 0.84 + c * 0.1 });
    }
    // run: the red pen line under "run", then under "wild places."
    this.ra = sv('line', { class: 'hv-red', y1: f2(v.run.base + 0.13 * fs), y2: f2(v.run.base + 0.13 * fs) }, svg);
    this.rb = G.em ? sv('line', { class: 'hv-red', y1: f2(G.em.base + 0.27 * fs), y2: f2(G.em.base + 0.27 * fs) }, svg) : null;
    st(this.ra, 'stroke-width', `${f2(G.sw * 1.7)}px`); if (this.rb) st(this.rb, 'stroke-width', `${f2(G.sw * 1.7)}px`);
  },
  frame(u) {
    const fs = G.fs, v = G.v;
    // the guides draw, then lift away once the words are made
    this.guides.forEach((g) => hline(g.l, g.x0, g.x0 + (g.x1 - g.x0) * eio((u - g.t0) / 0.62)));
    this.ticks.forEach((t) => vline(t.l, t.y0, t.y0 + (t.y1 - t.y0) * eio((u - t.t0) / 0.32)));
    const lift = ss(2.55, 3.1, u); st(this.gg, 'opacity', f3(1 - lift)); st(this.gg, 'transform', `translateY(${f2(-7 * lift)}px)`);
    // design: the pen traces each letter, the ink washes in behind it and the outline goes
    const d = v.design, e = -0.4 * fs + (d.w + 0.8 * fs) * eio((u - 0.62) / 0.85);
    this.pen.forEach((o, k) => trace(o, eio((u - 0.3 - 0.075 * k) / 0.6), 1 - clamp((e - 0.3 * fs - (o.g.x + o.g.w - d.x)) / (0.35 * fs)), G.sw));
    plain(d.e, u < 0.62 ? 0 : 1); mask(d.e, e - 0.3 * fs >= d.w + 0.05 * fs ? '' : sweep(e, 0.3 * fs));
    // build: the courses come in from alternate sides, bottom first; once all are down the word itself takes over
    const done = u >= this.courses[this.courses.length - 1].t0 + 0.55;
    this.courses.forEach((c) => {
      const p = out4((u - c.t0) / 0.55);
      st(c.e, 'opacity', done ? '0' : f3(clamp(p * 2.4))); st(c.e, 'transform', `translateX(${f3((1 - p) * c.dir * 0.28)}em)`);
    });
    plain(v.build.e, done ? 1 : 0); mask(v.build.e, '');
    // run: the red line writes the word, runs on off its end, and picks up under "wild places."
    const r = v.run, over = 0.08 * fs, ext = 0.75 * fs;
    const ha = (r.w + over) * eio((u - 1.35) / 0.45) + (ext - over) * eio((u - 1.88) / 0.5), ta = (r.w + ext) * eio((u - 1.98) / 0.5);
    hline(this.ra, r.x + ta, r.x + ha);
    plain(r.e, u < 1.35 ? 0 : 1); mask(r.e, ha >= r.w + over - 0.5 ? '' : sweep(ha - 0.03 * fs, 0.24 * fs));
    if (this.rb) {
      const E = G.em, len = E.w + 0.1 * fs, hb = len * eio((u - 2.05) / 0.75), tb = len * eio((u - 2.6) / 0.5), x0 = E.x - 0.04 * fs;
      hline(this.rb, x0 + tb, x0 + hb);
      mask(em, hb >= len - 0.5 ? '' : sweep(hb - 0.07 * fs, 0.3 * fs)); em.style.filter = '';
    }
  },
};

// ---- 02 Blueprint: the headline drawn first, then built verb by verb -----------------------------------------------
const blueprint = {
  layout(G) {
    const fs = G.fs, v = G.v;
    const defs = sv('defs', {}, svg);
    const hat = sv('pattern', { id: 'hv-hatch', width: '5', height: '5', patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    sv('line', { x1: '0', y1: '-1', x2: '0', y2: '6', stroke: 'currentColor', 'stroke-width': f2(clamp(fs / 70, 0.9, 1.6)) }, hat);
    const clip = sv('clipPath', { id: 'hv-bclip' }, defs);
    v.build.g.forEach((g) => { sv('text', { x: f2(g.x), y: f2(v.build.base), class: 'hv-solid' }, clip).textContent = g.c; });
    // pale baselines under each line, like the drawings' own guide lines
    this.base = G.lines.map((L, i) => ({ l: sv('line', { class: 'hv-hair', y1: f2(L.base), y2: f2(L.base) }, svg), x0: L.x0 - 0.3 * fs, x1: L.x1 + 0.3 * fs, t0: 0.05 + i * 0.12 }));
    // every word as a hairline outline; reading order sets the stagger
    this.words = G.words.concat(G.em ? [G.em] : []).map((wd, k) => ({ wd, k, gl: glyphs(wd, 'hv-bp') }));
    this.byEl = new Map(this.words.map((w) => [w.wd.e, w]));
    // design: a red dimension over the word (extension lines, the line, two ticks)
    const d = v.design, y = d.base - G.asc - 0.2 * fs, xa = d.g[0].x + 0.03 * fs, xb = d.g[Math.max(0, d.g.length - 2)].x + d.g[Math.max(0, d.g.length - 2)].w - 0.03 * fs, tk = 0.055 * fs;
    this.dim = { y, xa, xb, y0: d.base - G.asc - 0.07 * fs, y1: y - 0.07 * fs, tk,
      ea: sv('line', { class: 'hv-red hv-thin', x1: f2(xa), x2: f2(xa) }, svg), eb: sv('line', { class: 'hv-red hv-thin', x1: f2(xb), x2: f2(xb) }, svg),
      ln: sv('line', { class: 'hv-red hv-thin', y1: f2(y), y2: f2(y) }, svg),
      ta: sv('line', { class: 'hv-red hv-tick', x1: f2(xa - tk), y1: f2(y + tk), x2: f2(xa + tk), y2: f2(y - tk) }, svg),
      tb: sv('line', { class: 'hv-red hv-tick', x1: f2(xb - tk), y1: f2(y + tk), x2: f2(xb + tk), y2: f2(y - tk) }, svg) };
    // build: the hatched band behind the scan, cut to the letters, and the scan line
    const b = v.build;
    this.hatch = sv('rect', { y: f2(b.base - G.asc - 0.1 * fs), height: f2(G.asc + 0.2 * fs), fill: 'url(#hv-hatch)', 'clip-path': 'url(#hv-bclip)', class: 'hv-hatch' }, svg);
    this.scan = sv('line', { class: 'hv-scan', y1: f2(b.base - G.asc - 0.16 * fs), y2: f2(b.base + 0.14 * fs) }, svg);
    // run: warm red letters, and the red underline that switches on
    this.warm = v.run.g.map((g) => { const t = sv('text', { x: f2(g.x), y: f2(v.run.base), class: 'hv-fillred' }, svg); t.textContent = g.c; return t; });
    this.ul = sv('line', { class: 'hv-red', y1: f2(v.run.base + 0.13 * fs), y2: f2(v.run.base + 0.13 * fs) }, svg);
    st(this.ul, 'stroke-width', `${f2(G.sw * 1.7)}px`);
  },
  frame(u) {
    const fs = G.fs, v = G.v, pale = 0.42, hair = G.sw * 0.72;
    this.base.forEach((b) => hline(b.l, b.x0, b.x0 + (b.x1 - b.x0) * eio((u - b.t0) / 0.7), 1 - ss(2.5, 3.0, u)));
    // when each word is inked (plain words in reading order after the verbs; "wild places." sweeps in red)
    const plainAt = { 0: 2.1, 3: 2.18, 5: 2.26, 6: 2.34 };
    const E = G.em, ee = E ? -0.3 * fs + (E.w + 0.6 * fs) * eio((u - 2.3) / 0.65) : 0;
    // design: sharpens from the pale drawing into a crisp outline, and stays drawn
    const sharp = eio((u - 0.95) / 0.4);
    // build: the scan
    const b = v.build, band = 0.3 * fs, bp = eio((u - 1.3) / 0.6), edge = b.x - 0.05 * fs + bp * (b.w + band + 0.1 * fs);
    this.words.forEach(({ wd, k, gl }) => {
      gl.forEach((o, j) => {
        const p = eio((u - 0.05 - 0.06 * k - 0.014 * j) / 0.7);
        let a = pale, w = hair;
        if (wd === v.design) { a = pale + (1 - pale) * sharp; w = hair + (G.sw - hair) * sharp; }
        else if (wd === b) a = pale * (1 - clamp((edge - band - (o.g.x + o.g.w)) / (0.2 * fs)));
        else if (wd === v.run) a = pale * (1 - ss(1.82, 2.0, u));
        else if (wd === E) a = pale * (1 - clamp((ee - 0.3 * fs - (o.g.x + o.g.w - E.x)) / (0.3 * fs)));
        else a = pale * (1 - ss(plainAt[k], plainAt[k] + 0.45, u));
        trace(o, p, a, w);
      });
    });
    // the words themselves: hidden until they're inked (design never: it stays an outline)
    ws.forEach((w, k) => { mask(w, ''); if (w === V.design || w === V.build || w === V.run) return; plain(w, ss(plainAt[k], plainAt[k] + 0.45, u)); });
    plain(V.design, 0);
    const D = this.dim, ext = eio((u - 1.0) / 0.3), dl = eio((u - 1.15) / 0.4), mid = (D.xa + D.xb) / 2;
    vline(D.ea, D.y0, D.y0 + (D.y1 - D.y0) * ext); vline(D.eb, D.y0, D.y0 + (D.y1 - D.y0) * ext);
    hline(D.ln, mid - (mid - D.xa + 0.05 * fs) * dl, mid + (D.xb - mid + 0.05 * fs) * dl);
    const tk = out3((u - 1.45) / 0.25); st(D.ta, 'opacity', f3(tk)); st(D.tb, 'opacity', f3(tk));
    // build: solid behind the hatching, the hatching behind the scan line
    plain(V.build, u < 1.3 ? 0 : 1);
    V.build.style.clipPath = bp >= 1 ? '' : `inset(-0.4em ${f2(clamp(b.x + b.w - (edge - band), 0, b.w + fs))}px -0.4em -0.4em)`;
    const hx = Math.max(b.x - 0.1 * fs, edge - band), hw = Math.min(edge, b.x + b.w + 0.1 * fs) - hx;
    at(this.hatch, 'x', f2(hx)); at(this.hatch, 'width', f2(Math.max(0, hw))); st(this.hatch, 'opacity', bp > 0 && bp < 1 ? '1' : '0');
    at(this.scan, 'x1', f2(edge)); at(this.scan, 'x2', f2(edge)); st(this.scan, 'opacity', f3(ss(0, 0.06, bp) * (1 - ss(0.9, 1, bp))));
    // run: switches on, warm red first, then ink as the red underline lights under it
    const warm = ss(1.8, 2.0, u) * (1 - ss(2.08, 2.45, u));
    this.warm.forEach((t) => st(t, 'opacity', f3(warm)));
    plain(V.run, ss(2.02, 2.38, u));
    hline(this.ul, v.run.x, v.run.x + v.run.w * eio((u - 2.02) / 0.38));
    // wild places.: a red sweep, after the rest
    if (E) { mask(em, ee - 0.3 * fs >= E.w + 0.05 * fs ? '' : sweep(ee, 0.3 * fs)); em.style.filter = ''; }
  },
};

// ---- 03 Pressed: the Ink set capitals, pressed, lowered and ruled --------------------------------------------------
const pressed = {
  setup() {
    const t = V.design.textContent;
    V.design.innerHTML = `<span class="hv-h">${t}</span><span class="hv-l" aria-hidden="true">${t}</span><span class="hv-o" aria-hidden="true">${t}</span>`;
    for (const k of ['build', 'run']) V[k].innerHTML = [...V[k].textContent].map((c) => `<span class="hv-c">${c}</span>`).join('');
    V.design.setAttribute('aria-label', t);
  },
  layout(G) {
    // the light layer, as Ink set does it: Barlow Condensed has no weight axis, so each light letter is placed on the
    // centre of the heavy letter it stands for (measured from the laid-out heavy word, so the kerning stays)
    const h = V.design.querySelector('.hv-h'), l = V.design.querySelector('.hv-l'), t = h.firstChild, keep = V.design.style.transform;
    V.design.style.transform = 'none';
    const wr = V.design.getBoundingClientRect(), rng = document.createRange(); let html = '';
    for (let i = 0; i < t.length; i++) {
      rng.setStart(t, i); rng.setEnd(t, i + 1); const c = rng.getBoundingClientRect();
      if (c.width) html += `<span style="left:${f2(c.left + c.width / 2 - wr.left)}px">${t.data[i]}</span>`;
    }
    l.innerHTML = html; V.design.style.transform = keep;
    this.o = V.design.querySelector('.hv-o'); this.l = l; this.h = h;
    this.bl = [...V.build.querySelectorAll('.hv-c')]; this.rl = [...V.run.querySelectorAll('.hv-c')];
    const r = G.v.run;
    this.rule = document.createElement('i'); this.rule.className = 'hv-rule';
    Object.assign(this.rule.style, { left: `${f2(r.x + 0.02 * G.fs)}px`, top: `${f2(r.base + 0.11 * G.fs)}px`, width: `${f2(r.w - 0.04 * G.fs)}px`, height: `${f2(G.sw * 1.7)}px` });
    layer.append(this.rule);
  },
  frame(u) {
    // DESIGN,: an outline pressed into the paper, then it inks up, light first, then heavy
    const p = out4((u - 0.3) / 0.6), a = clamp(p * 2.2);
    V.design.style.transform = `translateY(${f3((1 - p) * -0.09)}em) scale(${f3(1 + (1 - p) * 0.05)})`; V.design.style.opacity = a > 0 ? 1 : 0; mask(V.design, '');
    st(this.o, 'opacity', f3(a * (1 - ss(0.98, 1.22, u))));
    st(this.l, 'opacity', f3(ss(0.66, 0.92, u) * (1 - ss(1.22, 1.34, u))));   // the heavy word thickens over the light one, then the light goes
    st(this.h, 'opacity', f3(ss(0.98, 1.24, u)));
    // BUILD: each letter lowered into place, left to right, slowing as it lands
    plain(V.build, 1); mask(V.build, '');
    this.bl.forEach((c, i) => { const q = out4((u - 0.78 - 0.11 * i) / 0.7); st(c, 'transform', `translateY(${f3((1 - q) * -0.62)}em)`); st(c, 'opacity', f3(clamp(q * 2.6))); });
    // RUN: the red rule runs out from the left and the letters follow it in; the rule stays
    plain(V.run, 1); mask(V.run, '');
    st(this.rule, 'transform', `scaleX(${f3(eio((u - 1.28) / 0.75))})`);
    this.rl.forEach((c, i) => { const q = out4((u - 1.36 - 0.13 * i) / 0.5); st(c, 'transform', `translateX(${f3((1 - q) * -0.32)}em)`); st(c, 'opacity', f3(clamp(q * 2.4))); });
  },
};

const O = { drafting, blueprint, pressed }[KEY] || null;

// ---- the clock and the loop ----------------------------------------------------------------------------------------
// Live, T is main.js's page clock: the hero timeline is set to min(T, its length) every frame, so while it runs it
// tells us T exactly; from then on T counts on from the same frame timestamps.
let tl = null, T0 = null;
function pageT(now) {
  if (!tl) { const k = window.gsap && gsap.getTweensOf(document.querySelector('.hero .kick')); tl = k && k.length ? k[0].parent : null; if (!tl) return 99; }
  if (T0 === null) {
    const t = tl.time(), d = tl.duration();
    if (t > 0 && t < d) T0 = now - t * 1000; else return t >= d ? 99 : 0;   // ?p= (the page opened mid-story): the end state
  }
  return (now - T0) / 1000;
}
function tick(T) {
  if (!cssOK) return;
  if (dirty) measure();
  const u = STILL ? 99 : T - T_TEXT();
  O.frame(u);
  _dbg.hv = { T, u };
}
function setup() {
  h1 = document.querySelector('.hero h1');
  ws = [...h1.querySelectorAll('.w')];
  const find = (t) => ws.find((w) => w.textContent.trim() === t);
  V = { design: find('dessinons,'), build: find('bâtissons'), run: find('ouvrons') };
  em = h1.querySelector('em');
  if (!V.design || !V.build || !V.run) return false;
  document.body.classList.add('hv', `hv-${KEY}`);
  for (const k in V) { V[k].classList.add('hv-v', `hv-${k}`); V[k].parentElement.classList.add('hv-m'); }
  layer = document.createElement('div'); layer.className = 'hv-layer'; layer.setAttribute('aria-hidden', 'true');
  svg = sv('svg', { class: 'hv-svg' }); layer.append(svg); h1.append(layer);
  if (O.setup) O.setup();
  new ResizeObserver(() => { dirty = true; }).observe(h1);
  addEventListener('resize', () => { dirty = true; });
  return true;
}
function mount() {
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/hv-options.css';
  css.onload = () => { cssOK = true; dirty = true; }; document.head.append(css);
  // after main.js and open-options.js: open-options splits the words in its mount, and main.js's loop is queued first
  if (SHOOT) {
    // ?shoot: catch __frame as main.js sets it, so even the first still is ours
    let inner = null, ok = null;
    const wrapped = (T, s) => { const r = inner(T, s); if (ok === null && window.lsk_ready) ok = setup(); if (ok) tick(T); return r; };
    Object.defineProperty(window, '__frame', { configurable: true, get: () => inner && wrapped,
      set: (f) => { if (!inner) inner = f; else Object.defineProperty(window, '__frame', { value: f, writable: true, configurable: true }); } });   // a later wrapper (hl-options) wraps ours
    return;
  }
  const start = () => {
    if (!window.lsk_ready || !window.lsk_frame) { setTimeout(start, 40); return; }
    if (!setup()) return;
    const loop = (now) => { tick(pageT(now)); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  };
  start();
}
if (KEY) mount();

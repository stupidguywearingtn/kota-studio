// The headlines with weight (Sam, round nineteen: "I think it lacks, and maybe we can find a way to have some kind of
// weight to the headline... Make sure there's some depth to the headline, some weight."). Three options were built for
// the story captions over the 3D (#cap) and the end card (#endcard). Sam picked Ink set and asked for it on every
// section too (round twenty: "I was also referring to the titles of each section... Right now they feel too linear,
// too thin. I like Ink set, so adapt it to the sections of the page"). Ink set is the default now.
//   (default)  Ink set: the key line in the sheet titles' own face (Barlow Condensed SemiBold, caps), the lead stays
//              Barlow Light. The words are set one by one, pressed into place; the key words land light and ink up to
//              their weight, then a red rule draws under the key line. Story captions, walk captions (.inside-cap),
//              the end card and every section headline under the story (About, The cabins, the 50's plan, Stays,
//              Build with us, Le carnet, the last call)
//   ?hl=now    the headlines as they were (this file does nothing and loads nothing)
//   ?hl=pair   Weighted pair (captions and end card only): the lead Barlow Light, the key line Barlow SemiBold; each
//              line rises out of its own mask, the second a beat later; the kicker tracks in from wide
//   ?hl=scale  Big word (captions and end card only): the key words in a large italic serif (Newsreader), the lead
//              small; the big word settles in from a larger scale, the small lines follow it in
// The captions' text and opacity are written every frame by main.js and sections.js; this file watches both once per
// frame after them. Section headlines play when they scroll into view and again each time they come back. Under ?shoot
// everything runs on the page clock T inside __frame, so stills are exact. Transforms and opacity only.
// r16, package 05 (Sam approved it on 2 Dec, "layout items"): the titles get a rhythm. Every section title was the same
// couplet, a light line then a red caps line, and the judges read eight of those in a row as a template. Now the
// couplet stays where it earns it (the end card, Stays, the last call) and five titles are set another way with the
// same two faces and the same reveal (RHYTHM below). The words don't change. ?tt=now brings back the couplet everywhere.
const QS = new URLSearchParams('');
const OPTS = ['pair', 'scale', 'ink'];
export const KEY = QS.get('hl') === 'now' ? null : OPTS.includes(QS.get('hl')) ? QS.get('hl') : 'ink';   // Sam's pick, round nineteen
export const on = !!KEY;
const SHOOT = QS.has('shoot');
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;

// the fonts each option adds, loaded only when it is on
const FONTS = {
  pair: 'family=Barlow:wght@600',
  scale: 'family=Newsreader:ital,opsz,wght@1,6..72,500',
  ink: '',                                           // Barlow Condensed 400 and 600 are already on the page
};
const PRELOAD = { pair: ['600 40px Barlow'], scale: ['italic 500 80px Newsreader'], ink: ['600 40px "Barlow Condensed"', '400 40px "Barlow Condensed"'] };

// every caption as [lead, key line, the big word if it is shorter than the key line, the big word's lead on lines]
const SPLIT = {
  'L’élévation se dresse.': ['L’élévation', 'se dresse.'],
  'La coupe pivote vers l’avant.': ['La coupe', 'pivote vers l’avant.'],
  'Là où trois plans s’accordent, il y a une cabane.': ['Là où trois plans s’accordent,', 'il y a une cabane.', 'une cabane.'],
  'Mélèze brûlé, acier noir, épicéa dedans.': ['Mélèze brûlé, acier noir,', 'épicéa dedans.'],
  'Pour un groupe de huit.': ['Pour un groupe', 'de huit.', 'huit.'],
  'Pour une ou deux personnes.': ['Pour une', 'ou deux personnes.', 'deux personnes.'],
  'Pour une famille de quatre.': ['Pour une famille', 'de quatre.', 'quatre.'],
  'Puis tout se replie à plat.': ['Puis tout', 'se replie à plat.', 'à plat.'],
  'Séjournez-y, ou faites-la construire.': ['Séjournez-y,', 'ou faites-la construire.', 'construire.', ['Séjournez-y,', 'ou faites-la']],
  // the walk through the Lisière 50 (sections.js)
  'Deux marches, et l’on est sous le toit.': ['Deux marches,', 'et l’on est sous le toit.'],
  'Une pièce sous un toit pentu.': ['Une pièce', 'sous un toit pentu.'],
  'Le lit fait face aux arbres.': ['Le lit', 'fait face aux arbres.'],
  'Une douche à l’italienne derrière le verre.': ['Une douche à l’italienne', 'derrière le verre.'],
  'Cuisiner, manger, regarder les arbres.': ['Cuisiner, manger,', 'regarder les arbres.'],
  'Par l’échelle, sous le faîtage.': ['Par l’échelle,', 'sous le faîtage.'],
};
function split(raw) {
  let [lead, key, big, bigLead] = SPLIT[raw] || (() => {
    const i = raw.lastIndexOf(', ');
    if (i > 0) return [raw.slice(0, i + 1), raw.slice(i + 2)];
    const w = raw.split(' '), n = w.length > 3 ? 2 : 1;
    return [w.slice(0, -n).join(' '), w.slice(-n).join(' ')];
  })();
  big = big || key;
  if (!bigLead) { const l = raw.slice(0, raw.length - big.length).trim(); bigLead = l ? [l] : []; }
  return { lead, key, big, bigLead };
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ln = (inner, cls = '') => `<span class="hl-ln ${cls}"><span class="hl-in">${inner}</span></span>`;
const word = (w, key) => `<span class="hl-w${key ? ' is-key' : ''}"><span class="hl-b">${esc(w)}</span></span>`;
const words = (s, key) => s.split(/\s+/).filter(Boolean).map((w) => word(w, key)).join(' ');
const letters = (s) => [...s].map((c) => (c === ' ' ? ' ' : `<span class="hl-c">${esc(c)}</span>`)).join('');
// the key line: its words, and the rule under its last line (a key that keeps a line break of its own rules only its last)
const keyBox = (segs, tag, cls, brs = []) => `<${tag} class="hl-key ${cls}">${segs.slice(0, -1).map((g, i) => words(g, true) + ' ' + (brs[i] || '<br>')).join('')}<span class="hl-kl">${words(segs[segs.length - 1], true)}<i class="hl-rule" aria-hidden="true"></i></span></${tag}>`;

// the captions, set three ways
const SET = {
  pair: (p) => (p.lead ? ln(esc(p.lead), 'hl-lead') : '') + ln(esc(p.key), 'hl-key'),
  scale: (p) => `<span class="hl-lead">${p.bigLead.map((l) => ln(esc(l))).join('')}</span>` + ln(esc(p.big), 'hl-key'),
  ink: (p) => (p.lead ? `<span class="hl-ln hl-lead">${words(p.lead)}</span>` : '') + keyBox([p.key], 'span', 'hl-ln'),
};

// a section headline in Ink set, from its own markup: the light lead keeps its line breaks (the <br>s and their
// classes), the red <em> becomes the key line and stays an <em>, so each section's own colour for it still applies
function setHead(h) {
  const em = h.querySelector('em'); if (!em) return false;
  const shown = getComputedStyle(em).display === 'inline' ? 'is-inline' : 'is-block';
  let before = '', after = '', past = false;
  const walk = (n) => {
    for (const c of n.childNodes) {
      if (c === em) { past = true; continue; }
      if (c.nodeType === 3) { const t = c.data.replace(/\s+/g, ' '); const html = t.split(' ').map((w) => (w ? word(w) : '')).join(' '); if (past) after += html; else before += html; }
      else if (c.nodeName === 'BR') { const b = `<br${c.className ? ` class="${c.className}"` : ''}>`; if (past) after += b; else before += b; }
      else if (c.nodeType === 1 && !c.classList.contains('la-pen')) walk(c);    // the last call's masks: their words, not their wrappers
    }
  };
  const raw = h.textContent.replace(/\s+/g, ' ').trim();
  walk(h);
  const segs = [''], brs = [];   // the key, split at its own line breaks
  for (const c of em.childNodes) { if (c.nodeName === 'BR') { brs.push(`<br${c.className ? ` class="${c.className}"` : ''}>`); segs.push(''); } else segs[segs.length - 1] += ' ' + c.textContent; }
  h.innerHTML = `${before} ${keyBox(segs.map((g) => g.replace(/\s+/g, ' ').trim()), 'em', shown, brs)}${after}`;
  h.classList.add('hl-head'); h.setAttribute('aria-label', raw);
  return segs.length;
}
// ---- r16, package 05: the titles' rhythm --------------------------------------------------------------------------
// In page order: the end card keeps the couplet (the story hands over to the offer), About picks one word out of a
// light line, The cabins leads with the red caps and lets the light line follow, the 50's plan is set like a sheet
// title (all caps, ink, no red), Stays keeps its couplet, Build starts each line on its red verb (the two steps of the
// configurator under it), Le carnet is one quiet light line (the handwriting below does the talking), and the
// last call keeps its couplet and its rule. Each one only applies when the title still reads exactly as written here,
// so a title someone rewords falls back to the couplet instead of breaking.
export const TT = QS.get('tt') !== 'now';
const RHYTHM = [
  { q: '#about', text: 'Chaque cabane, dessinée, bâtie et tenue par nous.', html: 'Chaque cabane,<br class="ab-br"> dessinée, bâtie<br class="ab-br"> et <em>tenue</em> par nous.', cls: 'tt-word' },
  { q: '#cabins', text: 'Trois tailles. Une seule façon de bâtir.', html: '<em>Trois tailles.</em> Une seule façon de bâtir.', cls: 'tt-lead', block: true },
  { q: '.plan50', text: '50 m², pièce par pièce.', html: '<em>50 m², pièce par pièce.</em>', cls: 'tt-sheet' },
  { q: '#build', text: 'Choisissez une cabane. Ajoutez l’essentiel.', html: '<em>Choisissez</em> une cabane.<br> <em>Ajoutez</em> l’essentiel.', cls: 'tt-steps' },
  { q: '#voices .tb-head', text: 'Un carnet sur la table, pour bien s’installer.', html: 'Un carnet sur la table, <em>pour bien s’installer.</em>', cls: 'tt-book', block: true },
  { q: '#voices', text: 'Un carnet sur la table, pour bien s’installer.', html: 'Un carnet sur la table, pour bien s’installer.', cls: 'tt-quiet' },
];
const norm = (s) => s.replace(/\s+/g, ' ').trim();
// a title set from its RHYTHM entry: light words, the red (or ink) key words in their <em>s, the line breaks as given.
// No rule under any of them (only the last call keeps one). Returns false when the title isn't one of these
function compose(h) {
  const raw = norm(h.textContent), c = RHYTHM.find((r) => h.closest(r.q) && r.text === raw); if (!c) return false;
  const tpl = document.createElement('div'); tpl.innerHTML = c.html;
  let html = '';
  for (const n of tpl.childNodes) {
    if (n.nodeType === 3) html += n.data.replace(/\s+/g, ' ').split(' ').map((w) => (w ? word(w) : '')).join(' ');
    else if (n.nodeName === 'BR') html += `<br${n.className ? ` class="${n.className}"` : ''}>`;
    else if (n.nodeName === 'EM') html += `<em class="hl-key ${c.block ? 'is-block' : 'is-inline'}"><span class="hl-kl">${words(norm(n.textContent), true)}</span></em>`;
  }
  h.innerHTML = html;
  h.classList.add('hl-head', 'tt-c', c.cls); h.setAttribute('aria-label', raw);
  h.querySelectorAll('.hl-w').forEach((w) => { if (w.textContent.includes('m²')) w.classList.add('tt-u'); });   // caps would make it M²
  return 99;   // set by hand: the key never steps down
}

// the key in caps runs longer than the light words it replaced: where it would wrap onto more lines than its own line
// breaks ask for, it steps down (never under 0.9 of the lead's size). After the fonts load, and again on a resize
function fit(h) {
  const key = h.head.querySelector('.hl-key'), kl = key && key.querySelector('.hl-kl'); if (!kl) return;
  const ws = [...key.querySelectorAll('.hl-w')], brs = [...key.querySelectorAll(':scope > br')];
  // where the page hides the key's own line breaks (Stays on a phone), the key is one piece and its rule runs under all of it
  key.classList.toggle('is-one', brs.length > 0 && brs.every((x) => getComputedStyle(x).display === 'none'));
  const lines = () => new Set(ws.map((w) => `${w.offsetParent === kl ? 'k' : 'o'}${Math.round(w.offsetTop / 6)}`)).size;
  h.head.style.removeProperty('--hk');
  let k = parseFloat(getComputedStyle(key).fontSize) / parseFloat(getComputedStyle(h.head).fontSize);
  while (lines() > h.lines && k > 0.92) { k -= 0.03; h.head.style.setProperty('--hk', `${k.toFixed(2)}em`); }
}

// ---- the entrances --------------------------------------------------------------------------------------------
const EXPO = 'cubic-bezier(.16, 1, .3, 1)', QUART = 'cubic-bezier(.25, 1, .5, 1)', OUT3 = 'cubic-bezier(.33, 1, .68, 1)', SETTLE = 'cubic-bezier(.2, .9, .25, 1)', INOUT = 'cubic-bezier(.65, 0, .35, 1)';
const go = (el, kf, delay, duration, easing, extra) => el.animate(kf, { delay, duration, easing, fill: 'both', ...extra });
const rise = (el, delay, d = 14, dur = 900) => go(el, [{ opacity: 0, transform: `translateY(${d}px)` }, { opacity: 1, transform: 'none' }], delay, dur, QUART);
// The light state of each key word: Barlow Condensed has no weight axis, so the light word is its own layer, one
// letter at a time, each centred on the heavy letter it stands for (measured from the laid-out heavy word, so the
// kerning stays). The heavy word then fades in over it, its strokes thickening round the light ones, and the light
// layer goes once the heavy one covers it. No two copies of the word side by side.
function inkLayer(w) {
  const old = w.querySelector('.hl-a'); if (old) old.remove();
  const b = w.querySelector('.hl-b'), t = b && b.firstChild;
  if (!t || t.nodeType !== 3 || !document.fonts.check('600 20px "Barlow Condensed"') || !document.fonts.check('400 20px "Barlow Condensed"')) return null;
  const wr = w.getBoundingClientRect(); if (!wr.width) return null;
  const r = document.createRange(); let html = '';
  for (let i = 0; i < t.length; i++) {
    r.setStart(t, i); r.setEnd(t, i + 1); const c = r.getBoundingClientRect();
    if (c.width) html += `<span style="left:${(c.left + c.width / 2 - wr.left).toFixed(2)}px">${esc(t.data[i])}</span>`;
  }
  const a = document.createElement('span'); a.className = 'hl-a'; a.setAttribute('aria-hidden', 'true'); a.innerHTML = html;
  w.prepend(a); return a;
}
// set one word at a time: each is pressed into place, the key words ink up, then the rule draws under the key line
function inkWords(root, d, gap = [115, 170]) {
  const A = [], ws = [...root.querySelectorAll('.hl-w')];
  const lights = ws.map((w) => (w.classList.contains('is-key') ? inkLayer(w) : null));   // measured before anything moves
  ws.forEach((w, i) => {
    A.push(go(w, [{ opacity: 0, transform: 'translateY(-.3em) scale(1.06)' }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: 'none' }], d, 640, SETTLE));
    const a = lights[i];
    if (a) {
      A.push(go(w.querySelector('.hl-b'), [{ opacity: 0 }, { opacity: 1 }], d + 300, 300, 'cubic-bezier(.3, 0, .2, 1)'));
      A.push(go(a, [{ opacity: 1 }, { opacity: 0 }], d + 560, 120, 'linear'));
    }
    d += gap[w.classList.contains('is-key') ? 1 : 0];
  });
  const rule = root.querySelector('.hl-rule');
  if (rule) A.push(go(rule, [{ transform: 'scaleX(0)' }, { transform: 'none' }], d + 420, 900, INOUT));
  return { A, d };
}
const SCORE = {
  // the kicker tracks in from wide, each line rises out of its mask on its own clock, the key line a beat later
  pair(b) {
    const A = [], cs = [...b.kick.querySelectorAll('.hl-c, i')];
    cs.forEach((c, i) => A.push(go(c, [{ opacity: 0, transform: `translateX(${(i * 0.46).toFixed(2)}em)` }, { opacity: 1, offset: 0.22 }, { opacity: 1, transform: 'none' }], 0, 1700, OUT3)));
    if (b.box === 'cap') A.push(go(b.kick, [{ transform: 'scaleX(0)' }, { transform: 'none' }], 150, 1100, EXPO, { pseudoElement: '::before' }));
    const ls = [...b.head.querySelectorAll('.hl-ln > .hl-in')];
    ls.forEach((l, i) => A.push(go(l, [{ transform: 'translateY(118%)' }, { transform: 'none' }], 140 + i * 260, 1250 + i * 150, EXPO)));
    A.push(rise(b.note, 760));
    return A;
  },
  // the big word settles in from a larger scale; the small lead, the kicker and the note follow it
  scale(b) {
    const A = [], key = b.head.querySelector('.hl-key .hl-in');
    A.push(go(key, [{ opacity: 0, transform: 'translateY(.06em) scale(1.24)' }, { opacity: 1, offset: 0.3 }, { opacity: 1, transform: 'none' }], 0, 2400, OUT3));
    [...b.head.querySelectorAll('.hl-lead .hl-in')].forEach((l, i) => A.push(rise(l, 650 + i * 140, 12, 1000)));
    A.push(rise(b.kick, 520, 8, 1000));
    A.push(rise(b.note, 1000));
    return A;
  },
  ink(b) {
    const { A, d } = inkWords(b.head, 160);
    A.push(go(b.kick, [{ opacity: 0 }, { opacity: 1 }], 0, 700, QUART));
    A.push(rise(b.note, d + 300));
    return A;
  },
};

// ---- the caption boxes: watched once a frame -------------------------------------------------------------------
const $ = (q) => document.querySelector(q);
const boxes = [], heads = [];
function build(b, raw) {
  const p = split(raw);
  b.raw = raw; b.head.innerHTML = SET[KEY](p); b.head.setAttribute('aria-label', raw);
  if (KEY === 'pair') {   // the kicker as letters (one wrapper, so the flex gap stays where it was)
    if (b.box !== 'end') { const sr = b.kick.querySelector('.hl-sr'), t = (sr || b.kick).textContent; b.kick.innerHTML = `<span class="hl-sr">${esc(t)}</span><span class="hl-kw" aria-hidden="true">${letters(t)}</span>`; }
    else if (!b.kick.querySelector('.hl-c')) b.kick.querySelectorAll('span').forEach((s) => { s.innerHTML = letters(s.textContent); });
  }
  b.sig = sigOf(b);
}
const sigOf = (b) => b.kick.textContent + '|' + b.head.textContent;
// the plain text main.js wrote, or the last one we set if main.js only changed the kicker
const raws = (b) => (b.box === 'end' || b.head.querySelector('.hl-ln') ? b.raw || '' : b.head.textContent.trim());
function seen(b) {
  if (b.sec && !b.sec.inView) return 0;                                    // the walk's caption, its section off screen
  const o = parseFloat(b.root.style.opacity) || 0;
  return b.root.style.visibility === 'hidden' || (b.hud && b.hud.classList.contains('gone')) ? 0 : o;
}
const kill = (b) => { b.anims.forEach((a) => a.cancel()); b.anims = []; const ls = b.head && b.head.querySelectorAll('.hl-a'); if (ls) ls.forEach((a) => a.remove()); if (b.kick) b.sig = sigOf(b); };
function tickBoxes(T) {
  for (const b of boxes) {
    if (sigOf(b) !== b.sig) { kill(b); build(b, raws(b)); b.state = 'idle'; }   // a new caption was written
    const o = seen(b);
    if (o <= 0.001) { if (b.state !== 'idle') { kill(b); b.state = 'idle'; } continue; }
    if (STILL) continue;                                                     // reduced motion: the type, no entrance
    if (b.state === 'idle') { b.anims = SCORE[KEY](b); b.anims.forEach((a) => a.pause()); b.state = 'held'; b.sig = sigOf(b); }   // the light layers are ours, not a new caption
    // the clock starts once the box is a third of the way in, so a slow scroll still sees the whole entrance
    if (b.state === 'held' && o >= 0.33) { b.state = 'run'; b.t0 = T; if (!SHOOT) b.anims.forEach((a) => a.play()); }
    if (SHOOT) b.anims.forEach((a) => { a.currentTime = b.state === 'run' ? Math.max(0, T - b.t0) * 1000 : 0; });
  }
}

// ---- the section headlines: armed (hidden) as they come on screen, played once past the line near the bottom,
// reset once they are off screen, so they play again each time they come back, from below or from above ----------
const LINE = 0.86;
function arm(h) { kill(h); if (STILL) return; h.anims = inkWords(h.head, 80, [90, 150]).A; h.anims.forEach((a) => a.pause()); h.state = 'held'; }
function play(h, T) { if (h.state !== 'held') return; h.state = 'run'; h.t0 = T; if (!SHOOT) h.anims.forEach((a) => a.play()); }
function tickHeads(T) {   // under ?shoot only: the same rules as the observers, read from the layout on the page clock
  const vh = innerHeight;
  for (const h of heads) {
    const r = h.head.getBoundingClientRect(), inView = r.bottom > 0 && r.top < vh, inLine = r.bottom > 0 && r.top < vh * LINE;
    if (!inView) { if (h.state !== 'idle') { kill(h); h.state = 'idle'; } continue; }
    if (h.state === 'idle') arm(h);
    if (inLine) play(h, T);
    h.anims.forEach((a) => { a.currentTime = h.state === 'run' ? Math.max(0, T - h.t0) * 1000 : 0; });
  }
}
let watchingHeads = false;
function watchHeads(entries = heads) {
  if (SHOOT || !entries.length) return;
  watchingHeads = true;
  const of = new Map(entries.map((h) => [h.head, h]));
  const out = new IntersectionObserver((es) => es.forEach((e) => {
    const h = of.get(e.target);
    if (!e.isIntersecting) { kill(h); h.state = 'idle'; h.inLine = false; return; }
    if (h.state === 'idle') { arm(h); if (h.inLine) play(h); }
  }));
  const line = new IntersectionObserver((es) => es.forEach((e) => {
    const h = of.get(e.target); h.inLine = e.isIntersecting;
    if (e.isIntersecting) { if (h.state === 'idle') arm(h); play(h); }
  }), { rootMargin: `0px 0px -${Math.round((1 - LINE) * 100)}% 0px` });
  entries.forEach((h) => { out.observe(h.head); line.observe(h.head); });
}
// codex: The table replaces the earlier guest heading after the other section titles have been set.
export function registerHeading(head) {
  if (KEY !== 'ink' || !head || head.classList.contains('hl-head')) return;
  const lines = (TT && compose(head)) || setHead(head);
  if (!lines) return;
  const entry = { head, anims: [], state: 'idle', lines };
  heads.push(entry);
  fit(entry);
  if (watchingHeads) watchHeads([entry]);
}
// Dec 3: a heading that sat on the screen under another section while its entrance played (the cabins' head, pinned
// under About as About lifts off it, js/cabins-options.js ABX) inks in again once it is uncovered
export function inkAgain(el) { const h = heads.find((x) => x.head === el); if (!h || SHOOT || STILL) return; arm(h); play(h); }
window.lsk_hlAgain = inkAgain;
const HEADS = ['#about .about-head h2', '#about h2', '#cabins .sec-head h2', '.plan50 .sched h3', '#stays .sec-head h2', '#build .sec-head h2', '#voices h2', '#get h2'];

function mount() {
  document.body.classList.add('hl', `hl-${KEY}`);
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/hl-options.css'; document.head.append(css);
  if (FONTS[KEY]) { const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = `https://fonts.googleapis.com/css2?${FONTS[KEY]}&display=swap`; f.onload = () => PRELOAD[KEY].forEach((q) => document.fonts.load(q)); document.head.append(f); }
  else PRELOAD[KEY].forEach((q) => document.fonts.load(q));
  const hud = $('.hud'), cap = $('#cap'), end = $('#endcard'), ins = $('#inside'), icap = $('.inside-cap');
  if (cap) boxes.push({ box: 'cap', root: cap, kick: cap.querySelector('.k'), head: cap.querySelector('h2'), note: cap.querySelector('.n'), hud, anims: [], state: 'idle', sig: null });
  if (icap && ins && KEY === 'ink') {                                      // the walk's captions: Ink set only (pair and scale stay as round nineteen left them)
    const sec = { inView: false };
    if (SHOOT) sec.check = () => { const r = ins.getBoundingClientRect(); sec.inView = r.bottom > 0 && r.top < innerHeight; };
    else new IntersectionObserver((es) => es.forEach((e) => { sec.inView = e.isIntersecting; })).observe(ins);
    boxes.push({ box: 'walk', root: icap, kick: icap.querySelector('.k'), head: icap.querySelector('h3'), note: icap.querySelector('.n'), sec, anims: [], state: 'idle', sig: null });
  }
  if (end) {
    const b = { box: 'end', root: end, kick: end.querySelector('.kick'), head: end.querySelector('h2'), note: end.querySelector('.hint'), hud, anims: [], state: 'idle' };
    b.raw = [...b.head.querySelectorAll('.ln')].map((l) => l.textContent.trim()).join(' ') || b.head.textContent.trim();
    build(b, b.raw); boxes.push(b);
  }
  if (KEY === 'ink') {
    const seenEl = new Set();
    if (TT) document.body.classList.add('tt');
    for (const q of HEADS) {
      const h = $(q), n = h && !seenEl.has(h) && ((TT && compose(h)) || setHead(h));
      if (!n) continue;
      seenEl.add(h); heads.push({ head: h, anims: [], state: 'idle', lines: n });
      // the name read out: the words with a space between them (the last call's line masks ran "stay," into "or")
      if (TT) h.setAttribute('aria-label', norm([...h.querySelectorAll('.hl-b')].map((b) => b.textContent).join(' ')));
    }
    const fitAll = () => heads.forEach(fit);
    Promise.all(['600 40px "Barlow Condensed"', '300 40px Barlow'].map((q) => document.fonts.load(q))).then(() => requestAnimationFrame(fitAll)); let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fitAll, 120); });
  }
  // after main.js: its loop is already queued once the page is ready, so this one runs after it in every frame
  const start = () => {
    if (!window.lsk_ready || !window.lsk_frame) { setTimeout(start, 40); return; }
    heads.forEach(fit);                                                     // the page has its final layout now
    if (SHOOT) {
      const f = window.lsk_frame;
      window.lsk_frame = (T, s) => { const r = f(T, s); boxes.forEach((b) => b.sec && b.sec.check && b.sec.check()); tickBoxes(T); tickHeads(T); return r; };
    } else { watchHeads(); const loop = (now) => { tickBoxes(now / 1000); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  };
  start();
}
if (KEY) mount();

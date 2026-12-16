// The end of the page, two rounds behind switches (Sam, Nov 23: "the testimonials are super generic, I give it a 2,
// three layouts; the footer and final call to action, three layouts, with an image that finishes strong on a parallax").
//   ?voices=one|guestbook|river   one quote at a time, big / postcards pinned on a board / two rows drifting past
//   ?get=dusk|window|postcard     a full-bleed image under the last line / the image in a window that opens /
//                                 the image beside two big choices, stay or build
// The image is a still from the 3D (the porch at dusk, the fire lit) until the Higgsfield image exists.
const QS = new URLSearchParams('');
// Sam's picks, round twelve: Guestbook and Dusk (?voices=now ?get=now for the old ones)
export const VOICES = QS.get('voices') === 'now' ? null : ['one', 'guestbook', 'river'].includes(QS.get('voices')) ? QS.get('voices') : 'guestbook';
export const GET = QS.get('get') === 'now' ? null : ['dusk', 'window', 'postcard'].includes(QS.get('get')) ? QS.get('get') : 'dusk';
export const on = !!(VOICES || GET);
// round fifteen, the guestbook made by the guests, not the company (Sam, Nov 24: "more interaction... turn it more into
// wild cabin style... since it's from users who live in the wild... the card more texture, and the stamp as well"):
//   ?gb=notebook  Notebook: pages torn from the cabin's guestbook, ruled with a red margin, taped up, handwritten, a
//                 rubber stamp of the site that thumps down as each page lands, a pencil doodle in the corner
//   ?gb=tags      Tags: kraft paper tags on a loop of twine, written in brown ink, a round ink stamp, a pressed sprig;
//                 each tag swings on its loop as it arrives
//   ?gb=postcard  Postcards: sent from the sites, a postage stamp and a wavy postmark on the note side; each one turns
//                 over once as it arrives to show the guest's sketch on the front, and turns again on a click
// Sam's pick, round fifteen (Nov 24): the default now, =now for the old one
// Round four (page fixes): both blind judges read the lined paper, tape, coffee rings, torn edges and script as
// scrapbook props that broke the drawing-sheet language of the page. The default is now
//   ?gb=sheet     Sheets: the same six notes in the same places, as cards from a drawing office: clean paper, a hairline
//                 frame, the quote in Barlow, the name in small caps and a title block at the foot with the site mark
// ?gb=notebook brings the round-fifteen pages back.
import './vbg-options.js';   // ?vbg=survey|spruce|porch: three grounds behind the cards (nothing changes without it)
import * as GBM from './gbm-options.js';   // ?gbm=drafted|table|turn: motion and interaction for the Sheets cards, Turn over by default since round two (?gbm=now for the plain cards)
import './guests-options.js';   // the Cabin book in place of the cards (Sam's pick, picks15). ?gl=now for the Turn over cards, ?gl=voice|wall for the other two
export const GB = VOICES === 'guestbook' && QS.get('gb') !== 'now' ? (['notebook', 'tags', 'postcard', 'sheet'].includes(QS.get('gb')) ? QS.get('gb') : 'sheet') : null;
// the Higgsfield dusk image (Cinema Studio 2.5, 4K, from a still of the 3D 50, Nov 24): four drafts, ?dusk=1..4, ?dusk=3d for the 3D still
// the night (Sam, Nov 24: "a nice 4K video... more zoomed out... a time lapse of the sky with stars... a better forest...
// a real-life cabin"): a new still made from dusk image 1 is the default, ?dusk=film plays the time lapse made from it
// r20, package 05 (Sam's OK, picks15): our own Lisière 50 at dusk, a film rendered from the page's 3D (tools/dusk-film.mjs,
// the walk's forest, the evening going from blue hour to night as the fire and the string lights come on), in place of
// the Higgsfield film (both blind judges, r16: "the last call's night forest looks generated"). ?dusk=film brings the
// Higgsfield film back (Sam's pick, round seventeen), ?dusk=night its still. A portrait cut of the same evening on phone.
export const DUSK = true ? null : ['1', '2', '3', '4', 'night', 'film', 'film1', 'ours'].includes(QS.get('dusk')) ? QS.get('dusk') : 'ours';
const OURS = DUSK === 'ours', PHONE_E = typeof matchMedia === 'function' && matchMedia('(max-width: 760px)').matches;
const V1 = QS.get('nfilm') === 'v1' ? '-v1' : '';   // r20: ?nfilm=v1 the first cut of our film, before the lens (depth of field, bloom, grain)
const DUSK_IMG = OURS ? (PHONE_E ? `media/dusk-50-film-p${V1}.jpg` : `media/dusk-50-film${V1}.jpg`) : DUSK === 'night' || DUSK === 'film' || DUSK === 'film1' ? 'media/night-2.jpg' : `media/dusk-${DUSK}.jpg`;
// film: the second draft, the sky turning over a still forest (round sixteen); film1: the first draft
const TBL = (!QS.get('gl') || QS.get('gl') === 'table') && typeof matchMedia === 'function' && matchMedia('(min-width: 761px)').matches;   // r20: the live 3D ends on this frame instead (js/table-book.js)
const NIGHT_FILM = TBL ? null : OURS ? (PHONE_E ? `media/dusk-50-film-p${V1}.mp4` : `media/dusk-50-film${V1}.mp4`) : DUSK === 'film' ? (QS.get('nfilm') === 'draft' ? 'media/night-film-draft2.mp4' : 'media/night-film-web.mp4') : DUSK === 'film1' ? 'media/night-film-draft.mp4' : null, SHOOT_E = QS.has('shoot');
let nvid = null, nArr = null;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const el = (cls, tag = 'div') => { const d = document.createElement(tag); d.className = cls; return d; };
const MORE = [
  ['Le sauna regarde vers l’ouest, pour profiter des derniers rayons.', 'Le sauna'],
  ['Une longue table pour huit, et rien d’autre à faire que se retrouver.', 'La grande table'],
  ['Une journée sur place avec vous avant le premier trait de crayon.', 'Le terrain'],
];
// round four: Tom and Asha own a Lisière 50 on their own land, so their note is not stamped Grands Pins (or "stayed")
const SITE = ['Grands Pins', 'Votre terrain', 'Eau Dormante', 'Haut Mélèze', 'Vent Salé', 'Votre terrain'];
let quotes = [], vsec = null, gsec = null, img = null, river = null;

export function mount() {
  if (!on) return;
  if (VOICES) {
    document.body.classList.add(`vx-${VOICES}`);   // vx-: vo-river is an element class too
    vsec = document.getElementById('voices'); const ul = vsec.querySelector('.quotes');
    const add = MORE.map(([q, c]) => `<li class="rv"><blockquote>${q}</blockquote><cite>${c}</cite></li>`).join('');
    if (VOICES !== 'one') ul.insertAdjacentHTML('beforeend', add);
    quotes = [...ul.querySelectorAll('li')];
    const head = el('vo-head'); head.innerHTML = '<h2>Le carnet <em>de la cabane.</em></h2>';
    vsec.querySelector('.kick').after(head);
    if (VOICES === 'one') { quotes.forEach((li, i) => { li.insertAdjacentHTML('afterbegin', '<i class="qm">“</i>'); li.classList.toggle('on', i === 0); }); const dots = el('vo-dots'); dots.innerHTML = quotes.map(() => '<i></i>').join(''); ul.after(dots); }
    if (VOICES === 'guestbook') quotes.forEach((li, i) => { li.style.setProperty('--r', `${[-2.2, 1.6, -1.1, 2.4, -1.8, 1.2][i]}deg`); li.insertAdjacentHTML('afterbegin', `<span class="stamp">${SITE[i]}<br><small>Carnet</small></span>`); });
    if (GB) gbMount();
    if (VOICES === 'river') { river = el('vo-river'); const a = el('vo-lane'), b = el('vo-lane rev'); quotes.forEach((li, i) => ((i % 2 ? b : a).append(li))); [a, b].forEach((l) => l.innerHTML += l.innerHTML); river.append(a, b); ul.replaceWith(river); }
  }
  if (GET) {
    document.body.classList.add(`gt-${GET}`);
    gsec = document.getElementById('get');
    img = el('gt-img ph');
    if (DUSK) {
      const tag = OURS ? '<b>Rendu 3D</b><span>La Lisière 50 dans sa forêt, rendue à la tombée du jour.</span>'
        : DUSK === 'film' || DUSK === 'film1' ? `<b>Higgsfield film · ${DUSK === 'film1' ? 'draft 1' : QS.get('nfilm') === 'draft' ? 'draft 2' : '4K'}</b><span>Seedance 2.5, a 10 second night time lapse made from the night still.</span>`
        : DUSK === 'night' ? '<b>Higgsfield image · night</b><span>Cinema Studio 2.5 in 4K, a real night made from the dusk image.</span>'
        : `<b>Higgsfield image · ${DUSK} of 4</b><span>Cinema Studio 2.5 in 4K, made from a still of the 3D Lisière 50 at dusk.</span>`;
      img.classList.add('has-img'); if (OURS) img.classList.add('ours'); img.innerHTML = `<img class="gi" src="${DUSK_IMG}" alt="${OURS ? 'A Lisière 50 at dusk in a spruce and birch forest, the fire lit on the porch' : 'A Lisière 50 at night in a pine forest, the fire lit on the porch'}" decoding="async"><p class="tag">${tag}</p>`;
      if (NIGHT_FILM) {                         // fetched whole: the local server has no byte ranges, without them it can't loop or seek
        nvid = document.createElement('video'); nvid.className = 'gi'; nvid.muted = true; nvid.loop = false; nvid.playsInline = true; nvid.preload = 'auto'; nvid.poster = DUSK_IMG;
        img.querySelector('img.gi').after(nvid);
        (window.lsk_film || ((f) => f()))(() => fetch(NIGHT_FILM).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))).then((b) => { nvid.src = URL.createObjectURL(b); nvid.load(); }).catch(() => { nvid.remove(); nvid = null; }));   // r13: queued until the 3D is up (index.html, __film), one film at a time
        // no jump when it starts (Sam, round seventeen: "once that section locks in the video starts playing, and there's
        // no frame shifting"): the poster was the still, a slightly different picture from the film's first frame, so
        // as soon as the film has loaded it shows its own first frame and the still underneath is hidden
        nvid.addEventListener('loadeddata', () => {
          const still = img.querySelector('img.gi'), show = () => { nvid.removeAttribute('poster'); if (still) still.style.visibility = 'hidden'; };
          if (nvid.currentTime > 0) show(); else { nvid.addEventListener('seeked', show, { once: true }); nvid.currentTime = 0.001; }
        }, { once: true });
      }
    }
    else { img.dataset.snap = 'g0'; img.innerHTML = '<canvas></canvas><p class="tag"><b>Rendu 3D</b><span>Une Lisière 50 à l’heure bleue dans une forêt de pins, le feu allumé sous l’auvent, une lumière chaude derrière le vitrage.</span></p>'; }
    if (GET === 'dusk') { gsec.prepend(img); const foot = document.querySelector('.foot'); if (foot) gsec.append(foot); }
    if (GET === 'window') { gsec.querySelector('.row').after(img); }
    if (GET === 'postcard') {
      const grid = el('gt-grid'), right = el('gt-right'); gsec.querySelector('.kick').before(grid); grid.append(img, right);
      right.append(gsec.querySelector('.kick'), gsec.querySelector('h2'), gsec.querySelector('.lede'));
      const ch = el('gt-choices'); ch.innerHTML = '<a href="mailto:bonjour@lisiere.example?subject=Booking" class="gt-card"><span>01</span><b>Stay</b><em>Pick a site and your dates</em><i class="ui-ar" aria-hidden="true"></i></a><a href="mailto:bonjour@lisiere.example?subject=A%20build" class="gt-card"><span>02</span><b>Build</b><em>Tell us about your land</em><i class="ui-ar" aria-hidden="true"></i></a>';   // r16: they end in a mail, the page's one arrow
      right.append(ch); const row = gsec.querySelector('.row'); if (row) row.style.display = 'none';
    }
  }
}

export function frame(T) {
  if (!on) return;
  const vh = innerHeight;
  if (VOICES === 'one') {
    const i = Math.floor(T / 6) % quotes.length, u = (T % 6) / 6;
    quotes.forEach((li, j) => li.classList.toggle('on', j === i));
    vsec.querySelectorAll('.vo-dots i').forEach((d, j) => { d.classList.toggle('on', j === i); d.style.setProperty('--p', j === i ? u.toFixed(3) : '0'); });
  }
  if (VOICES === 'river' && river) river.querySelectorAll('.vo-lane').forEach((l, j) => { const w = l.scrollWidth / 2, x = ((T * 38) % w); l.style.transform = `translateX(${(j ? x - w : -x).toFixed(1)}px)`; });
  if (VOICES === 'guestbook' && GB) { if (!GBM.frame(T)) gbFrame(T); }
  else if (VOICES === 'guestbook') { const r = vsec.getBoundingClientRect(), p = clamp((vh - r.top) / (vh + r.height)); quotes.forEach((li, i) => { li.style.transform = `translateY(${((0.5 - p) * (40 + i * 14)).toFixed(1)}px) rotate(var(--r))`; }); }
  if (GET && img) {
    // the parallax: the picture moves slower than the page and settles as it arrives
    const r = img.getBoundingClientRect(), p = clamp((vh - r.top) / (vh + r.height));
    const cv = img.querySelector('canvas, img.gi');
    // the night: the cabin moved right, clear of the words
    if (GET === 'dusk') { const tf = OURS ? `translateY(${((p - 0.5) * -4).toFixed(2)}%) scale(1.06)` : DUSK === 'night' || DUSK === 'film' || DUSK === 'film1' ? `translate(13%, ${((p - 0.5) * -6).toFixed(2)}%) scale(1.3)` : DUSK ? `translateY(${((p - 0.5) * -8).toFixed(2)}%) scale(1.1)` : `translateY(${((p - 0.5) * -18).toFixed(2)}%) scale(1.22)`; cv.style.transform = tf; if (nvid) nvid.style.transform = tf; }   // the photo: less zoom, the whole cabin in
    if (nvid && nvid.readyState >= 2) {
      // the film starts from its first frame when the section arrives and plays once, in one go, then holds its last
      // frame (Sam, round sixteen: "the video only starts when we start reaching that section and not before, so it
      // always plays in one continuous motion"); it starts again only after the section has left the screen
      const th = document.querySelector('.top').getBoundingClientRect().height;   // it starts once the section has locked under the header
      if (nArr === null && r.top <= th + 8) { nArr = T; if (!SHOOT_E) { nvid.currentTime = 0; nvid.play().catch(() => {}); } }
      if (nArr !== null && r.top > vh) { nArr = null; if (!SHOOT_E) { nvid.pause(); nvid.currentTime = 0; } }
      if (SHOOT_E) { const t = nArr === null ? 0 : Math.min(T - nArr, nvid.duration - 0.05); if (Math.abs(nvid.currentTime - t) > 0.02) { window.lsk_vidWait = new Promise((res) => nvid.addEventListener('seeked', res, { once: true })); nvid.currentTime = t; } }
    }
    if (GET === 'window') { img.style.setProperty('--o', clamp((p - 0.15) / 0.45).toFixed(3)); cv.style.transform = `translateY(${((p - 0.5) * -14).toFixed(2)}%) scale(${(1.3 - 0.12 * p).toFixed(3)})`; }
    if (GET === 'postcard') cv.style.transform = `translateY(${((p - 0.5) * -12).toFixed(2)}%) scale(1.18)`;
  }
}

// ---- the guestbook made by the guests (?gb=) --------------------------------------------------------------------------
const MONTHS = ['Oct', 'Feb', 'Aug', 'Jan', 'Jul', 'May'];
const YEARS = ['2025', '2026', '2026', '2026', '2026', '2026'];
// a doodle per site, drawn like a pencil sketch in a corner of the note
const DOODLE = {
  'Grands Pins': '<path d="M30 6 L18 26 h7 L13 44 h9 L8 62 h44 L38 44 h9 L35 26 h7 Z M30 62 v10"/>',
  'Eau Dormante': '<path d="M6 46 q14 -8 28 0 t28 0 M10 56 q12 -6 24 0 t24 0"/><path d="M18 30 q12 -12 26 0 q-12 10 -26 0 z M44 30 l9 -6 v12 z"/><circle cx="25" cy="29" r="1.4"/>',
  'Haut Mélèze': '<path d="M4 62 L22 30 L32 44 L42 24 L60 62"/><path d="M46 8 a9 9 0 1 0 9 12 a7 7 0 1 1 -9 -12 z"/>',
  'Vent Salé': '<path d="M4 40 q8 -10 16 0 t16 0 t16 0 t16 0 M4 52 q8 -10 16 0 t16 0 t16 0"/><path d="M38 10 l-2 22 M36 10 l16 14 h-16"/>',
  'Votre terrain': '<path d="M10 62 V36 L30 16 L50 36 V62 Z M24 62 V46 h12 v16"/><path d="M4 62 h56"/>',
};
// the sketch on the front of a postcard: the site's cabin under its trees, in ink
const SKETCH = (site) => `<svg viewBox="0 0 300 180" class="gx-sk" aria-hidden="true"><g fill="none" stroke="#2a2522" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#gx-rough)">
  <path d="M10 150 h280"/><path d="M96 150 V98 L140 58 L184 98 V150 Z"/><path d="M110 150 V112 h20 v38 M150 108 h22 v24 h-22 z M140 58 V150"/>
  <path d="M40 150 V132 M40 40 L26 70 h9 L20 96 h11 L14 126 h52 L49 96 h11 L45 70 h9 Z"/><path d="M236 150 V128 M236 54 L224 78 h8 L218 102 h10 L212 124 h48 L244 102 h10 L240 78 h8 Z"/>
  <path d="M268 150 V60 M268 80 l-12 -10 M268 96 l12 -12 M268 112 l-10 -8"/>
  ${site === 'Eau Dormante' || site === 'Vent Salé' ? '<path d="M14 166 q14 -6 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0"/>' : '<path d="M60 162 q6 -6 12 0 M180 164 q6 -6 12 0 M120 166 q5 -5 10 0"/>'}
  <path d="M200 30 a10 10 0 1 0 10 14 a8 8 0 1 1 -10 -14 z"/></g></svg>`;
// rubber stamps: a round one with the site round the edge, a box one, a postmark with wavy lines
const roundStamp = (site, m, y, i) => `<svg viewBox="0 0 100 100" class="gx-st" aria-hidden="true"><defs><path id="gx-c${i}" d="M50 50 m-35 0 a35 35 0 1 1 70 0 a35 35 0 1 1 -70 0"/></defs>
  <g filter="url(#gx-ink)"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text font-size="10.5" letter-spacing="2.4" fill="currentColor"><textPath href="#gx-c${i}" startOffset="2%">${site.toUpperCase()} · LISIÈRE CABINS ·</textPath></text>
  <text x="50" y="47" text-anchor="middle" font-size="12" fill="currentColor" font-weight="700">${m.toUpperCase()}</text><text x="50" y="62" text-anchor="middle" font-size="12" fill="currentColor" font-weight="700">${y}</text></g></svg>`;
const boxStamp = (site, m, y) => `<svg viewBox="0 0 150 64" class="gx-st" aria-hidden="true"><g filter="url(#gx-ink)" fill="currentColor">
  <rect x="3" y="3" width="144" height="58" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><rect x="9" y="9" width="132" height="46" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text x="75" y="30" text-anchor="middle" font-size="15" font-weight="700" letter-spacing="2">${site.toUpperCase()}</text><text x="75" y="47" text-anchor="middle" font-size="11" letter-spacing="3">${site === 'Votre terrain' ? 'BUILT' : 'STAYED'} · ${m.toUpperCase()} ${y}</text></g></svg>`;
const postmark = (site, m, y, i) => `<svg viewBox="0 0 190 80" class="gx-pm" aria-hidden="true"><defs><path id="gx-p${i}" d="M40 40 m-29 0 a29 29 0 1 1 58 0 a29 29 0 1 1 -58 0"/></defs><g filter="url(#gx-ink)" fill="none" stroke="currentColor">
  <circle cx="40" cy="40" r="35" stroke-width="2.2"/><circle cx="40" cy="40" r="22" stroke-width="1.1"/>
  <text font-size="8.6" letter-spacing="1.8" fill="currentColor" stroke="none"><textPath href="#gx-p${i}">${site.toUpperCase()} · ${site.toUpperCase()} ·</textPath></text>
  <text x="40" y="38" text-anchor="middle" font-size="9" fill="currentColor" stroke="none" font-weight="700">${m.toUpperCase()}</text><text x="40" y="49" text-anchor="middle" font-size="9" fill="currentColor" stroke="none" font-weight="700">${y}</text>
  <path d="M82 22 q12 -7 24 0 t24 0 t24 0 t24 0 M82 34 q12 -7 24 0 t24 0 t24 0 t24 0 M82 46 q12 -7 24 0 t24 0 t24 0 t24 0 M82 58 q12 -7 24 0 t24 0 t24 0 t24 0" stroke-width="2"/></g></svg>`;
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="gx-ink" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.42" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="i"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="w"/><feDisplacementMap in="i" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="gx-rough"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs></svg>`;
let gbCards = [], gbArrive = [], gbClick = [];
function gbMount() {
  document.body.classList.add('gx', `gx-${GB}`);
  if (GB === 'sheet') document.body.classList.add('gx-notebook');   // the notebook's wall and its two rows of notes, restyled in css
  if (GB !== 'sheet') {
    const fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Kalam:wght@300;400&display=swap'; document.head.append(fl);
    document.body.insertAdjacentHTML('afterbegin', DEFS);
  }
  quotes.forEach((li, i) => {
    li.classList.remove('rv'); li.style.opacity = ''; li.querySelector('.stamp')?.remove();   // these notes arrive on their own (frame)
    const q = li.querySelector('blockquote').textContent, c = li.querySelector('cite').textContent, site = SITE[i], m = MONTHS[i], y = YEARS[i];
    const doodle = `<svg viewBox="0 0 64 74" class="gx-dd" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" filter="url(#gx-rough)">${DOODLE[site]}</g></svg>`;
    let inner;
    if (GB === 'sheet') {
      // a title block at the foot, like a drawing's: the site with its mark, what they did and when, the sheet number
      // round five: a guest's byline said "stayed at Grands Pins" and the Site cell said Grands Pins again; the byline now
      // says only who they are (Guest, or the cabin an owner has), the title block says where and when
      const own = site === 'Votre terrain', name = c.split(',')[0], role = c.slice(name.length + 1).trim();
      const who = /^stayed\b/i.test(role) ? 'Guest' : role.charAt(0).toUpperCase() + role.slice(1);
      li.style.setProperty('--r', '0deg');
      inner = `<div class="gx-dc"><blockquote>${q}</blockquote><cite><b>${name}</b><span>${who}</span></cite>
        <dl class="gx-tb"><div class="gx-tb-site"><dt>Site</dt><dd><i class="gx-mk"></i>${own ? `Votre terrain` : site}</dd></div><div><dt>Type</dt><dd>${own ? 'Construction' : 'Séjour'}</dd></div><div class="gx-tb-no"><dt>N°</dt><dd>${String(i + 1).padStart(2, '0')}/${String(quotes.length).padStart(2, '0')}</dd></div></dl></div>`;
    } else if (GB === 'notebook') inner = `<i class="gx-tape" style="--t:${[-3, 4, -6, 2, -4, 5][i]}deg"></i><div class="gx-page"><blockquote>${q}</blockquote><cite>${c}</cite>${doodle}</div><span class="gx-stamp" style="--sr:${[-8, 6, -4, 9, -11, 5][i]}deg">${boxStamp(site, m, y)}</span>`;
    else if (GB === 'tags') inner = `<i class="gx-twine"></i><div class="gx-tag"><i class="gx-eye"></i><blockquote>${q}</blockquote><cite>${c}</cite>${doodle}</div><span class="gx-stamp" style="--sr:${[-12, 8, -5, 11, -9, 6][i]}deg">${roundStamp(site, m, y, i)}</span>`;
    else inner = `<div class="gx-flip"><div class="gx-face gx-note"><div class="gx-top"><span class="gx-post"><i></i></span><span class="gx-mark">${postmark(site, m, y, i)}</span></div><blockquote>${q}</blockquote><cite>${c}</cite><p class="gx-to"><span>To the next guest,</span><span>${site === 'Votre terrain' ? 'the Lisière crew' : `cabin ${[4, 7, 2, 9, 3, 1][i]}, ${site}`}</span></p></div>
      <div class="gx-face gx-front">${SKETCH(site)}<p>Bons baisers de <b>${site}</b></p></div></div>`;
    li.innerHTML = `<div class="gx-card">${inner}</div>`;
    li.addEventListener('click', () => { gbClick[i] = gbClick[i] === null || gbClick[i] === undefined ? performance.now() / 1000 : null; });
  });
  gbCards = quotes; gbArrive = quotes.map(() => null); gbClick = quotes.map(() => null);
  if (GB === 'sheet') GBM.mount(quotes);
}
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// a damped spring: 1 at rest, starts at 0
const spring = (t, w = 9, z = 0.42) => (t <= 0 ? 0 : 1 - Math.exp(-z * w * t) * Math.cos(w * Math.sqrt(1 - z * z) * t));
function gbFrame(T) {
  const vh = innerHeight, SH = QS.has('shoot');
  gbCards.forEach((li, i) => {
    const r = li.getBoundingClientRect();
    if (gbArrive[i] === null && r.top < vh * (GB === 'sheet' ? 0.97 : 0.9)) gbArrive[i] = T + (i % 3) * 0.12;   // lands when it comes up the screen, a beat apart along the row
    if (gbArrive[i] !== null && r.top > vh * 1.05) gbArrive[i] = null;               // scroll back past it and it lands again
    const u = gbArrive[i] === null ? -1 : T - gbArrive[i], rot = parseFloat(li.style.getPropertyValue('--r')) || 0;
    let ty = 0, ex = 0, op = clamp(u / 0.22);
    if (GB === 'sheet') {                                                            // laid down flat: a short rise, then the title block rules itself in
      const k = 1 - Math.pow(1 - clamp(u / 0.7), 3);
      li.style.opacity = clamp(u / 0.35).toFixed(3); li.style.transform = `translateY(${((1 - k) * 22).toFixed(1)}px)`;
      li.style.setProperty('--tb', (1 - Math.pow(1 - clamp((u - 0.35) / 0.6), 3)).toFixed(3));
      return;
    }
    if (GB === 'tags') { ex = u < 0 ? 18 : 18 * Math.exp(-2.1 * u) * Math.cos(6.2 * u); ty = (1 - spring(u, 10, 0.55)) * -46; }   // swings on its loop
    else { const k = spring(u, 9.5, 0.45); ty = (1 - k) * -70; ex = (1 - k) * (i % 2 ? 9 : -9); }
    li.style.opacity = op.toFixed(3);
    li.style.transform = `translateY(${ty.toFixed(1)}px) rotate(${(rot + ex).toFixed(2)}deg)`;
    const st = li.querySelector('.gx-stamp');
    if (st) {                                                                        // the stamp thumps down once the note has landed
      const v = u - 0.55, k = spring(v, 16, 0.5);
      st.style.opacity = clamp(v / 0.06).toFixed(3); st.style.transform = `rotate(var(--sr)) scale(${(1.9 - 0.9 * k).toFixed(3)})`;
    }
    const fp = li.querySelector('.gx-flip');
    if (fp) {                                                                        // a postcard turns over once to show its front, then back
      const d = 1.4 + i * 0.45, a1 = u < 0 ? 0 : 180 * (ss(d, d + 0.8, u) - ss(d + 2.6, d + 3.4, u)), c = gbClick[i], a2 = c === null ? 0 : 180 * ss(0, 0.7, performance.now() / 1000 - c);
      fp.style.transform = `rotateY(${Math.max(a1, a2).toFixed(2)}deg)`;
    }
  });
}

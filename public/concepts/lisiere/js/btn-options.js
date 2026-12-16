// Three button styles behind ?btn= (Sam, round seventeen: "the buttons Voir les disponibilités and Build with us feel disconnected
// from the top right. Since the logo is all square, use rectangle buttons instead. Show me three options for the button,
// right now they feel too generic, I'll take that option and rebuild on top of it"). Each one restyles the two hero
// buttons and the header's Voir les disponibilités together, so they read as one family with the square mark. Without ?btn= nothing
// changes.
//   ?btn=stamp   Stamp: square corners and the logo's fourth square as a mark in every button; its red diagonal draws
//                on hover; the header button splits off its price in a cell of its own
//   ?btn=ledger  Ledger: cells like a drawing's title block, the label in one, an arrow in the next (the header adds the
//                price between them); on hover the arrow cell fills and the arrow steps up and right
//   ?btn=rule    Ruled: a solid ink block with a small red square in its corner that grows to fill it on hover; the
//                second button is only a ruled line under the words, drawn again on hover
import './hl-options.js';   // the headlines with weight: Ink set by default (rounds nineteen and twenty), ?hl=now for the old type
const QS = new URLSearchParams('');
// Sam's pick, round eighteen: Ruled (?btn=now for the old buttons)
export const KEY = QS.get('btn') === 'now' ? null : ['stamp', 'ledger', 'rule'].includes(QS.get('btn')) ? QS.get('btn') : 'rule';
export const on = !!KEY;
// r16, package 01 "UI and buttons" (Sam approved it on 2 Dec: "One Voir les disponibilités button everywhere (the hero's ink block),
// one link style, one arrow. Hover, focus and unchecked states..."): on top of Ruled, every Voir les disponibilités, Book <site> and
// Start a build takes the hero's ink block (.ui-btn), every secondary action its ruled line (.ui-link), and the states
// live in the r16 block at the end of css/btn-options.css, under body.ui. ?ui=now for the page as it was before it
export const UI = KEY === 'rule' && QS.get('ui') !== 'now';
const SHOOT = QS.has('shoot');
// r16 (package 01, "one arrow"): the page's one arrow, drawn once in css/btn-options.css (--ui-arrow) and used by every
// button, link and tile as this element. It pointed up and right here, while every other arrow
// on the page pointed right
const ARROW = '<i class="ui-ar" aria-hidden="true"></i>';
const MARK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M.65 .65h10.7v10.7H.65z" fill="none" stroke="currentColor" stroke-width="1.3"/><path class="d" d="M.65 .65l10.7 10.7" fill="none" stroke-width="1.3" pathLength="1"/></svg>';

let cta = null, b1 = null, b2 = null;
export function mount() {
  if (!KEY) return;
  document.body.classList.add('bt', `bt-${KEY}`);
  const hero = document.getElementById('hero'), top = document.querySelector('.top');
  [b1, b2] = hero ? [...hero.querySelectorAll('.btns .btn')] : [];
  cta = top && top.querySelector('.cta');
  const lab = (a) => `<span class="bl">${a.textContent.trim()}</span>`;
  if (KEY === 'stamp') {
    [b1, b2].forEach((a) => { if (a) a.innerHTML = `<span class="mk">${MARK}</span>${lab(a)}`; });
    if (cta) cta.innerHTML = `<span class="mk">${MARK}</span><span class="bl">Voir les disponibilités</span><span class="pc">sur demande</span>`;
  } else if (KEY === 'ledger') {
    [b1, b2].forEach((a) => { if (a) a.innerHTML = `${lab(a)}<span class="bx">${ARROW}</span>`; });
    if (cta) cta.innerHTML = `<span class="bl">Voir les disponibilités</span><span class="pc">sur demande</span><span class="bx">${ARROW}</span>`;
  } else {
    [b1, b2].forEach((a) => { if (a) a.innerHTML = `${lab(a)}<span class="ar">${ARROW}</span>`; });
    if (cta) cta.innerHTML = `<span class="bl">Voir les disponibilités</span><span class="pc">sur demande</span>`;
  }
  if (UI) upgrade(cta, b1, b2);
  if (UI) import('./book-options.js').then((m) => m.mount());   // the header's own Voir les disponibilités: Compass (Sam's pick, picks14), ?book= for the others
  if (UI) import('./herocta-options.js').then((m) => m.mount(b1));   // the hero's primary: Visiter la 50 (Sam's pick, picks15), ?hc=now for Voir les disponibilités, ?hc=site|built for the others
  // a reel can't hover: under ?shoot the header button, then each hero button, shows its hover on the page clock
  if (SHOOT) {
    const wrap = () => {
      const f = window.lsk_frame; if (!f) { setTimeout(wrap, 30); return; }
      window.lsk_frame = (T, s) => { demo(T); return f(T, s); };
    };
    wrap();
  }
}
// r16: the one primary and the one secondary, given to every action that is one. Labels stay as they are written.
function upgrade(cta, b1, b2) {
  document.body.classList.add('ui');
  const prim = (a, sm) => { if (!a) return; a.classList.add('ui-btn'); if (sm) a.classList.add('ui-sm'); if (!a.querySelector('.bl')) a.innerHTML = `<span class="bl">${a.textContent.trim()}</span><span class="ar">${ARROW}</span>`; };
  prim(b1); prim(cta, true);
  document.querySelectorAll('#stays .site-cap .go').forEach((a) => prim(a, true));            // Book Grands Pins and the three others
  document.querySelectorAll('#build .xb-row .btn, #get .row .btn').forEach((a) => prim(a));    // Start a build (and the last call's pair under ?last=now)
  [b2, document.querySelector('#get .la-mail')].forEach((a) => a && a.classList.add('ui-link'));
}
function demo(T) {
  if (cta) cta.classList.toggle('is-hover', T > 8.6 && T < 9.6);
  if (b1) b1.classList.toggle('is-hover', T > 9.8 && T < 10.8);
  if (b2) b2.classList.toggle('is-hover', T > 10.9 && T < 11.9);
}

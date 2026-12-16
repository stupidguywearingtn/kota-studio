// The header, three separate rounds of options (Sam, Nov 23: "the brand and its tag line are way too long, make them
// cleaner and more premium; three or more options for the navigation, and separately for the Voir les disponibilités button; a
// creative button, right now it's super generic"). Each switch works on its own; without them the header is unchanged.
//   ?brand=stack|word|lat    the mark and the name: two short lines / one wordmark / the name and a latitude
//   ?nav=index|pill|dots     the four links: numbered with a sliding line / in a frosted pill / dotted with a red mark
//   ?cta=ticket|roll|lantern  Voir les disponibilités: a ticket with a stub / a label that rolls over / a lit window that glows
// In ?shoot the hover states play on the page clock so a reel shows them.
const QS = new URLSearchParams('');
// Round eleven picks (Sam, Nov 23): Stack, Dots and Lantern are the header now; ?brand=now ?nav=now ?cta=now for the old.
const pick = (k, list, def) => (QS.get(k) === 'now' ? null : list.includes(QS.get(k)) ? QS.get(k) : def);
export const BRAND = pick('brand', ['stack', 'word', 'lat'], 'stack'), NAV = pick('nav', ['index', 'pill', 'dots'], 'dots'), CTA = pick('cta', ['ticket', 'roll', 'lantern'], 'lantern');
export const on = !!(BRAND || NAV || CTA);
const SHOOT = QS.has('shoot'), DEMO = SHOOT && ['brand', 'nav', 'cta'].some((k) => QS.has(k));   // hover plays in reels only for a header round
let top = null, ind = null, links = [];
// r16, package 05 (Sam approved it on 2 Dec): the phone menu and the end card's two buttons, ?menu=now ?endcta=now
import * as P05 from './p05-ui.js';

export function mount() {
  P05.mount();
  if (!on) return;
  top = document.querySelector('.top');
  const b = document.body.classList;
  if (BRAND) {
    b.add(`brand-${BRAND}`);
    const name = top.querySelector('.brand span'), tag = top.querySelector('.brand em');
    if (BRAND === 'stack') { const w = document.createElement('span'); w.className = 'b-stack'; name.before(w); w.append(name, tag); tag.textContent = 'Cabanes en pleine nature'; }
    if (BRAND === 'word') { name.textContent = 'Lisière'; tag.remove(); }
    if (BRAND === 'lat') { tag.innerHTML = '<i></i>61°&thinsp;N'; }
  }
  if (NAV) {
    b.add(`nav-${NAV}`);
    const nav = top.querySelector('nav'); links = [...nav.querySelectorAll('a')];
    if (NAV === 'index') links.forEach((a, i) => { a.innerHTML = `<i>0${i + 1}</i>${a.textContent.replace('Build with us', 'Build')}`; });
    ind = document.createElement('span'); ind.className = 'nav-ind'; nav.append(ind);
    links.forEach((a) => { a.addEventListener('mouseenter', () => (hover = a)); a.addEventListener('mouseleave', () => (hover = null)); });
  }
  if (CTA) {
    b.add(`cta-${CTA}`);
    const c = top.querySelector('.cta');
    if (CTA === 'ticket') c.innerHTML = '<span class="t">Voir les disponibilités</span><span class="stub"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9L9 3M4.5 3H9v4.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></span>';
    if (CTA === 'roll') c.innerHTML = '<span class="dot"></span><span class="roll"><span>Voir les disponibilités</span><span>Choisir vos dates</span></span>';
    if (CTA === 'lantern') c.innerHTML = '<span class="glow"></span><span class="t">Voir les disponibilités</span><span class="from">sur demande</span>';
  }
}

let hover = null;
// which section is on screen, for the nav's active mark
const SECS = ['#about', '#cabins', '#stays', '#build'];
export function frame(T) {
  if (!on) return;
  // a reel can't hover: in ?shoot the nav walks its links and the button shows its hover state, on the page clock
  const u = T % 9;
  if (DEMO && CTA) top.querySelector('.cta').classList.toggle('is-hover', u > 5.2 && u < 7.6);
  if (NAV && ind) {
    let act = null;
    const vh = innerHeight;
    SECS.forEach((q, i) => { const e = document.querySelector(q); if (!e) return; const r = e.getBoundingClientRect(); if (r.top < vh * 0.4 && r.bottom > vh * 0.4) act = links[i]; });
    let tgt = hover || act;
    if (DEMO) { const k = Math.floor((u - 0.8) / 1.1); if (u > 0.8 && u < 0.8 + 1.1 * links.length) tgt = links[k] || tgt; }
    links.forEach((a) => a.classList.toggle('on', a === tgt));
    if (tgt) {
      const nr = tgt.parentElement.getBoundingClientRect(), r = tgt.getBoundingClientRect();
      ind.style.opacity = '1'; ind.style.transform = `translateX(${(r.left - nr.left).toFixed(1)}px)`; ind.style.width = `${r.width.toFixed(1)}px`;
    } else ind.style.opacity = '0';
  }
}

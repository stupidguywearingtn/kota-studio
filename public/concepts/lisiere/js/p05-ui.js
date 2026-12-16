// r16, package 05 "layout items" (Sam approved it on his review page, 2 Dec). Two of its three items live here, the
// third (the real footer) is in js/last-options.js. Each one is the default now and has a switch for the old page.
//   the phone menu   ?menu=now for the header as it was. On a phone (760 px wide and under) a menu button sits at the
//                    right end of the header. It opens a paper sheet with the four sections, Voir les disponibilités and the
//                    address. Escape, the close button or any link shuts it. The page doesn't scroll behind it.
//                    &menudemo=1 opens it on a clock for a recording, 3 s after the page is ready, and shuts it 5 s
//                    later. &menudemo=7 opens it at 7 s instead (the recorder settles 4 s before its clip starts).
//   the end card     ?endcta=now for the end card as it was. Voir les disponibilités and Build with us under "Stay in one, or
//                    have one built.", the page's own two buttons turned over for the dark ground. They come in with
//                    the card and can't be clicked once it has faded.
// Every link here is a plain in-page link, so main.js lands it (its landY), exactly as the desktop nav lands.
const QS = new URLSearchParams('');
export const MENU = QS.get('menu') !== 'now';
export const ENDCTA = QS.get('endcta') !== 'now';
const SHOOT = QS.has('shoot');
const DEMO = MENU && QS.has('menudemo') ? (parseFloat(QS.get('menudemo')) > 1 ? parseFloat(QS.get('menudemo')) : 3) : 0;
const PHONE = matchMedia('(max-width: 760px)');
const AR = '<i class="ui-ar" aria-hidden="true"></i>';
const MARK = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 3h9v9H3zM14 3h9v9h-9zM3 14h9v9H3z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M14 14l9 9" stroke="#c8372d" stroke-width="1.3"/></svg>';
const whenReady = (f) => { const w = () => (window.lsk_ready && window.lsk_frame ? f() : setTimeout(w, 50)); w(); };

// The page's smooth scroll. main.js keeps its Lenis to itself, so the first frame it draws hands the instance over here
// (the prototype's raf is wrapped for that one call, then put back). Under ?shoot there is no Lenis.
let lenis = null;
if (MENU) {
  const P = window.Lenis && window.Lenis.prototype;
  if (P && !P.__p05) { const raf = P.raf; P.__p05 = true; P.raf = function (t) { lenis = this; P.raf = raf; return raf.call(this, t); }; }
}

export function mount() {
  if (MENU) menu();
  if (ENDCTA) endCard();
}

/* ---- 1. the phone menu ------------------------------------------------------------------------------------------ */
// the four sections, each with a line of what is there (the page's own facts)
const SECS = [
  ['#about', 'Lisière', 'Une seule équipe, du plan à l’accueil'],
  ['#cabins', 'Cabanes', 'Lisière 30, 50 et 80'],
  ['#stays', 'Séjours', 'Quatre sites, tarifs sur demande'],
  ['#build', 'Faire construire', 'Sur votre terrain, sur devis'],
];
let top = null, btn = null, sheet = null, shut = null, links = [], open = false;
function menu() {
  top = document.querySelector('header.top'); if (!top) return;
  document.body.classList.add('p05-menu');
  btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'p05-mb';
  btn.setAttribute('aria-label', 'Menu'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'p05-sheet');
  btn.innerHTML = '<i></i><i></i>';
  top.append(btn);
  // the sheet: a drawing's sheet list, then Voir les disponibilités and the address at the foot, where a thumb reaches
  sheet = document.createElement('div');
  sheet.id = 'p05-sheet'; sheet.className = 'p05-sheet';
  sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'Menu');
  sheet.innerHTML = `<div class="p05-sh-top"><p class="p05-sh-brand">${MARK}<span><b>Lisière</b><em>Cabanes en pleine nature</em></span></p>
      <button type="button" class="p05-sh-x" aria-label="Fermer le menu"><i></i><i></i></button></div>
    <nav class="p05-sh-nav" aria-label="Rubriques">${SECS.map(([h, t, n], i) => `<a href="${h}" style="--i:${i}"><small>0${i + 1}</small><b>${t}</b><em>${n}</em>${AR}</a>`).join('')}</nav>
    <div class="p05-sh-foot" style="--i:4"><p class="p05-sh-act"><a class="ui-btn" href="#stays"><span class="bl">Voir les disponibilités</span><span class="ar">${AR}</span></a>
      <a class="ui-link p05-mail" href="mailto:bonjour@lisiere.example"><span class="bl">bonjour@lisiere.example</span><span class="ar">${AR}</span></a></p>
      <p class="p05-sh-note">Formulaire de démonstration</p></div>`;
  top.after(sheet);
  shut = sheet.querySelector('.p05-sh-x');
  links = [...sheet.querySelectorAll('.p05-sh-nav a')];
  // light or dark words: main.js reads the pixels under the header for the brand, the links and Voir les disponibilités. The
  // button sits right beside Voir les disponibilités, so it takes that reading (and the paper bar's ink comes by inheritance)
  const cta = top.querySelector('.cta');
  const sync = () => btn.classList.toggle('on-light', !!cta && cta.classList.contains('on-light'));
  if (cta) { new MutationObserver(sync).observe(cta, { attributes: true, attributeFilter: ['class'] }); sync(); }
  btn.addEventListener('click', () => setOpen(!open));
  shut.addEventListener('click', () => setOpen(false));
  // a link shuts the sheet first, then the click goes on up to main.js, which lands it
  sheet.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); return; }
    if (e.key !== 'Tab') return;
    const f = [...sheet.querySelectorAll('a[href], button')], a = f[0], z = f[f.length - 1];
    if (!sheet.contains(document.activeElement)) { e.preventDefault(); a.focus(); }
    else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  PHONE.addEventListener('change', (e) => { if (!e.matches) setOpen(false); });   // turned or widened past the phone layout
  if (DEMO) whenReady(demo);
}
function setOpen(v, quiet) {   // quiet: the demo clock, which moves no focus (a scripted click would show the keyboard ring)
  if (!sheet || v === open) return;
  open = v;
  btn.setAttribute('aria-expanded', String(v));
  sheet.classList.toggle('is-open', v);
  document.documentElement.classList.toggle('p05-lock', v);
  if (v) {
    sheet.style.setProperty('--hh', `${Math.round(top.getBoundingClientRect().height)}px`);   // its top row lines up with the header
    // the section on screen gets its number in red, as the desktop nav marks it with its red square
    const vh = innerHeight;
    links.forEach((a) => { const s = document.querySelector(a.getAttribute('href')), r = s && s.getBoundingClientRect(), on = !!r && r.top < vh * 0.4 && r.bottom > vh * 0.4; a.classList.toggle('is-here', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    if (lenis) lenis.stop();
    hold();
    if (!quiet) requestAnimationFrame(() => shut.focus({ preventScroll: true }));
  } else {
    // the loader still holds the page until its end: then main.js starts the scroll itself
    if (lenis && !document.body.classList.contains('locked')) lenis.start();
    if (!quiet && sheet.contains(document.activeElement)) btn.focus({ preventScroll: true });
  }
}
// main.js starts the scroll once the opening has played: if that happens while the sheet is open, stop it again
function hold() { if (!open) return; if (lenis && !lenis.isStopped) lenis.stop(); requestAnimationFrame(hold); }
// a recording can't tap: the button is pressed at DEMO s after the page is ready, the close button 5 s later
function demo() {
  const press = (b, then) => { b.classList.add('is-press'); setTimeout(() => { b.classList.remove('is-press'); then(); }, 180); };
  if (SHOOT) {   // the page clock instead, so a frame-exact reel shows the same thing
    const f = window.lsk_frame;
    window.lsk_frame = (T, s) => { setOpen(T >= DEMO && T < DEMO + 5, true); return f(T, s); };
    return;
  }
  setTimeout(() => press(btn, () => setOpen(true, true)), DEMO * 1000);
  setTimeout(() => press(shut, () => setOpen(false, true)), (DEMO + 5) * 1000);
}

/* ---- 2. Voir les disponibilités and Build with us on the end card ---------------------------------------------------------------- */
function endCard() {
  const end = document.getElementById('endcard'); if (!end) return;
  document.body.classList.add('p05-endcta');
  const p = document.createElement('p');
  p.className = 'p05-endbtns';
  p.innerHTML = `<a class="ui-btn" href="#stays"><span class="bl">Voir les disponibilités</span><span class="ar">${AR}</span></a><a class="ui-link" href="#build"><span class="bl">Faire construire</span><span class="ar">${AR}</span></a>`;
  const hint = end.querySelector('.hint');
  if (hint) hint.before(p); else end.append(p);
  // main.js writes the card's opacity and visibility every frame. The pair comes in once the card is a third of the
  // way in (the headline's clock in js/hl-options.js starts there too) and goes when the card has gone or the page
  // has covered the story. Until then it takes no clicks, so nothing invisible can be pressed.
  const hud = document.querySelector('.hud');
  let inn = false;
  const tick = () => {
    const o = parseFloat(end.style.opacity) || 0, shown = end.style.visibility !== 'hidden' && !(hud && hud.classList.contains('gone'));
    const want = shown && (o >= 0.33 || (inn && o > 0.001));
    if (want !== inn) { inn = want; p.classList.toggle('is-in', inn); }
  };
  whenReady(() => {
    if (SHOOT) { const f = window.lsk_frame; window.lsk_frame = (T, s) => { const r = f(T, s); tick(); return r; }; }
    else { const loop = () => { tick(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  });
}

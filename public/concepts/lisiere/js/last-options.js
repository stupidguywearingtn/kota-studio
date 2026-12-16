// The last call and the footer, three ways, behind ?last= (Sam, Nov 24: "make a clean footer... make sure the CTA
// section feels a little bit more engaging, maybe add some text animation, interactivity. Right now it feels boring
// sitting over the plain image"). Layered on the Dusk layout (the image or film full bleed under the last line).
// Scroll-driven parts follow the section's position and the page clock, so ?shoot reels are exact; hover is CSS.
//   ?last=lines    Lines: the two lines rise out of a mask as the section arrives, a red pen underlines "build your own",
//                  the two choices become large cards; the footer is four clean columns and a thin bottom bar
//   ?last=tonight  Tonight: the words rise one by one, a live line under them rolls through the four sites tonight
//                  (temperature, sky, cabins free), the buttons lean towards the pointer; the footer ends on a big
//                  LISIÈRE in outline that fills from left to right as you reach the bottom
//   ?last=lantern  Lantern: a warm pool of light follows the pointer over the picture like a lantern (it wanders on its
//                  own when the pointer rests), the words come out of a blur; the footer is a drawing sheet's title block
const QS = new URLSearchParams('');
// Sam's pick, round fifteen (Nov 24): the default now, =now for the old one
export const KEY = QS.get('last') === 'now' ? null : ['lines', 'tonight', 'lantern'].includes(QS.get('last')) ? QS.get('last') : 'lines';
export const on = !!KEY;
// r16, package 05 (Sam approved "a real footer with contact and the four sites" on 2 Dec, after a blind judge's "The
// footer is one strip of tiny links with no contact"): under Lines, the footer leaves the last call and closes the page
// on its own dark ground, with the brand, the four sites (each lands on its film in Stays), the address and a small
// bottom bar. ?foot=slim for the one slim line over the picture (round sixteen)
export const FOOT = KEY === 'lines' && QS.get('foot') !== 'slim' ? 'real' : null;
const SHOOT = QS.has('shoot');
const STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3), out4 = (t) => 1 - Math.pow(1 - clamp(t), 4), outE = (t) => (t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.pow(2, -10 * t));
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const el = (cls, tag = 'div', html = '') => { const d = document.createElement(tag); d.className = cls; d.innerHTML = html; return d; };
let sec = null, h2 = null, lines = [], words = [], kick = null, lede = null, row = null, foot = null, ticker = null, pen = null, mark = null, tArr = null;
const P = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, last: -99 };
const SITES = [['Grands Pins', '3 °C', 'clear, the first stars', '2 cabins free'], ['Eau Dormante', '5 °C', 'mist on the lake', '1 cabin free'], ['Haut Mélèze', '-2 °C', 'snow on the ridge', '3 cabins free'], ['Vent Salé', '8 °C', 'wind off the sea', '2 cabins free']];

export function mount() {
  if (!KEY) return;
  document.body.classList.add('la', `la-${KEY}`);
  // round eighteen (Sam): the guestbook holds once it is all on screen and the last call slides up over it. Sticky, its
  // top set so it pins with its bottom on the screen's bottom (or under the header when it is shorter than that)
  const gb = document.getElementById('voices');
  if (gb && KEY === 'lines') {
    const set = () => { const tp = document.querySelector('.top'), th = tp ? tp.getBoundingClientRect().height : 0; gb.style.setProperty('--gbtop', `${Math.round(Math.min(th, innerHeight - gb.offsetHeight))}px`); };
    set(); addEventListener('resize', set); if (window.ResizeObserver) new ResizeObserver(set).observe(gb);
  }
  sec = document.getElementById('get'); if (!sec) return;
  for (const n of sec.querySelectorAll('.rv')) n.classList.remove('rv');     // this layout animates them itself
  kick = sec.querySelector('.kick'); h2 = sec.querySelector('h2'); lede = sec.querySelector('.lede'); row = sec.querySelector('.row');
  // the headline as two masked lines (the second is the red half)
  const em = h2.querySelector('em'), first = h2.firstChild.textContent.trim();
  h2.innerHTML = `<span class="la-ln"><span>${first}</span></span><span class="la-ln"><span><em>${em ? em.textContent : ''}</em></span></span>`;
  lines = [...h2.querySelectorAll('.la-ln > span')];
  if (KEY === 'tonight' || KEY === 'lantern') {
    lines.forEach((l) => { const t = l.querySelector('em') || l; const ws = t.textContent.split(/(\s+)/); t.innerHTML = ws.map((w) => (/^\s+$/.test(w) ? w : w ? `<span class="la-w">${w}</span>` : '')).join(''); });
    words = [...h2.querySelectorAll('.la-w')];
  }
  if (KEY === 'lines') {
    pen = el('la-pen', 'span', '<svg viewBox="0 0 600 40" preserveAspectRatio="none"><path pathLength="1" d="M4 26 C 120 14, 260 30, 380 20 S 540 12, 596 22"/></svg>');
    h2.querySelector('em').parentElement.append(pen);
    // the two choices as large cards
    const mail = row.querySelector('span');
    row.innerHTML = '';
    // r16 (package 01): the page's one arrow (css/btn-options.css draws it), and both cards end in a mail to Lisière with
    // the subject filled in. Stay went back up to Stays and Build back up to the configurator: a loop, since the Book
    // links up there led here
    const AR = '<i class="ui-ar" aria-hidden="true"></i>', to = (mail && mail.textContent.trim()) || 'bonjour@lisiere.example';
    row.append(el('la-card', 'a', `<small>01</small><b>Séjourner</b><em>Choisir un site et des dates</em>${AR}`), el('la-card', 'a', `<small>02</small><b>Faire construire</b><em>Parlez-nous de votre terrain</em>${AR}`));
    row.children[0].href = `mailto:${to}?subject=Booking`; row.children[1].href = `mailto:${to}?subject=A%20build`;
    // round four: the address read as a placeholder ("bonjour@lisiere.example"): the link keeps the address, the words say
    // what it does
    if (mail) { const m = el('la-mail', 'a', `<span class="bl">Nous écrire</span><span class="ar">${AR}</span>`); m.href = `mailto:${mail.textContent.trim()}`; m.title = mail.textContent.trim(); row.append(m); }
  }
  if (KEY === 'tonight') {
    ticker = el('la-ticker', 'p', '<span class="la-dot"></span><b>Tonight</b><span class="la-roll"></span>');
    const roll = ticker.querySelector('.la-roll');
    roll.innerHTML = SITES.concat([SITES[0]]).map(([n, c, w, f]) => `<span><i>${n}</i>${c} · ${w} · ${f}</span>`).join('');
    lede.after(ticker);
    // the buttons lean towards the pointer
    for (const b of row.querySelectorAll('.btn')) {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 14}px`); b.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 10}px`); });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    }
  }
  if (KEY === 'lantern') sec.append(el('la-light'));
  if (KEY === 'lantern') addEventListener('pointermove', (e) => { P.tx = e.clientX / innerWidth; P.ty = e.clientY / innerHeight; P.last = performance.now() / 1000; }, { passive: true });
  // the footer
  foot = document.querySelector('.foot');
  if (foot) {
    const sites = 'Grands Pins · Eau Dormante · Haut Mélèze · Vent Salé';
    // Sam, round sixteen: the footer brings nothing here, so one slim line; the headline, the two choices and the film carry it
    // round four: the same one row, larger and clearer, with the four sites as links to Stays, "Write to us" in place of
    // the address, Instagram and Privacy
    // round five: one type style across the row (the spaced caps of the sites), and no second "Write to us": the one in
    // the call to action, 270 px above, is the only one
    if (FOOT) {
      // r16, package 05: the real footer. Each site lands on its film in Stays (the journey's markers, as the hero's
      // Trouver votre site does), or on Stays itself under the other layouts. Voir les disponibilités and Start a build stay above
      const to = (i) => (document.getElementById(`st-at-${i}`) ? `#st-at-${i}` : '#stays');
      const where = [['Grands Pins', 'Forêt de pins'], ['Eau Dormante', 'Bord de lac'], ['Haut Mélèze', 'Crête de montagne'], ['Vent Salé', 'Littoral']];
      foot.classList.add('la-real'); document.body.classList.add('la-freal');
      foot.innerHTML = `<div class="la-fr"><div class="la-fr-brand"><span class="la-mark"><i></i><i></i><i></i><s></s></span><b>Lisière</b><span>Cabanes en pleine nature</span></div>
        <nav class="la-fr-sites" aria-label="Les quatre sites"><small>Les sites</small><ul>${where.map(([n, w], i) => `<li><a href="${to(i)}"><b>${n}</b><span>${w}</span></a></li>`).join('')}</ul></nav>
        <div class="la-fr-contact"><small>Contact</small><a class="la-fr-mail" href="mailto:bonjour@lisiere.example">bonjour@lisiere.example</a><span>Formulaire de démonstration</span></div></div>
        <div class="la-fr-bar ks-credits"><span class="ks-l1"><b>Concept Kota Studio</b> — site de démonstration, enseigne fictive. <a href="https://kotastudio.fr">kotastudio.fr</a></span><span class="ks-l2">Code d’origine : <a href="https://github.com/Sam1983Aing/ferrow-3d-landing" rel="noopener">github.com/Sam1983Aing/ferrow-3d-landing</a> (licence MIT, © 2026 Sam Aing, <a href="LICENSE">texte de la licence</a>)</span><span class="ks-l3">Crédits : three.js (MIT), GSAP (licence standard GreenSock), Lenis (MIT) · polices Barlow, Barlow Condensed, Edu SA Beginner, EB Garamond, Newsreader (SIL OFL) · visuels : scène 3D en code, aucune photo ni vidéo · tarifs, avis et chiffres non affichés : concept sans activité réelle</span></div>`;
      // r20 (Sam: "every element shown in one place, so we don't have to scroll past the start here section to see
      // the footer. It breaks the momentum... we're missing half of the cabin"): on a wide screen the footer sits inside
      // the last call's one screen, along the foot of the picture. On a phone there isn't room for the words, the two
      // choices and a footer in one screen, so it stays after the last call there
      const mq = matchMedia('(min-width: 761px)'), place = () => { if (mq.matches) sec.append(foot); else sec.after(foot); document.body.classList.toggle('la-fin', mq.matches); };
      place(); mq.addEventListener('change', place);
    } else if (KEY === 'lines') foot.innerHTML = `<div class="la-fslim"><span class="la-mark"><i></i><i></i><i></i><s></s></span><b>Lisière</b>
      <nav class="la-fsites" aria-label="Sites">${sites.split(' · ').map((n) => `<a href="#stays">${n}</a>`).join('')}</nav>
      <span class="la-fsep" aria-hidden="true"></span><span class="la-fplain">Instagram</span><span class="la-fplain">Privacy</span><span class="la-fc">© 2026</span></div>`;
    if (KEY === 'lines-cols') foot.innerHTML = `<div class="la-fcols"><div class="la-fbrand"><span class="la-mark"><i></i><i></i><i></i><s></s></span><b>Lisière</b><span>Cabanes en pleine nature</span></div>
      <div><small>Séjourner</small><a href="#stays">Grands Pins</a><a href="#stays">Eau Dormante</a><a href="#stays">Haut Mélèze</a><a href="#stays">Vent Salé</a></div>
      <div><small>Construire</small><a href="#build">Lisière 30</a><a href="#build">Lisière 50</a><a href="#build">Lisière 80</a></div>
      <div><small>Write to us</small><a href="mailto:bonjour@lisiere.example">bonjour@lisiere.example</a><span>Formulaire de démonstration</span></div></div>
      <div class="la-fbar"><span>© 2026 Lisière</span><span>Drawn at 1:50, built in about ten weeks</span><span>Privacy</span></div>`;
    if (KEY === 'tonight') { foot.innerHTML = `<div class="la-fline"><span>Lisière · Cabanes en pleine nature</span><span>${sites}</span><a href="mailto:bonjour@lisiere.example">bonjour@lisiere.example</a><span>© 2026</span></div><div class="la-big"><span class="o">LISIÈRE</span><span class="f">LISIÈRE</span></div>`; mark = foot.querySelector('.la-big'); }
    if (KEY === 'lantern') foot.innerHTML = `<div class="la-tb"><div class="c c1"><small>Projet</small><b>Lisière</b><span>Cabanes en pleine nature</span></div><div class="c"><small>Sites</small><span>${sites}</span></div><div class="c"><small>Contact</small><a href="mailto:bonjour@lisiere.example">bonjour@lisiere.example</a></div><div class="c"><small>Sheet</small><b>99 / 99</b></div><div class="c"><small>Scale</small><b>1:1</b></div><div class="c"><small>Date</small><b>2026</b></div></div>`;
  }
}

export function frame(T) {
  if (!KEY || !sec) return;
  const vh = innerHeight, r = sec.getBoundingClientRect();
  { const th = `${Math.round(document.querySelector('.top').getBoundingClientRect().height)}px`; if (document.body.style.getPropertyValue('--th') !== th) document.body.style.setProperty('--th', th); }
  if (KEY !== 'lines' && foot && foot.parentElement === sec) { const fh = `${Math.round(sec.getBoundingClientRect().bottom - foot.getBoundingClientRect().top + 30)}px`; if (sec.style.getPropertyValue('--fh') !== fh) sec.style.setProperty('--fh', fh); }
  // the section's arrival: 0 when its top is at the bottom of the screen, 1 once the headline has been on screen a while
  const hr = h2.getBoundingClientRect(), u = STILL ? 9 : (vh * 0.92 - hr.top) / (vh * 0.42) * 1.6;
  const k = (d, len = 1) => clamp((u - d) / len);
  if (kick) { const a = out3(k(0, 0.6)); kick.style.opacity = a.toFixed(3); kick.style.transform = `translateY(${((1 - a) * 10).toFixed(1)}px)`; }
  if (KEY === 'lines') {
    lines.forEach((l, i) => { const a = outE(k(0.15 + i * 0.22, 1)); l.style.transform = `translateY(${((1 - a) * 112).toFixed(2)}%)`; });
    if (pen) pen.querySelector('path').style.strokeDashoffset = (1 - out3(k(1.1, 0.8))).toFixed(4);
  } else {
    words.forEach((w, i) => { const a = out4(k(0.15 + i * 0.07, 0.8)); w.style.opacity = a.toFixed(3); w.style.transform = `translateY(${((1 - a) * 0.6).toFixed(3)}em)`; w.style.filter = KEY === 'lantern' && a < 1 ? `blur(${((1 - a) * 10).toFixed(2)}px)` : ''; });
  }
  const fade = (n, d) => { if (!n) return; const a = out3(k(d, 0.7)); n.style.opacity = a.toFixed(3); n.style.transform = `translateY(${((1 - a) * 14).toFixed(1)}px)`; };
  fade(lede, 0.9); fade(ticker, 1.1); fade(row, 1.25);
  if (KEY === 'lines') [...row.querySelectorAll('.la-card')].forEach((c, i) => { const a = out3(k(1.25 + i * 0.12, 0.7)); c.style.setProperty('--in', a.toFixed(3)); });
  if (ticker) {                                // one site every three seconds, rolling up
    const n = SITES.length, c = (T / 3) % n, i = Math.floor(c), f = ss(0.82, 1, c - i);
    ticker.querySelector('.la-roll').style.transform = `translateY(${(-(i + f) * 1.5).toFixed(3)}em)`;
  }
  if (KEY === 'lantern') {                     // the light follows the pointer, or wanders when it rests
    const now = performance.now() / 1000, idle = SHOOT || now - P.last > 2.5;
    const wx = 0.35 + 0.25 * Math.sin(T * 0.45), wy = 0.55 + 0.12 * Math.sin(T * 0.7 + 1);
    const gx = idle ? wx : P.tx, gy = idle ? wy : P.ty;
    if (SHOOT) { P.x = gx; P.y = gy; } else { P.x += (gx - P.x) * 0.08; P.y += (gy - P.y) * 0.08; }
    const lx = P.x * innerWidth - r.left, ly = P.y * vh - r.top;   // a warm pool of light over the picture, under the words
    sec.style.setProperty('--lx', `${lx.toFixed(0)}px`); sec.style.setProperty('--ly', `${ly.toFixed(0)}px`);
  }
  if (mark) {                                  // the big wordmark fills from the left as the page reaches its end
    const mr = mark.getBoundingClientRect(), f = clamp((vh - mr.top) / (mr.height * 0.95));
    mark.style.setProperty('--f', (STILL ? 1 : out3(f)).toFixed(4));
  }
}

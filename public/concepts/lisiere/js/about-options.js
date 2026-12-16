// Three layouts for About behind ?about= (Sam, Nov 23: "About Lisière, I love it. Here we're going to replace it with a
// video generation. Provide three options first, for the layout. I love the transition from the hero, the 3D
// perspective, onto About sliding up on top of it."). Without the switch the section is exactly as before.
// The film slot keeps its stand-in (the 3D cabin turning) until the Higgsfield film exists.
//   ?about=cinema   Cinema: the film comes first and full-bleed, its frame opening as it arrives, the headline on it
//   ?about=split    Split: the film stays put on the right while the story and the four numbers scroll by on the left
//   ?about=window   Window: the page slides up with a hole in it; through it you still see the maquette, the hole opens
//                   to the full screen and the maquette turns into the film
// Sam picked Split (review round eight). It is the About now: the section locks in for a while, the film plays on the
// right and the headline, the story and the four numbers sit on the left, all in one screen. ?about=now shows the old one.
// Round nine, inside Split: ?figs=ledger|row|film (how the four numbers look) and ?head=1|2|3 (the label and headline).
import './stats-options.js';   // the four numbers, three ways, behind ?stats= (nothing changes without it)
const QS = new URLSearchParams(''), QA = QS.get('about');
// Round two (page fixes): the production notes on the films (the Higgsfield tags, the prompts, "draft", the Seedance
// corner labels) read as "made by AI" to a visitor. They stay in the markup and show only with ?notes. This file is the
// first of the page's modules to run, so the class is on the body before anything is drawn.
if (QS.has('notes')) document.body.classList.add('notes');
export const KEY = QA === 'now' ? null : (QA || 'split');
export const FIGS = ['ledger', 'row', 'film'].includes(QS.get('figs')) ? QS.get('figs') : 'ledger';
export const HEAD = ['1', '2', '3'].includes(QS.get('head')) ? QS.get('head') : '1';
// Round ten (Sam: the Ledger, "more premium, same concept, add a little bit more"): ?ledger=draft|marks|dims
//   draft  the hairlines draw themselves, a red tick and a red index on each cell, the unit set apart in small caps
//   marks  a small line drawing for each number (north arrow, a gable, the moon, ten weeks as ten ticks)
//   dims   each number stands on a dimension line, like a measurement on the drawings; the weeks fill its ten ticks
// Sam picked Marks (review round ten); ?ledger=plain shows round nine's plain Ledger
// Round two (page fixes): the blind judges read Marks' line icons (pin, house, moon, bars) as a stock stats block. The
// default is now Index: the same cells and spacing, the icon's place taken by the cell's red index and a short hairline,
// like a reference on a drawing. ?ledger=marks brings the icons back.
export const LEDGER = ['draft', 'marks', 'dims', 'index'].includes(QS.get('ledger')) ? QS.get('ledger') : (QS.get('ledger') === 'plain' ? null : 'index');
const MARKS = [
  '<svg class="mark" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 26s-8-8.2-8-14a8 8 0 0 1 16 0c0 5.8-8 14-8 14z" pathLength="1"/><circle cx="14" cy="12" r="2.8" pathLength="1"/></svg>',
  '<svg class="mark" viewBox="0 0 28 28" aria-hidden="true"><path d="M4 25V12.5L14 4l10 8.5V25z" pathLength="1"/><path d="M11 25v-7h6v7" pathLength="1"/></svg>',
  '<svg class="mark" viewBox="0 0 28 28" aria-hidden="true"><path d="M18.5 4.5a9.5 9.5 0 1 0 5 14.2A8 8 0 0 1 18.5 4.5z" pathLength="1"/><path d="M8 6.5v3M6.5 8h3" pathLength="1"/></svg>',
  '<svg class="mark wk" viewBox="0 0 28 28" aria-hidden="true"><path d="M2 21h24" pathLength="1"/>' + Array.from({ length: 10 }, (_, i) => `<rect x="${2.2 + i * 2.4}" y="11" width="1.4" height="7"/>`).join('') + '</svg>',
];
const HEADS = {
  // round five: on a desktop the headline sets in three lines (the breaks hide on a phone), so it fills the column and
  // the numbers follow the story without a dead band of paper between them
  1: { kick: '<span class="mk"></span><span>Lisière</span><span class="est">Une seule équipe</span>', h2: 'Chaque cabane,<br class="ab-br"> dessinée, bâtie<br class="ab-br"> <em>et tenue par nous.</em>' },
  2: { kick: '<span>About us</span><span class="est">Une seule équipe, quatre sites</span>', h2: 'One team, from the first sketch <em>to the last guest.</em>' },
  3: { kick: '<span class="stamp"><svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 3h9v9H3zM14 3h9v9h-9zM3 14h9v9H3z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M14 14l9 9" stroke="#c8372d" stroke-width="1.3"/></svg>Lisière</span>', h2: 'We build the cabins <em>we would want to stay in.</em>' },
};
// round five: "yours." was left alone on the last line on a phone; the last three words stay together
const LEDE = 'Nous dessinons chaque cabane nous-mêmes, la construisons avec notre propre équipe et prenons soin de celles et ceux qui y séjournent. Sur nos sites, ou\u00a0sur\u00a0le\u00a0vôtre.';
export const on = ['cinema', 'split', 'window'].includes(KEY);
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

let sec = null, film = null, cut = null, track = null, tLock = null, vid = null;
// the About film: the Seedance 2.5 draft (Nov 23), fetched whole and played from memory (the local server has no byte
// ranges, without them a video can't seek). In ?shoot the frame waits for the film to reach the page clock's time.
// draft 2 (Nov 24): shot 2 rewritten after Sam's note on the bird and the hand through the wall; ?film=1 plays draft 1
// the 4K finish of draft 2 (Sam approved it in round fourteen, Nov 24), scaled to 1200 wide for the page: media/about-film-web.mp4
const FILM_SRC = { 1: 'media/about-film-draft.mp4', 2: 'media/about-film-draft2.mp4', s2: 'media/about-film-shot2-draft.mp4', old: 'media/about-film-web.mp4' }[QS.get('film')] || (QS.get('media') === 'orig' ? 'media/about-film-web-s2.mp4' : `media/opt/about-film-${typeof matchMedia === 'function' && matchMedia('(max-width: 760px)').matches ? 'm' : 'd'}.mp4`), SHOOT = QS.has('shoot');   // round seventeen: shot 2 finished in 4K and spliced in (?film=old for the beam shot)
function loadFilm() {
  return;   // Kota : film retiré, la scène 3D reste
  vid = document.createElement('video'); vid.className = 'film-v'; vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = 'auto';
  film.prepend(vid);
  (window.lsk_film || ((f) => f()))(() => fetch(FILM_SRC).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))).then((b) => { vid.src = URL.createObjectURL(b); vid.load(); }).catch(() => { vid.remove(); vid = null; }), film);   // Dec 4: waits until About is near; the lighter copy (media/opt, ?media=orig the original)   // r13: queued until the 3D is up (index.html, __film), one film at a time
  vid.addEventListener('loadeddata', () => {
    film.classList.add('has-film');
    const t = film.querySelector('.tag'); if (t) t.innerHTML = QS.get('film') ? '<b>Higgsfield film · draft</b><span>Seedance 2.5, 15 seconds, three shots in one: drawn, built, lived in. 480p draft ' + QS.get('film') + '.</span>' : '<b>Higgsfield film · 4K</b><span>Seedance 2.5, 15 seconds, three shots in one prompt: drawn, built, lived in. The approved draft, finished in 4K.</span>';
    const si = film.querySelector('.si'); if (si) si.textContent = QS.get('film') ? 'Seedance 2.5 draft' : 'Seedance 2.5 · 4K';
  });
}
export function mount() {
  if (!on) return;
  document.body.classList.add('about-opt', `about-${KEY}`);
  sec = document.getElementById('about');
  const head = sec.querySelector('.about-head'); film = sec.querySelector('.about-film'); const figs = sec.querySelector('.figs');
  const el = (cls, tag = 'div') => { const d = document.createElement(tag); d.className = cls; return d; };
  if (KEY === 'cinema') {
    const wrap = el('about-cine'); film.before(wrap); wrap.append(film);
    head.classList.add('cine-over'); film.append(head);
  } else if (KEY === 'split') {
    // one screen that locks in: a tall track, the grid sticky inside it
    const pin = el('ab-pin'), grid = el('ab-split'), left = el('split-text'), right = el('split-film');
    head.before(pin); pin.append(grid); grid.append(left, right); left.append(head, figs); right.append(film);
    document.body.classList.add(`figs-${FIGS}`, `head-${HEAD}`);
    const H = HEADS[HEAD], k = head.querySelector('.kick'); k.innerHTML = H.kick; k.className = `kick ab-kick k${HEAD}`;
    head.querySelector('h2').innerHTML = H.h2; head.querySelector('.lede').textContent = LEDE;
    if (FIGS === 'film') film.append(figs);
    loadFilm();
    figs.querySelectorAll('dd').forEach((dd) => { const m = dd.textContent.match(/^([\d,]+)(.*)$/); if (m) { dd.dataset.n = m[1].replace(/,/g, ''); dd.dataset.suf = m[2]; } });
    if (LEDGER && FIGS === 'ledger') {
      document.body.classList.add('ledger-x', `ledger-${LEDGER}`);
      figs.querySelectorAll('div').forEach((d, i) => {
        const dd = d.querySelector('dd'), unit = (dd.dataset.suf || '').trim();
        dd.innerHTML = `<b class="n">${dd.textContent}</b>${unit ? `<span class="u">${unit}</span>` : ''}`; dd.dataset.suf = '';
        d.insertAdjacentHTML('afterbegin', `<span class="tk"></span><i class="ix">${String(i + 1).padStart(2, '0')}</i>`);
        if (LEDGER === 'marks') d.insertAdjacentHTML('afterbegin', MARKS[i]);
        if (LEDGER === 'dims') dd.insertAdjacentHTML('afterend', `<span class="dim">${i === 3 ? '<s></s>'.repeat(10) : ''}</span>`);
      });
    }
  } else if (KEY === 'window') {
    track = el('about-track'); const stage = el('about-stage');
    head.before(track); track.append(stage); stage.append(film);
    cut = document.createElement('canvas'); cut.className = 'cut'; film.prepend(cut);
    const cap = el('win-cap'); cap.innerHTML = '<p class="kick"><span>La maquette</span><i></i><span>La vraie</span></p>'; film.append(cap);
  }
}

// filmOpts: the stand-in's view for time T. view(canvas, opts): draws the 3D into a canvas (sections.js).
export function frame(T, covered, view, filmOpts) {
  if (!on || !sec) return;
  const vh = innerHeight, u = (T % 8) / 8;
  film.style.setProperty('--p', u.toFixed(4));
  if (KEY === 'cinema') {
    const r = film.parentElement.getBoundingClientRect(), k = ss(vh, vh * 0.25, r.top);     // the frame opens as it arrives
    film.style.setProperty('--i', `${((1 - k) * 6).toFixed(2)}vw`); film.style.setProperty('--r', `${((1 - k) * 14).toFixed(1)}px`);
    const o = ss(0.55, 0.95, k); const over = film.querySelector('.cine-over'); over.style.opacity = o.toFixed(3); over.style.transform = `translateY(${((1 - o) * 24).toFixed(1)}px)`;
    if (covered && r.bottom > 0 && r.top < vh) view(film.querySelector('canvas:not(.cut)'), filmOpts(T));
  } else if (KEY === 'split') {
    // the numbers count up once, when the section locks in
    const fg = sec.querySelector('.figs').getBoundingClientRect();
    if (tLock === null && fg.top < vh * 0.85 && fg.bottom > 0) tLock = T;
    const c = tLock === null ? 0 : clamp((T - tLock) / 1.5);
    sec.querySelectorAll('.figs dd').forEach((dd, i) => {
      if (!dd.dataset.n) return; const e = clamp(c * 1.25 - i * 0.08), v = Math.round(+dd.dataset.n * (1 - Math.pow(1 - e, 3)));
      const el = dd.querySelector('.n') || dd, txt = v.toLocaleString('en-US') + dd.dataset.suf; if (el.textContent !== txt) el.textContent = txt;
      if (LEDGER) {                                                      // the lines and marks draw in, cell after cell
        const cell = dd.parentElement, d = tLock === null ? 0 : clamp((T - tLock - i * 0.14) / 0.9);
        cell.style.setProperty('--d', (1 - Math.pow(1 - d, 3)).toFixed(3));
        cell.querySelectorAll('.wk rect, .dim s').forEach((t, j) => t.classList.toggle('on', j < v));
      }
    });
    const r = film.getBoundingClientRect();
    const onScreen = r.bottom > 0 && r.top < vh;
    if (vid && vid.readyState >= 2) {                                    // the film: plays while on screen, follows the page clock in a reel
      if (SHOOT) { const t = T % vid.duration; if (Math.abs(vid.currentTime - t) > 0.02) { window.lsk_vidWait = new Promise((res) => vid.addEventListener('seeked', res, { once: true })); vid.currentTime = t; } }
      else if (onScreen && vid.paused) vid.play().catch(() => {}); else if (!onScreen && !vid.paused) vid.pause();
      film.style.setProperty('--p', (vid.currentTime / vid.duration).toFixed(4));
    } else if (covered && onScreen) {
      // until the film is in: the stand-in, framed for a tall frame (a wider lens, further back, the whole cabin in it)
      const o = filmOpts(T); view(film.querySelector('canvas'), { ...o, orbit: { ...o.orbit, fov: 34, dist: o.orbit.dist * 1.45 } });
    }
  } else if (KEY === 'window') {
    const t = track.getBoundingClientRect(), p = clamp(-t.top / Math.max(1, t.height - vh));
    const phone = innerWidth < 761, g = ss(0.04, 0.62, p), x = ss(0.5, 0.86, p);
    const w0 = phone ? 0.9 : 0.84, h0 = phone ? 0.62 : 0.84 * innerWidth * 9 / 21 / vh;
    film.style.width = `${(lerp(w0, 1, g) * 100).toFixed(2)}vw`; film.style.height = `${(lerp(h0, 1, g) * 100).toFixed(2)}vh`;
    film.style.setProperty('--r', `${((1 - g) * 10).toFixed(1)}px`);
    cut.style.opacity = (1 - x).toFixed(3);
    const tag = film.querySelector('.tag'), si = film.querySelector('.si'), cap = film.querySelector('.win-cap');
    tag.style.opacity = si.style.opacity = x.toFixed(3); cap.style.opacity = (ss(0.02, 0.12, p) * (1 - ss(0.4, 0.55, p))).toFixed(3);
    const r = film.getBoundingClientRect(), vis = covered && r.bottom > 0 && r.top < vh;
    // through the hole: the hero's last frame, the whole screen rendered and only the part behind the hole copied in
    if (vis && x < 0.999) view(cut, { s: 0.44, walk: true, out: 1, T: 99, cut: true });
    if (vis && x > 0.001) view(film.querySelector('canvas:not(.cut)'), filmOpts(T));
  }
}

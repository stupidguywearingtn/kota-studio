// Three layouts for the four sites, behind ?stays= (Sam, Nov 23: "the stays, the four sites, could be much more; here
// we'll have a nice video of each site; three layouts"). Without the switch the section is as before.
//   ?stays=reel     Reel: one big film frame, the four sites as tabs under it; it plays one after another
//   ?stays=journey  Journey: the section holds and the scroll slides four tall films sideways, the middle one plays
//   ?stays=map      Map: a drawn map of the north with the four sites and their drive times; the film of the site
//                   you're on plays beside it as the scroll walks from one to the next
// The films are the 3D stand-ins until the Higgsfield films exist.
// r14 (Sam, after r13: "after we scan every floor, instead of scrolling and the next one coming in, the next
// section can come right away as an overlay from the right side to the left, and introduce that section"): on a desktop,
// while the 50's plan is pinned (body.px-pinned, js/plan-options.js), the Journey's stage slides in over it from the
// right edge through the first screen of its track (the lead), then the four films travel exactly as before.
const QS = new URLSearchParams('');
export const KEY = QS.get('stays') === 'now' ? null : ['reel', 'journey', 'map'].includes(QS.get('stays')) ? QS.get('stays') : 'journey';   // Sam's pick, round twelve
export const on = !!KEY;
const SHOOT = QS.has('shoot');
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const FILM = 9;
// Journey, round four: where each card rests along the pinned scroll (0 to 1). Three moves of 0.11, eased in and out;
// cards 2 and 3 rest for 0.2 each, card 4 for the rest. Card 1 rests while the stage scrolls in, before it pins.
const MOVES = [[0.005, 0.115], [0.315, 0.425], [0.625, 0.735]];
const dwell = (p) => MOVES.reduce((k, [a, b]) => k + ss(a, b, p), 0);
// ?sfilm=draft: the four Higgsfield site films (Seedance 2.5 drafts, round seventeen) in place of the 3D stand-ins.
// Only the card in front plays (several live videos make Chrome cap the page at 30 fps), the others hold a still.
// Sam's pick, round eighteen: the films are the page (?sfilm=off for the 3D stand-ins)
const SFILM = false;   // Kota : films retirés (licence non claire), la scène 3D sert de visuel
// Dec 4, Sam: "instead of having video, can you generate images instead? Nice images of the models in the forest. It's
// only for a landing page, we don't really need video, a nice image will do the job." Four stills from Higgsfield (Nano
// Banana 2.1, each film's own frame and the cabin's photo as references), 2.1 MB for the four on a laptop and 0.7 MB on a
// phone against 24.3 and 11.1 MB of film. ?sfilm=film brings the films back, ?sfilm=off the 3D stand-in.
const SSTILL = SFILM && QS.get('sfilm') !== 'film';
const STILLS = ['tallmoss', 'still-water', 'high-larch', 'saltwind'];
const STAGS = ['Grands Pins à l’heure dorée. Une Lisière 50 au bout du sentier moussu, dans les pins.', 'Eau Dormante à l’aube. Une Lisière 50 au bout de son ponton, dans la brume du matin.', 'Haut Mélèze sur la crête. Une Lisière 30 entre les bouleaux, au-dessus de la vallée.', 'Vent Salé dans les dunes. Une Lisière 80 au bout du platelage, face à la mer.'];
// round eighteen: retaken so the camera always goes in by the main door, the glazed front gable (Sam's picks17 note); Eau Dormante waits for its retake
// round nineteen: all four retaken (in by the glazed front gable) and finished in 1080p (Sam approved)
// Dec 4 (final checkup): lighter copies from tools/encode-films.sh, 1080p for wide screens and 720p for phones, which
// show them at 312 x 338 (30.5 MB for the four became 24.3 on a laptop and 11.1 on a phone). ?media=orig: the originals.
const ORIG = QS.get('media') === 'orig', MOB = typeof matchMedia === 'function' && matchMedia('(max-width: 760px)').matches;
const FILMS = ['tallmoss', 'still-water', 'high-larch', 'saltwind'].map((s) => ORIG ? `media/stay-${s}-1080.mp4` : `media/opt/stay-${s}-${MOB ? 'm' : 'd'}.mp4`);
const FTAGS = ['Grands Pins à l’heure dorée. Le sentier jusqu’à une Lisière 50, et l’entrée par sa porte vitrée.', 'Eau Dormante à l’aube. Le long du ponton, puis à travers la façade vitrée d’une Lisière 50.', 'Haut Mélèze sur la crête. Depuis la vallée, à travers le pignon vitré d’une Lisière 30.', 'Vent Salé dans les dunes. Le platelage jusqu’à une Lisière 80, et l’entrée par ses portes vitrées.'];
let vids = [], stills = [], onI = -1, onT = 0;
const SITES = [
  { n: 'Grands Pins', w: 'Forêt de pins', t: '2 h 10', at: [38, 62] },
  { n: 'Eau Dormante', w: 'Bord de lac', t: '2 h 40', at: [57, 40] },
  { n: 'Haut Mélèze', w: 'Crête de montagne', t: '3 h 30', at: [24, 22] },
  { n: 'Vent Salé', w: 'Littoral', t: '4 h', at: [80, 26] },
];
let sec = null, cards = [], screen = null, tabs = [], pick = -1, pickT = 0, track = null, row = null, mapEl = null, count = null;
// round five: prev and next beside the counter. They are plain in-page links, so the page's own smooth scroll (main.js)
// takes them; each points at a marker in the track placed where that card is at rest (the middle of its rest).
const REST = [0, 0.215, 0.525, 0.8];
let stNav = null, stAt = [], stArw = [], stAtH = '', stage = null;
// the lead: the stage slides in over the pinned plan for one screen before the journey starts (a phone, reduced motion
// and the other plan layouts keep the old way in). The slide is done at 85 % of it, the rest is a short rest on Grands Pins.
const lead = () => (document.body.classList.contains('px-pinned') && innerWidth > 760 ? innerHeight : 0);
const SLIDE_END = 0.85;
const el = (cls, tag = 'div') => { const d = document.createElement(tag); d.className = cls; return d; };

export function mount() {
  if (!KEY) return;
  document.body.classList.add('st-opt', `sx-${KEY}`);   // sx-: st-reel and st-map are element classes too
  sec = document.getElementById('stays');
  const grid = sec.querySelector('.site-grid'); cards = [...grid.querySelectorAll('.site')];
  if (KEY === 'reel') {
    const wrap = el('st-reel'); grid.before(wrap); grid.style.display = 'none';
    screen = el('st-screen ph'); screen.innerHTML = '<canvas></canvas><i class="bar"></i><p class="tag"><b>Rendu 3D</b><span></span></p><div class="st-cap"><p class="w"></p><h3></h3><p class="d"></p></div>';
    const t = el('st-tabs'); t.innerHTML = cards.map((c, i) => `<button type="button" data-i="${i}"><i></i><b>${SITES[i].n}</b><span>${SITES[i].w} · ${SITES[i].t}</span><em>${(c.querySelector('.row span') || {}).textContent || ''}</em></button>`).join('');
    wrap.append(screen, t); tabs = [...t.querySelectorAll('button')];
    tabs.forEach((b) => b.addEventListener('click', () => { pick = +b.dataset.i; pickT = performance.now(); }));
  } else if (KEY === 'journey') {
    track = el('st-track'); stage = el('st-stage'); row = el('st-row'); count = el('st-count');
    // the cards slide inside a still frame that fades them out softly before the headline (Sam, round sixteen: "we see
    // that straight edge and some blur on top, the effect is not clean")
    const clip = el('st-clip');
    grid.before(track); track.append(stage); stage.append(clip, count); clip.append(row); cards.forEach((c) => row.append(c)); grid.remove();
    // the head stays pinned on the left of the same screen while the cards travel past it (Sam, Nov 24: "the headline
    // can sit on the left and freeze, and then the scrolling can appear, so we have a clear visual of that section")
    const head = sec.querySelector('.sec-head'); if (head) { head.classList.add('st-head'); stage.prepend(head); }
    stAt = REST.map((_, j) => { const m = el('st-at', 'i'); m.id = `st-at-${j}`; m.setAttribute('aria-hidden', 'true'); track.append(m); return m; });
    stNav = el('st-nav'); stNav.innerHTML = '<a class="st-arw prev" href="#st-at-0" aria-label="Site précédent"><i aria-hidden="true"><b class="ui-ar ui-ar-back"></b></i></a><a class="st-arw next" href="#st-at-1" aria-label="Site suivant"><i aria-hidden="true"><b class="ui-ar"></b></i></a>';   // r16: the page's one arrow, turned round for back
    stage.append(stNav); stArw = [...stNav.querySelectorAll('a')];
    // three lines in a narrower column, so the eye goes to the pictures (Sam, round sixteen)
    const h2 = head && head.querySelector('h2'); if (h2) h2.innerHTML = 'Une pinède, <br>un lac, <em>une crête <br>ou la côte.</em>';
    if (SSTILL) {
      document.body.classList.add('st-films', 'st-stills');
      stills = cards.map((c, j) => {
        const ph = c.querySelector('.ph'), im = document.createElement('img');
        im.className = 'st-film st-still'; im.alt = STAGS[j]; im.decoding = 'async'; im.loading = 'lazy';
        im.src = `media/stays-stills/${STILLS[j]}-${MOB ? 'm' : 'd'}.jpg`;
        ph.querySelector('canvas').after(im);
        const tag = ph.querySelector('.tag span'); if (tag) tag.textContent = STAGS[j];
        const si = ph.querySelector('.si'); if (si) si.remove();
        return im;
      });
    } else if (SFILM) {
      document.body.classList.add('st-films');
      vids = cards.map((c, j) => {
        const ph = c.querySelector('.ph'), v = document.createElement('video');
        v.className = 'st-film'; v.muted = true; v.playsInline = true; v.loop = !SHOOT; v.preload = 'auto';
        (window.lsk_film || ((f) => f()))(() => fetch(FILMS[j]).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))).then((b) => { v.src = URL.createObjectURL(b); v.load(); }).catch(() => { v.src = FILMS[j]; }), ph);   // r13: queued until the 3D is up (index.html, __film), one film at a time   // whole, so it seeks on any server
        v.addEventListener('loadeddata', () => { if (v.paused && v.currentTime === 0 && onI !== j) v.currentTime = 1.2; }, { once: true });   // a still from the exterior until it plays
        ph.querySelector('canvas').after(v);
        const tag = ph.querySelector('.tag span'); if (tag) tag.textContent = FTAGS[j];
        const si = ph.querySelector('.si'); if (si) si.remove();
        return v;
      });
    }
  } else if (KEY === 'map') {
    track = el('st-track'); const stage = el('st-stage'), left = el('st-map'), right = el('st-right');   // (no lead here)
    grid.before(track); track.append(stage); stage.append(left, right); cards.forEach((c) => right.append(c)); grid.remove();
    left.innerHTML = mapSVG(); mapEl = left;
  }
}
function mapSVG() {
  // a drawn north: a coastline on the right, lakes, a ridge, the city at the foot, a dashed road to each site
  const pins = SITES.map((s, i) => `<g class="pin" data-i="${i}" transform="translate(${s.at[0]} ${s.at[1]})"><path class="road" d="M${50 - s.at[0]} ${92 - s.at[1]} Q${(50 - s.at[0]) * 0.4} ${(92 - s.at[1]) * 0.55} 0 0"/><rect x="-1.6" y="-1.6" width="3.2" height="3.2"/><text x="3.2" y="1.2">${s.n}</text><text class="t" x="3.2" y="4.6">${s.t}</text></g>`).join('');
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-label="Map of the four sites">
    <path class="sea" d="M88 0 C80 14 92 22 84 34 C78 44 90 52 86 64 C83 74 94 84 90 100 L100 100 L100 0 Z"/>
    <path class="coast" d="M88 0 C80 14 92 22 84 34 C78 44 90 52 86 64 C83 74 94 84 90 100"/>
    <ellipse class="lake" cx="58" cy="44" rx="7" ry="3.2" transform="rotate(-18 58 44)"/><ellipse class="lake" cx="44" cy="30" rx="3.4" ry="1.6"/><ellipse class="lake" cx="30" cy="54" rx="2.6" ry="1.3"/>
    <path class="ridge" d="M8 30 L14 22 L18 26 L24 16 L30 24 L34 20 L40 28"/><path class="ridge" d="M12 34 L18 28 L22 31 L27 24 L33 30"/>
    ${Array.from({ length: 26 }, (_, i) => { const x = 14 + (i * 37) % 56, y = 46 + (i * 23) % 34; return `<path class="tree" d="M${x} ${y} l1 -2.4 l1 2.4 z"/>`; }).join('')}
    <g class="city" transform="translate(50 92)"><circle r="1.6"/><text x="3" y="1.2">The city</text></g>
    ${pins}
  </svg>`;
}

// view(canvas, opts): draws the 3D; SNAPS: the stills; pushed(snap, u): the slow push of a film stand-in
export function frame(T, covered, view, SNAPS, pushed) {
  if (!KEY || !sec) return;
  const vh = innerHeight, u = (T % FILM) / FILM;
  if (KEY === 'reel') {
    // one after another, a click holds a site for a while
    let i = Math.floor(T / FILM) % 4; if (pick >= 0 && performance.now() - pickT < FILM * 1000 * 2) i = pick;
    tabs.forEach((b, j) => { b.classList.toggle('on', j === i); b.style.setProperty('--p', j === i ? u.toFixed(4) : '0'); });
    const c = cards[i], cap = screen.querySelector('.st-cap');
    if (cap.dataset.i !== String(i)) { cap.dataset.i = i; cap.querySelector('.w').textContent = c.querySelector('.w').textContent; cap.querySelector('h3').textContent = c.querySelector('h3').textContent; cap.querySelector('.d').textContent = (c.querySelector('.site-cap > p:not(.w):not(.row)') || {}).textContent || ''; screen.querySelector('.tag span').textContent = c.querySelector('.tag span').textContent; }
    screen.style.setProperty('--p', u.toFixed(4));
    const r = screen.getBoundingClientRect();
    if (covered && r.bottom > 0 && r.top < vh) view(screen.querySelector('canvas'), pushed(SNAPS[`t${i}`], u));
  } else {
    const t = track.getBoundingClientRect(), ld = KEY === 'journey' ? lead() : 0, p = clamp((-t.top - ld) / Math.max(1, t.height - vh - ld));
    if (KEY === 'journey') {
      // the slide: the stage pins at the top of the track and comes in from the right edge, its leading edge shadowed
      const e = ld ? ss(0, SLIDE_END, -t.top / ld) : 1;
      stage.style.transform = e < 1 ? `translate3d(${((1 - e) * (innerWidth + 120)).toFixed(1)}px, 0, 0)` : '';   // 120: its shadow starts off the screen too
      if (stage.dataset.lead !== String(ld)) stage.dataset.lead = ld;   // the nav lands at the end of the lead (main.js landY)
    }
    // round four: each card parks, centred, for a stretch of scroll, then the track moves on to the next (it slid on
    // a straight line before and never rested). The first card rests while the stage arrives, the last as it leaves.
    const k = KEY === 'journey' ? dwell(p) : p * 3, i = Math.min(3, Math.round(k));
    if (KEY === 'journey') {
      // the card on show sits just right of the pinned head (centred on a phone, where the head is above the cards)
      const w = cards[0].getBoundingClientRect().width, gap = 28, head = sec.querySelector('.st-head');
      const x0 = innerWidth < 761 || !head ? innerWidth / 2 - w / 2 : head.getBoundingClientRect().right - stage.getBoundingClientRect().left + 8;   // in the stage, which may be sliding
      row.style.transform = `translateX(${(x0 - k * (w + gap)).toFixed(1)}px)`;
      cards.forEach((c, j) => { c.classList.toggle('on', j === i); c.querySelector('.ph').style.setProperty('--p', j === i ? u.toFixed(4) : '0'); });
      // round two: the card that is leaving fades (its words first, then its picture) before it reaches the head's edge;
      // round four: sooner and all the way, so nothing half faded sits against the copy
      cards.forEach((c, j) => { const rel = k - j; c.style.setProperty('--lv', ss(0, 0.28, rel).toFixed(3)); c.style.setProperty('--lvc', ss(0, 0.12, rel).toFixed(3)); });
      count.innerHTML = `<b>0${i + 1}</b> / 04`;
      if (stNav) {
        const H = t.height - vh - ld;   // the markers sit where each card rests (the page scrolls 64 px short of a target), after the lead
        const key = `${H.toFixed(1)}/${ld}`; if (key !== stAtH) { stAtH = key; stAt.forEach((m, j) => { m.style.top = `${(ld + REST[j] * H + 64).toFixed(1)}px`; }); }
        stArw.forEach((a, j) => { const to = j ? i + 1 : i - 1, off = to < 0 || to > 3; a.classList.toggle('off', off); a.setAttribute('aria-disabled', off ? 'true' : 'false'); a.tabIndex = off ? -1 : 0; if (!off) a.setAttribute('href', `#st-at-${to}`); });
      }
    } else {
      cards.forEach((c, j) => { const o = clamp(1 - Math.abs(k - j) * 2.4); c.style.opacity = o.toFixed(3); c.style.visibility = o < 0.01 ? 'hidden' : 'visible'; c.querySelector('.ph').style.setProperty('--p', j === i ? u.toFixed(4) : '0'); });
      mapEl.querySelectorAll('.pin').forEach((g, j) => g.classList.toggle('on', j === i));
    }
    const ph = cards[i].querySelector('.ph'), r = ph.getBoundingClientRect();
    const seen = covered && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < innerWidth;
    if (vids.length) filmFrame(T, i, seen);
    else if (stills.length) { /* a still covers the card: nothing to draw */ }
    else if (seen) view(ph.querySelector('canvas'), pushed(SNAPS[`t${i}`], u));
  }
}

// the film of the card in front: from the start each time a card comes in front, paused when the section is out of view;
// under ?shoot it follows the page clock frame by frame and holds the still until the video has seeked
function filmFrame(T, i, seen) {
  if (i !== onI) {
    onI = i; onT = T;
    vids.forEach((v, j) => { if (j !== i && !SHOOT) { v.pause(); if (v.readyState > 0) v.currentTime = 1.2; } });
    if (!SHOOT) { vids[i].currentTime = 0; if (seen) vids[i].play().catch(() => {}); }
  }
  const v = vids[i];
  if (!SHOOT) { if (!seen && !v.paused) v.pause(); else if (seen && v.paused) v.play().catch(() => {}); return; }
  if (!v.duration) return;
  const t = Math.min((T - onT) % v.duration, v.duration - 0.05);
  if (Math.abs(v.currentTime - t) > 0.02) { window.lsk_vidWait = new Promise((res) => v.addEventListener('seeked', res, { once: true })); v.currentTime = t; }
}

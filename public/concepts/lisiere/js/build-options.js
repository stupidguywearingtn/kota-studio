// Three layouts for Build with us, behind ?build= (Sam, Nov 23: "three nice creative layouts to replace it; here a
// nice time lapse of one of the models"). Without the switch the section is as before.
//   ?build=timeline    Ten weeks: the section holds and the scroll is the build: weeks 0 to 10 along a timeline, the
//                      cabin going up with them, the four steps as milestones; the price panel beside it
//   ?build=studio      Studio: a dark full-width stage, the cabin large in the middle, 30 50 80 as big numbers to pick
//                      from, the add-ons and the price over the stage
//   ?build=commission  Commission: the time-lapse film on the left (the 3D rebuilding on a loop until the Higgsfield
//                      film exists), on the right a short numbered brief: the cabin, the add-ons, where, the price
const QS = new URLSearchParams('');
export const KEY = QS.get('build') === 'now' ? null : ['timeline', 'studio', 'commission'].includes(QS.get('build')) ? QS.get('build') : 'timeline';   // Sam's pick, round twelve
export const on = !!KEY;
// the Higgsfield time lapse (Seedance 2.5 draft, Nov 24) in the Timeline, played by the scroll, behind ?lapse=:
//   ?lapse=film   the film fills the view while the weeks go by, the 3D takes over at week 10 to pick add-ons
//   ?lapse=inset  the 3D goes up as before, the film runs beside it in a small frame, "the real one"
// ?lapse=now is the Timeline with the 3D alone. Encoded with a key frame on every frame so it can seek as fast as you scroll.
// Sam picked Inset in round fourteen (Nov 24): the default now, ?lapse=now for the 3D alone
export const LAPSE = false && KEY === 'timeline' && QS.get('lapse') !== 'now' ? (['film', 'inset'].includes(QS.get('lapse')) ? QS.get('lapse') : 'inset') : null;
// Dec 4 (final checkup): a 480 x 270 copy for its 191 x 108 inset, still a key frame on every frame (4.6 MB became 2.5)
const LAPSE_SRC = QS.get('media') === 'orig' ? 'media/build-timelapse-scrub.mp4' : 'media/opt/build-lapse.mp4', SHOOT = QS.has('shoot');
// Round fifteen (Sam, Nov 24: "we see that big headline, then we're freezing at the building phase, but the headline
// disappears... and the material should be on the same view, right now it feels like its own section"): the head and
// the materials join the pinned Timeline screen, three ways, behind ?bview=. Without it the Timeline is as before.
//   ?bview=column  Column: the head and the six materials in a column on the left, the builder and the price beside it
//   ?bview=strip   Strip: the head across the top, the builder in the middle, the materials as a slim strip along the
//                  bottom that light up as the build reaches the phase where each one goes on
//   ?bview=under   Under: the head over the price panel on the right, the materials as a row of small swatches under it
// Sam's pick, round fifteen (Nov 24): the default now, =now for the old one
export const BVIEW = KEY === 'timeline' && QS.get('bview') !== 'now' ? (['column', 'strip', 'under'].includes(QS.get('bview')) ? QS.get('bview') : 'under') : null;
// when each material goes on, as build progress (piles 0, floor .16, walls .32, roof .48, glass .63, fit-out .79):
// charred larch, standing seam, spruce, oak, limestone, linen and wool, in the order the chips are painted
const MAT_AT = [0.32, 0.48, 0.36, 0.17, 0.8, 0.86];
let mats = null;
let lapse = null, lapseBox = null, lapseOn = 0;
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
let sec = null, track = null, line = null;
const el = (cls, tag = 'div') => { const d = document.createElement(tag); d.className = cls; return d; };

export function mount() {
  if (!KEY) return;
  document.body.classList.add('bo-opt', `bx-${KEY}`);   // bx-: bo-studio is an element class too
  sec = document.getElementById('build');
  const grid = sec.querySelector('.xb-grid'), view = sec.querySelector('.xb-view'), panel = sec.querySelector('.xb-panel'), steps = sec.querySelector('.steps');
  if (KEY === 'timeline') {
    track = el('bo-track'); const stage = el('bo-stage'), main = el('bo-main');
    grid.before(track); track.append(stage); stage.append(main, panel); main.append(view);
    line = el('bo-line'); line.innerHTML = '<div class="bo-weeks">' + Array.from({ length: 11 }, (_, w) => `<span style="left:${w * 10}%">${w}</span>`).join('') + '</div><i class="bo-fill"></i>'
      + [...steps.querySelectorAll('li')].map((li, i) => `<div class="bo-ms m${i}${i % 2 ? ' r2' : ''}" style="left:${[0, 12, 55, 100][i]}%"><b>${li.querySelector('b').textContent}</b><span>${li.querySelector('h3').textContent}</span></div>`).join('');
    main.append(line); steps.style.display = 'none'; grid.style.display = 'none';
    if (BVIEW) {
      document.body.classList.add('bv-opt', `bv-${BVIEW}`);
      const head = sec.querySelector('.sec-head'); mats = sec.querySelector('.mats-row');
      head.classList.add('bv-head'); if (mats) mats.classList.add('bv-mats');
      // pinned low on the screen, the page's scroll reveal would leave the materials half faded: they show with the stage
      if (mats) mats.querySelectorAll('.rv').forEach((e) => e.classList.remove('rv'));
      if (BVIEW === 'column') { const side = el('bv-side'); stage.prepend(side); side.append(head); if (mats) side.append(mats); }
      else if (BVIEW === 'strip') { stage.prepend(head); if (mats) stage.append(mats); }
      else { (innerWidth < 761 ? stage : panel).prepend(head); if (mats) panel.append(mats); }   // on a phone the head goes above the cabin
    }
    if (LAPSE) {
      lapseBox = el(`bo-lapse bo-lapse-${LAPSE}`); lapseBox.innerHTML = `<p class="bo-ltag"><b>Higgsfield film · draft</b><span>${LAPSE === 'film' ? 'Seedance 2.5 time lapse: piles, frame, walls, roof, glass, the first night. The scroll plays it.' : 'The real one'}</span></p>`;
      // round two: the production tag above shows only with ?notes; the inset keeps a plain caption of its own
      if (LAPSE === 'inset') lapseBox.insertAdjacentHTML('beforeend', '<p class="bo-lcap"><i></i>Accéléré</p>');
      lapse = document.createElement('video'); lapse.muted = true; lapse.playsInline = true; lapse.preload = 'auto'; lapseBox.prepend(lapse);
      view.append(lapseBox);
      // the local server has no byte ranges, so the film is fetched whole and played from memory (it can seek then)
      (window.lsk_film || ((f) => f()))(() => fetch(LAPSE_SRC).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))).then((b) => { lapse.src = URL.createObjectURL(b); lapse.load(); }).catch(() => { lapseBox.remove(); lapse = null; }), lapseBox);   // r13: queued until the 3D is up (index.html, __film), one film at a time
    }
  } else if (KEY === 'studio') {
    const stage = el('bo-studio'); grid.before(stage); stage.append(view, panel); grid.style.display = 'none';
    const nums = el('bo-nums'); nums.innerHTML = ['30', '50', '80'].map((n, i) => `<button type="button" data-tier="${i}">${n}<small>Lisière</small></button>`).join('');
    stage.append(nums);
  } else if (KEY === 'commission') {
    const wrap = el('bo-comm'), film = el('bo-film'), brief = el('bo-brief');
    grid.before(wrap); wrap.append(film, brief); film.append(view); brief.append(panel); grid.style.display = 'none';
    view.insertAdjacentHTML('beforeend', '<p class="bo-tag"><b>Rendu 3D</b><span>Une cabane, des pieux vissés à la première nuit.</span></p>');
    const labs = panel.querySelectorAll('.xb-lab'); if (labs[0]) labs[0].innerHTML = '<b>01</b> Choisir une cabane'; if (labs[1]) labs[1].innerHTML = '<b>02</b> Options';
    const where = el('bo-where'); where.innerHTML = '<p class="xb-lab"><b>03</b> Où est votre terrain</p><div class="bo-regions">' + ['Lakes', 'Forêt de pins', 'Mountains', 'Littoral'].map((r, i) => `<button type="button"${i === 0 ? ' class="on"' : ''}>${r}</button>`).join('') + '</div>';
    panel.querySelector('.xb-total').before(where);
    where.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { where.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); }));
  }
}
// returns the build progress (0 to 1) the scroll asks for, or null to let the configurator run on its own clock
// round two: the tiers and the add-ons say whether they are picked (sections.js sets .on, this mirrors it for screen readers)
function pressed() {
  if (!sec) return;
  for (const b of sec.querySelectorAll('[data-tier], [data-add]')) { const v = b.classList.contains('on') ? 'true' : 'false'; if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v); }
}
export function scrub() {
  pressed();
  if (KEY !== 'timeline' || !track) return null;
  const t = track.getBoundingClientRect(), p = clamp(-t.top / Math.max(1, t.height - innerHeight));
  const u = clamp((p - 0.06) / 0.86);
  line.style.setProperty('--p', u.toFixed(4));
  line.querySelectorAll('.bo-ms').forEach((m, i) => m.classList.toggle('on', u >= [0, 0.12, 0.55, 0.999][i]));
  if (BVIEW === 'strip' && mats) mats.querySelectorAll('.chips li').forEach((li, i) => { const k = ss(MAT_AT[i] - 0.03, MAT_AT[i] + 0.05, u); li.style.setProperty('--k', k.toFixed(3)); li.classList.toggle('on', k > 0.5); });
  if (lapse && lapse.readyState >= 1 && lapse.duration) {
    const t = Math.min(u, 0.999) * (lapse.duration - 0.05);
    if (Math.abs(lapse.currentTime - t) > 0.02) {
      if (SHOOT) { window.lsk_vidWait = new Promise((res) => lapse.addEventListener('seeked', res, { once: true })); lapse.currentTime = t; }
      else if (!lapse.seeking) lapse.currentTime = t;
    }
    // film: it fills the view until week 10, then the 3D takes over; inset: it shows once the piles are in
    lapseOn = LAPSE === 'film' ? 1 - ss(0.955, 1, u) : ss(0.02, 0.08, u);
    // round five: the inset faded in on the scroll, so for a stretch the drawing's lines showed through it. It is always
    // opaque now: once the piles are in it wipes in from the left on its own clock (css/build-options.css), like the
    // scan elsewhere on the page, and it is never seen half transparent
    if (LAPSE === 'inset') lapseBox.classList.toggle('in', u > 0.03);
    else lapseBox.style.opacity = lapseOn.toFixed(3);
  }
  return u;
}
// the commission film loops the build every few seconds, like a time lapse
export const loop = () => KEY === 'commission' ? 7.5 : 0;

// the film covers the whole view: no need to draw the 3D under it
export const viewHidden = () => LAPSE === 'film' && lapseOn > 0.999;

// Three ways to present the three cabins, behind ?cabins= (Sam, Nov 23: "find three ways to present the three sizes,
// try three different layouts"). Without the switch the section is as before (the maquette with arrows, then the cards).
//   ?cabins=select    Selector: the maquette on the left, one cabin's details on the right, three tabs under the view
//   ?cabins=lineup    Line-up: the three side by side at one scale, each its own 3D view, the one you point at turns
//   ?cabins=sequence  Sequence: the section holds while the scroll turns the maquette from the 30 to the 50 to the 80,
//                     each cabin's details changing beside it
// Round seventeen (Sam, Nov 24: "we scroll past the headline and then we're stuck on the content, it feels disconnected,
// have everything inside the same viewport, three options"): behind ?cview=, layered on Sequence, the section's head stays
// in the pinned screen with the cabins the whole time.
//   ?cview=column   Column: the head on top of the left column, the cabin's details under it, the big view on the right
//   ?cview=banner   Banner: the head across the top, then 30 / 50 / 80 as an index with the current one filling in red,
//                   then the details and the view side by side
//   ?cview=overlay  Overlay: the view fills the pinned screen, the head sits on a paper panel top left, the cabin's
//                   details on a card bottom left, 30 / 50 / 80 bottom right
// The big view can show a photo of each cabin instead of the 3D: media/cabin-30.jpg, -50, -80, used when they exist.
// Round eighteen (Sam picked Overlay, picks17: "the three cards are all over the place... the container more centred
// vertically, toward the left... three new options from the overlay option, to make it cleaner"). Overlay is the default
// now (?cview=now brings back plain Sequence). Three cleaner Overlays put head, index and card in one block, vertically
// centred on the left, over the photo edge to edge:
//   ?cview=panel    One panel: one paper panel holds the head, the 30 / 50 / 80 index and the cabin's card, top to bottom
//   ?cview=rail     Index rail: the 30 / 50 / 80 stand as tabs in a slim rail, the head and the card in a column beside it
//   ?cview=caption  On the photo: no cards, the words sit straight on the photo over a soft dark shade from the left
import * as CP from './cphoto-options.js';
import * as CW from './cwalk-options.js';
const QS = new URLSearchParams('');
export const KEY = QS.get('cabins') === 'now' ? null : ['select', 'lineup', 'sequence'].includes(QS.get('cabins')) ? QS.get('cabins') : 'sequence';   // Sam's pick, round twelve
export const on = !!KEY;
export const ownsMaq = KEY === 'sequence' || KEY === 'lineup';      // these draw the cabins themselves
const SHOOT = QS.has('shoot');
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const NUM = ['30', '50', '80'];
let sec = null, cards = [], tabs = [], hover = -1, track = null, maqCv = null;
const CV_ALL = ['column', 'banner', 'overlay', 'panel', 'rail', 'caption'];
export const CVIEW = KEY !== 'sequence' || QS.get('cview') === 'now' ? null : CV_ALL.includes(QS.get('cview')) ? QS.get('cview') : 'caption';   // Sam's pick, round eighteen: On the photo
const BLOCK = ['panel', 'rail', 'caption'].includes(CVIEW);
let index = [], photos = [], maqName = null;
const viewEl = () => maqCv.parentElement;   // the view the photos sit in
const LINE = ['Pour une ou deux personnes', 'Pour une famille', 'Pour un groupe'];
// r16, package 05 (Sam approved it on 2 Dec, "layout items"): a shorter cabins column. The judges counted nine items
// stacked over a heavy shade (kicker, title, lede, index, name, text, plan, plan note, four figures). Now the column is
// the title, the 30 / 50 / 80 index and one short card: the size and who it sleeps, one sentence on what it is (the
// lede's larch for each cabin merged in), and the two ways in, stay in one or have one built, with their prices. The
// name lives in the index, the plan goes (the 50's full plan follows two screens later), the shade is lighter and only
// sits behind the words. The index is a set of tabs now: on a desktop a click scrolls to that cabin's stop, on a phone
// a tap swaps the photo and the card (the phone column showed all three cards with three plans, one under the other,
// and said "Lisière 30" and "for one or two" two and three times). ?cabcol=now brings back the column as it was.
export const CC = CVIEW === 'caption' && QS.get('cabcol') !== 'now';
// Dec 3, Sam (on About, "Every cabin, drawn, built and run by us"): "this section, when it transitions, comes overlaid on
// top of the hero. But when we transition to the cabins, I don't want it to scroll one after another. I want the cabins
// fixed behind it, and 'every cabin drawn, built and run by us' just scrolls away. The transition from the hero, but in
// reverse." Wide screens: the cabins run starts a screen early, under About, already pinned on the 30; About lifts off
// it with a shadow on its lower edge (the page's top edge over the hero has the same one), a shade on the cabins eases
// off as it goes, and the cabins' head inks in once About has uncovered it. Phones keep the plain scroll (their cabins
// column does not pin). ?abx=now brings back the plain scroll on wide screens too.
export const ABX = CVIEW === 'caption' && QS.get('abx') !== 'now';
let abxShade = null, abxHead = null, abxOpen = true, abxLead = -1;
const TEXT = [
  'Une cabane en A en mélèze grisé. Une pièce sous le toit, le lit face au vitrage, un poêle à bois et une terrasse.',
  'Un pignon en mélèze brûlé. La pièce voûtée, une chambre, une mezzanine pour deux, le sauna et la douche extérieure.',
  'Un long pignon bas en mélèze naturel. Deux chambres, une mezzanine pour quatre, une table pour huit et une terrasse couverte.',
];
const STOP = [0.08, 0.5, 0.92];          // where each cabin rests along the pinned run (k is whole there)
let pick = 0, kPh = 0, ccAt = [], ccGo = null, ccAtKey = '', lastT = null;
const ccPhone = () => innerWidth < 761;
function ccSelect(i, viaKey) {
  i = Math.max(0, Math.min(NUM.length - 1, i));
  if (ccPhone()) pick = i;                                                       // a phone swaps the photo and the card
  else if (ccGo) { ccGo.setAttribute('href', `#cc-at-${i}`); ccGo.click(); }   // a desktop scrolls to that stop (main.js's smooth scroll)
  if (viaKey) index[i].focus();
}
function ccMount(sec, head) {
  document.body.classList.add('cc');
  const ix = sec.querySelector('.cv-index');
  ix.setAttribute('role', 'tablist'); ix.setAttribute('aria-label', 'Les trois cabanes');
  index.forEach((t, i) => {
    t.setAttribute('role', 'tab'); t.id = `cc-tab-${i}`; t.setAttribute('aria-label', `Lisière ${NUM[i]}, ${LINE[i].toLowerCase()}`);
    t.addEventListener('click', () => ccSelect(i));
    t.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: NUM.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); ccSelect(to, true); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ccSelect(i); }
    });
  });
  // the stops, as anchors main.js can scroll to: each sits where its cabin rests, less the header (placed in frame)
  const track = sec.querySelector('.co-track');
  ccAt = NUM.map((_, i) => { const m = document.createElement('i'); m.className = 'cc-at'; m.id = `cc-at-${i}`; m.setAttribute('aria-hidden', 'true'); track.append(m); return m; });
  ccGo = document.createElement('a'); ccGo.className = 'cc-go'; ccGo.href = '#cc-at-0'; ccGo.tabIndex = -1; ccGo.setAttribute('aria-hidden', 'true'); track.append(ccGo);
  // each card: the size and who it sleeps, one sentence, the two ways in
  cards.forEach((c, i) => {
    const dd = [...c.querySelectorAll('dd')].map((d) => d.textContent.trim());
    const d = c.querySelector('.d'); if (!d) return;
    c.setAttribute('role', 'tabpanel'); c.setAttribute('aria-labelledby', `cc-tab-${i}`);
    d.textContent = TEXT[i];
    const unit = (s) => s.replace('m²', '<span class="cc-u">m²</span>');
    d.insertAdjacentHTML('beforebegin', `<p class="cc-fig">${unit(dd[0] || '')} <i aria-hidden="true">·</i> ${dd[1] || ''} couchages</p>`);
    d.insertAdjacentHTML('afterend', `<p class="cc-acts">
      <a class="cc-act" href="#stays"><span class="cc-l">Y séjourner</span><span class="cc-p">tarifs sur demande</span><i class="ui-ar" aria-hidden="true"></i></a>
      <a class="cc-act" href="#build"><span class="cc-l">La faire construire</span><span class="cc-p">sur devis</span><i class="ui-ar" aria-hidden="true"></i></a></p>`);
  });
}

export function mount() {
  if (!KEY) return;
  document.body.classList.add('cab-opt', `cab-${KEY}`);
  sec = document.getElementById('cabins');
  const maqEl = sec.querySelector('.maq'), models = sec.querySelector('#models');
  const el = (cls, tag = 'div') => { const d = document.createElement(tag); d.className = cls; return d; };
  // the cards are written by sections.js (mount); add a big numeral to each once they exist
  const decorate = () => { cards = [...models.querySelectorAll('.model')]; cards.forEach((c, i) => { if (!c.querySelector('.co-num')) c.insertAdjacentHTML('afterbegin', `<span class="co-num">${NUM[i]}</span>`); }); };
  decorate();
  if (KEY === 'select') {
    const grid = el('co-select'), left = el('co-left'), right = el('co-right');
    maqEl.before(grid); grid.append(left, right); left.append(maqEl); right.append(models);
    const t = el('co-tabs'); t.innerHTML = cards.map((c, i) => `<button type="button" data-i="${i}"><b>Lisière ${NUM[i]}</b><span>${['Pour une ou deux personnes', 'Pour une famille', 'Pour un groupe'][i]}</span></button>`).join('');
    left.append(t); tabs = [...t.querySelectorAll('button')];
  } else if (KEY === 'lineup') {
    maqEl.style.display = 'none';
    cards.forEach((c, i) => { const ph = c.querySelector('.ph'); ph.dataset.snap = `x${i}`; c.addEventListener('mouseenter', () => (hover = i)); c.addEventListener('mouseleave', () => (hover = -1)); });
  } else if (KEY === 'sequence') {
    track = el('co-track'); const stage = el('co-stage'), left = el('co-left'), right = el('co-right');
    maqEl.before(track); track.append(stage); stage.append(left, right); left.append(models); right.append(maqEl);
    maqCv = maqEl.querySelector('canvas'); maqName = maqEl.querySelector('.maq-name');
    if (track.nextElementSibling && track.nextElementSibling.id === 'inside') { document.body.classList.add('co-hold'); CW.mount(stage); }
    if (ABX) { document.body.classList.add('abx'); abxShade = el('abx-shade', 'i'); abxShade.setAttribute('aria-hidden', 'true'); stage.append(abxShade); }
    if (CVIEW) {
      document.body.classList.add(`cv-${CVIEW}`); if (BLOCK) document.body.classList.add('cv-ovb');
      const head = sec.querySelector('.sec-head');
      if (head) { head.classList.add('cv-head'); (CVIEW === 'column' ? left : stage).prepend(head); }
      if (CVIEW !== 'column') {                  // 30 / 50 / 80, the current one filling in red
        const ix = el('cv-index'); ix.innerHTML = NUM.map((n, i) => `<span><b>${n}</b><em>${LINE[i]}</em><i></i></span>`).join('');
        (CVIEW === 'banner' ? head : right).after(ix); index = [...ix.children];
        if (BLOCK && head) {                     // one block on the left: head, index and card read top to bottom
          const block = el('cv-block'); stage.prepend(block);
          if (CVIEW === 'rail') { const col = el('cv-col'); block.append(ix, col); col.append(head, left); }
          else block.append(head, ix, left);
          if (CVIEW === 'caption') maqEl.querySelector('.maq-view').append(el('cv-shade'));
        }
      }
      if (CC) ccMount(sec, head);
    }
    // a photo of each cabin, when there is one, instead of the 3D
    const view = maqEl.querySelector('.maq-view');
    CW.setPhotos(photos);   // ?cwalk=drawn: the 80's photo is where the change into the walk starts
    // Kota : photos retirées (licence non claire), la maquette 3D reste
  }
  // the plans are scaled to fill their frames now, so the note says what each one is
  cards.forEach((c, i) => { const sn = c.querySelector('.scale-note'); if (sn) sn.textContent = `Plan · la cabane ${['4,6 × 8,0', '5,6 × 10,8', '6,4 × 15,0'][i]} m, avec ses terrasses`; });
}
// go(i): turn the section's maquette to cabin i (sections.js passes it in)
let goTo = null;
export function bind(go) { goTo = go; tabs.forEach((b) => b.addEventListener('click', () => goTo(+b.dataset.i))); }

// view: draws the 3D into a canvas; SNAPS: the stills; maq: the maquette's state { i, phi }
export function frame(T, covered, view, SNAPS, maq) {
  if (!KEY || !sec) return;
  const vh = innerHeight;
  if (KEY === 'select') {
    tabs.forEach((b, i) => b.classList.toggle('on', i === maq.i));
  } else if (KEY === 'lineup') {
    // the card you point at turns slowly; in a reel the three take turns
    let live = hover; if (SHOOT) live = Math.floor((T % 12) / 4);
    cards.forEach((c, i) => c.classList.toggle('on', i === live));
    if (live >= 0 && covered) {
      const c = cards[live], ph = c.querySelector('.ph'), r = ph.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) { const sn = SNAPS[`x${live}`]; view(ph.querySelector('canvas'), { ...sn, T: T + 99, orbit: { ...sn.orbit, yaw: sn.orbit.yaw + 0.32 * Math.sin(T * 0.45) } }); }
    }
  } else if (KEY === 'sequence') {
    // the run ends one screen early: the last photo then holds while the walk slides up over it (Sam, Nov 24: no gap)
    // ?cwalk=lift has no hold: the cabins lift away from the walk as soon as the 80 has had its rest
    const hold = innerWidth > 760 && document.body.classList.contains('co-hold') && !CW.noHold() ? vh : 0;
    // ?abx: the first screen of the run is About lifting off the pinned 30, so the run itself starts a screen later
    const lead = ABX && innerWidth > 760 ? vh : 0;
    const t = track.getBoundingClientRect(), p = clamp((-t.top - lead) / Math.max(1, t.height - vh - hold - lead));
    if (ABX) abxFrame(t, vh, lead);
    // three stops with a hold at each: the 30, the 50, the 80
    let k = ss(0.18, 0.42, p) + ss(0.58, 0.82, p);
    const phone = innerWidth < 761, ccPh = CC && phone;
    // package 05, phone: the tabs pick the cabin, not the scroll (the phone column doesn't pin), and the photo eases across
    if (ccPh) {
      if (window.lsk_ccScript) { let s0 = pick; for (const [at, i] of window.lsk_ccScript) if (T >= at) s0 = i; pick = s0; }   // recordings: taps on a clock
      const dt = lastT === null ? 1 : clamp(T - lastT, 0, 0.1);
      // ?cphoto=: the change plays on a clock (the shader eases it), so a tap shows the whole transition
      if (CP.KEY) kPh += Math.sign(pick - kPh) * Math.min(Math.abs(pick - kPh), dt / CP.PHONE_SECS);
      else { kPh += (pick - kPh) * (1 - Math.exp(-dt * 9)); if (Math.abs(pick - kPh) < 0.002) kPh = pick; }
      k = kPh;
    }
    lastT = T;
    const phi = (-90 + 90 * k) * Math.PI / 180, idx = Math.round(k);
    maq.i = idx; maq.phi = phi;
    if (ccPh) cards.forEach((c, i) => { c.classList.toggle('cc-on', i === pick); c.style.opacity = '1'; c.style.transform = 'none'; c.style.visibility = 'visible'; });
    else cards.forEach((c, i) => { const o = phone ? 1 : clamp(1 - Math.abs(k - i) * 2.2); c.style.opacity = o.toFixed(3); c.style.transform = `translateY(${((i - k) * 26).toFixed(1)}px)`; c.style.visibility = o < 0.01 ? 'hidden' : 'visible'; });
    // the view's label follows the cabin on show (it stayed on the 50 before)
    if (maqName && maqName.dataset.i !== String(idx)) {
      const c = cards[idx], dd = [...c.querySelectorAll('dd')].map((d) => d.textContent);
      maqName.dataset.i = String(idx);
      // package 05: the tab above already says who it is for, so the photo says the name, the size and the beds once
      maqName.innerHTML = CC ? `<b>Lisière ${NUM[idx]}</b><span>${(dd[0] || '').replace('m²', '<span class="cc-u">m²</span>')} · ${dd[1] || ''} couchages</span>`
        : `<b>Lisière ${NUM[idx]}</b><span>${LINE[idx]} · ${dd[0] || ''} · ${dd[1] || ''} couchages</span>`;
    }
    index.forEach((it, i) => { it.classList.toggle('on', i === idx); it.style.setProperty('--f', clamp(1 - Math.abs(k - i)).toFixed(3)); });
    if (CC) {
      const sel = ccPh ? pick : idx;
      index.forEach((it, i) => { const on = i === sel; if (it.getAttribute('aria-selected') !== String(on)) { it.setAttribute('aria-selected', String(on)); it.tabIndex = on ? 0 : -1; } });
      // the stops' anchors: where each cabin rests, less the header, so main.js's link scroll lands on it
      const hb = Math.round(document.querySelector('header.top')?.getBoundingClientRect().bottom || 0), run = Math.max(1, t.height - vh - hold - lead);
      const key = `${Math.round(run)}/${hb}/${lead}`;
      if (key !== ccAtKey) { ccAtKey = key; ccAt.forEach((m, i) => { m.style.top = `${(lead + STOP[i] * run + hb).toFixed(1)}px`; }); }
    }
    // photos (when they exist) cross-fade with the cabin on show; the 3D is drawn only while it can be seen
    // with all three photos, a clean cross-fade: the next photo fades in over the one on show, never through the 3D
    let ph = 0;
    if (photos.filter(Boolean).length === NUM.length && t.top < vh * 3 && t.bottom > -vh) CP.warm(viewEl(), photos);   // ?cphoto=: get ready ahead
    if (photos.filter(Boolean).length === NUM.length) {
      let i0 = Math.min(NUM.length - 1, Math.floor(k)), u = k - i0;
      // ?cphoto=: each change gets its own straight window of the scroll (about 0.7 of a screen, the shader eases it),
      // since the step's own ease squeezed it into a quarter of that; a phone keeps its tap clock (k there)
      if (CP.active() && !ccPh) {
        const a = clamp((p - 0.14) / 0.32), b = clamp((p - 0.54) / 0.32);
        if (b > 0) { i0 = b >= 1 ? 2 : 1; u = b >= 1 ? 0 : b; } else { i0 = a >= 1 ? 1 : 0; u = a >= 1 ? 0 : a; }
      }
      // a canvas over the photos plays the change, the photo on show stays under it
      const f = CP.draw(viewEl(), photos, i0, u) ? 0 : CP.active() ? 0 : ss(0.2, 0.8, k - i0);   // no canvas: the cross-fade
      photos.forEach((im, i) => { im.style.zIndex = String(1 + i); im.style.opacity = (i === i0 ? 1 : i === i0 + 1 ? f : 0).toFixed(3); });
      ph = 1;
    } else photos.forEach((im, i) => { if (!im) return; const o = clamp(1 - Math.abs(k - i) * 1.6); im.style.opacity = o.toFixed(3); ph += o; });
    const r = maqCv.getBoundingClientRect();
    if (ph < 0.999 && covered && r.bottom > 0 && r.top < vh) view(maqCv, { s: 0.44, walk: true, T: T + 99, turn: phi });
  }
}

// ?abx: About lifting off the pinned cabins (wide screens). t: the run's box, lead: the screen About takes to leave
function abxFrame(t, vh, lead) {
  const stage = track.firstElementChild;
  if (abxLead !== lead) { abxLead = lead; stage.dataset.lead = String(lead); }   // main.js: the Cabins link lands once About has gone
  if (!lead) { if (abxShade) abxShade.style.opacity = '0'; abxOpen = true; return; }
  const rev = clamp(-t.top / vh);                        // 0: About covers the pinned 30, 1: it has gone
  const o = 0.55 * (1 - ss(0, 1, rev));
  if (abxShade && abxShade.dataset.o !== o.toFixed(3)) { abxShade.dataset.o = o.toFixed(3); abxShade.style.opacity = o.toFixed(3); }
  // the head: its entrance played while About still hid it, so it inks in again once About's edge has passed it
  if (!abxHead) abxHead = sec.querySelector('.sec-head h2');
  if (!abxHead) return;
  const hr = abxHead.getBoundingClientRect(), edge = t.top + vh;   // About's lower edge on the screen
  const open = edge < hr.top + hr.height * 0.45;
  if (open && !abxOpen && window.lsk_hlAgain) window.lsk_hlAgain(abxHead);
  abxOpen = open;
}

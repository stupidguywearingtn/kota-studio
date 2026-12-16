// Three progress rails for the story, behind ?rail= (round fifteen). Sam, Nov 24: "the tracking progress at the bottom as
// well. Maybe provide 3 options that is more clean, more architecture." Without the switch the page is unchanged.
//   ?rail=scale  a drawing's scale bar: a two-row checker that fills with the scroll, each beat named over its tick,
//                numbered under it, 1:50 at the end
//   ?rail=dim    a dimension string: a hairline with slashed ticks at every beat, the names as dimension text over each
//                span, the run so far in red
//   ?rail=block  the sheets' own title block as a strip: the mark, sheet 03 of 05, the drawing's name, the scale and the
//                progress in its own cell
// The beats are read from #rail (its li and their --w), so the options follow if the story's beats change. main.js keeps
// driving #rail (opacity, --p, .on); this module hides it and mirrors that state into its own strip each frame.
const QS = new URLSearchParams('');
// Sam's pick, round fifteen (Nov 24): the default now, =now for the old one
export const KEY = QS.get('rail') === 'now' ? null : ['scale', 'dim', 'block'].includes(QS.get('rail')) ? QS.get('rail') : 'block';
export const on = !!KEY;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const two = (n) => String(n).padStart(2, '0');
let rail = null, box = null, sig = '', beats = [], parts = {};

export function mount() {
  if (!KEY) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/rail-options.css'; document.head.append(l);
  document.body.classList.add('rx-on', `rx-${KEY}`);
  rail = document.getElementById('rail');
  box = document.createElement('div'); box.className = `rx rx-${KEY}`; box.setAttribute('aria-hidden', 'true');
  rail.after(box);
}

// the beats as they are now: name, start and end (0 to 1 of the story's scroll)
function read() {
  const lis = [...rail.children], w = lis.map((li) => parseFloat(li.style.getPropertyValue('--w')) || 1), tot = w.reduce((a, b) => a + b, 0);
  let x = 0; return lis.map((li, i) => { const a = x / tot; x += w[i]; return { name: li.textContent.trim(), a, b: x / tot }; });
}
const pct = (v) => `${(v * 100).toFixed(3)}%`;

function build() {
  beats = read(); sig = beats.map((b) => b.name + b.a.toFixed(4)).join('|');
  const n = beats.length; let h = '';
  if (KEY === 'scale') {
    h += '<div class="rx-names">' + beats.map((b, i) => `<span style="left:${pct(b.a)}"><i></i>${b.name}</span>`).join('') + '</div>';
    h += '<div class="rx-bar"><i class="rx-fill"></i><i class="rx-at"></i>' + beats.slice(1).map((b) => `<b style="left:${pct(b.a)}"></b>`).join('') + '</div>';
    h += '<div class="rx-nums">' + beats.map((b, i) => `<span style="left:${pct(b.a)}">${two(i + 1)}</span>`).join('') + '<span class="rx-end">Scale 1:50</span></div>';
  } else if (KEY === 'dim') {
    h += '<div class="rx-line"><i class="rx-run"></i><i class="rx-dot"></i></div>';
    h += [0, ...beats.map((b) => b.b)].map((x) => `<b class="rx-tk" style="left:${pct(x)}"></b>`).join('');
    h += beats.map((b) => `<span class="rx-lb" style="left:${pct((b.a + b.b) / 2)}">${b.name}</span>`).join('');
    h += '<span class="rx-ms"></span>';
  } else {
    h += '<div class="rx-c rx-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="9"/><rect x="13.5" y="1.5" width="9" height="9"/><rect x="1.5" y="13.5" width="9" height="9"/><line x1="13.5" y1="13.5" x2="22.5" y2="22.5"/></svg><span>Lisière</span></div>';
    h += `<div class="rx-c rx-sheet"><small>Feuille</small><b><span class="v">01</span> / ${two(n)}</b></div>`;
    h += '<div class="rx-c rx-draw"><small>Dessin</small><b class="v"></b></div>';
    h += '<div class="rx-c rx-sc"><small>Échelle</small><b>1:50</b></div>';
    h += '<div class="rx-c rx-prog"><small>Avancement</small><div class="rx-pb"><i class="rx-fill"></i>' + beats.slice(1).map((b) => `<b style="left:${pct(b.a)}"></b>`).join('') + '</div></div>';
    h += '<div class="rx-c rx-pct"><b class="v">0</b><small>%</small></div>';
  }
  box.innerHTML = h;
  parts = {
    names: [...box.querySelectorAll('.rx-names span, .rx-lb')], ms: box.querySelector('.rx-ms'),
    sheet: box.querySelector('.rx-sheet .v'), draw: box.querySelector('.rx-draw .v'), pct: box.querySelector('.rx-pct .v'),
  };
  parts.last = { ri: -1, pc: -1 };
}

export function frame(raw, ri) {
  if (!KEY || !box) return;
  if (!beats.length || sig !== read().map((b) => b.name + b.a.toFixed(4)).join('|')) build();
  const p = clamp(raw), o = rail.style.opacity;
  box.style.opacity = o === '' ? '0' : o;
  box.style.setProperty('--p', p.toFixed(4));
  const i = clamp(ri, 0, beats.length - 1);
  if (parts.last.ri !== i) {
    parts.last.ri = i;
    parts.names.forEach((s, j) => { s.classList.toggle('on', j === i); s.classList.toggle('past', j < i); });
    if (parts.ms) { const b = beats[i]; parts.ms.textContent = `${two(i + 1)} / ${two(beats.length)}`; parts.ms.style.left = pct((b.a + b.b) / 2); }
    if (parts.sheet) parts.sheet.textContent = two(i + 1);
    if (parts.draw) parts.draw.textContent = beats[i].name;
  }
  if (parts.pct) { const pc = Math.round(p * 100); if (pc !== parts.last.pc) { parts.last.pc = pc; parts.pct.textContent = pc; } }
}

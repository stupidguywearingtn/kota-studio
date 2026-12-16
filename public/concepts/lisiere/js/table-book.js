const _dbg = {};   // Kota : anciens outils de mise au point, gardés en local (aucun crochet global)
// Le carnet as the guestbook on the Lisière 50's table, behind ?gl=table (r20). Sam, 3 Dec: "that book sits on
// the main table of the Lisière 50, in the living room by the fireplace... the page can rotate slightly to show some
// testimonial, and as we scroll toward the last section the camera goes outside from the living room and shows the
// frame that is in the Start here from the outside view. One continuous motion." And: "that book can sit there since
// the beginning inside the walkthrough... in the testimonial section the focus can be on that customer's testimonial."
//
// Two parts:
//  - the book itself, on the oak table by the stove. It is added to the scene once and shown only in the walk-through's
//    and this section's views (js/sections.js view(), api.book), so the story on the desk never sees it.
//  - the section (wide screens): Le carnet becomes a tall scroll track over a fixed canvas. The camera reads the
//    left page and the right, a page turns to the next spread, then the camera stands up from the table, crosses the
//    room, goes out through the front door and turns on the path to the front view the last call ends on (the frame of
//    our dusk film), while the last call's words and footer scroll up over it. On a phone the Cabin book stays.
// Skills (MengTo/Skills d84065d): 3d-paper-material (fibre and tooth in the page, toasted edges, ink, the paper's own
// thickness as a page block; its note that a page-turning book needs its own bend rig), 3d-cloth-material (a woven cover
// with sheen, folds integrated from an angle so length is kept: the same trick bends the turning page), 3d-virtual-tour
// (timed Hermite keys, the route through the real door, one camera owner), control-camera-lenses (focus on the page).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HX, HZ, FFL } from './house.js';

const QS = new URLSearchParams('');
// Sam approved it (picks17, Dec 3): the default on a wide screen. ?gl=book for the Cabin book, ?gl=now for the cards
export const ON = !QS.get('gl') || QS.get('gl') === 'table';
const WIDE = () => typeof matchMedia === 'function' && matchMedia('(min-width: 761px)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const io = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const rng = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---- the book ---------------------------------------------------------------------------------------------------------
// In its own frame: the spine runs along x (away from the reader at the table's -x side), the spread across z (the right
// page on +z), y up from the table top. A guestbook a little under A4 open: two pages 18.5 x 25 cm.
const PW = 0.185, PH = 0.25, ST = 0.011, CT = 0.003, OV = 0.006;     // page width, height, block, board, overhang
const TOP = CT + ST;                                                 // the page surface over the table
// where it lies: the oak table (x 1.7 to 2.5, z 5.9 to 7.3, top 0.75 over the floor). The runner down its middle is
// set from end to end (carafe, glasses, the fruit bowl, candles, the birch vase), so the book lies on the near side, in
// front of a chair, where someone sat down to write in it
export const AT = { x: 1.82, z: 6.62, y: FFL + 0.7545, yaw: -0.035 };   // on the runner's thickness where they overlap
const PAGES = [
  { when: 'Le réveil', sign: 'L’équipe Lisière', q: 'Le lit fait face aux arbres. Le matin, le café se prend dans la lumière, sans se presser.' },
  { when: 'La mezzanine', sign: 'L’équipe Lisière', q: 'La mezzanine est le coin préféré des enfants. Le ponton est à quelques pas, pour une baignade au réveil.' },
  { when: 'Le sauna', sign: 'L’équipe Lisière', q: 'Le sauna regarde vers l’ouest : allumez-le une heure avant le coucher du soleil.' },
  { when: 'La grande table', sign: 'L’équipe Lisière', q: 'Une longue table pour huit, la mer juste derrière les dunes. De quoi se retrouver vraiment.' },
];

// codex: The warm rag sheet is prepared once before the guest writes across its fibres.
function pageCanvas(gutterLeft, seed) {
  const W = 1024, H = Math.round(W * PH / PW), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), R = rng(seed);
  c.fillStyle = '#f0e9d6'; c.fillRect(0, 0, W, H);
  // formation: soft clouds of slightly denser and thinner paper
  for (let i = 0; i < 70; i++) { const x = R() * W, y = R() * H, r = 40 + R() * 160, g = c.createRadialGradient(x, y, 0, x, y, r); const d = R() < 0.5; g.addColorStop(0, d ? 'rgba(150,130,95,.05)' : 'rgba(255,252,240,.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  // fibres: short warped strands at two scales, pale and dark
  for (let i = 0; i < 2600; i++) { const x = R() * W, y = R() * H, a = R() * Math.PI, l = 4 + R() * (i % 7 === 0 ? 26 : 10); c.strokeStyle = R() < 0.6 ? `rgba(120,100,70,${0.04 + R() * 0.06})` : `rgba(255,255,248,${0.08 + R() * 0.1})`; c.lineWidth = 0.6 + R() * 0.7; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.6) * l * 0.5, y + Math.sin(a + 0.6) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
  // tooth: fine speckle
  const im = c.getImageData(0, 0, W, H), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const n = (R() - 0.5) * 9; d[i] += n; d[i + 1] += n; d[i + 2] += n * 0.9; }
  c.putImageData(im, 0, 0);
  // the gutter: the page curves down into the spine
  const gx = gutterLeft ? 0 : W, gg = c.createLinearGradient(gx, 0, gutterLeft ? 150 : W - 150, 0);
  gg.addColorStop(0, 'rgba(70,52,30,.34)'); gg.addColorStop(0.35, 'rgba(70,52,30,.1)'); gg.addColorStop(1, 'rgba(70,52,30,0)'); c.fillStyle = gg; c.fillRect(0, 0, W, H);
  // toasted edges, heavier at the outer corners where thumbs turn the pages
  const e = 26; for (const [x, y, w, h, x2, y2] of [[0, 0, W, e, 0, e], [0, H - e, W, e, 0, H - e], [gutterLeft ? W - e : 0, 0, e, H, gutterLeft ? W - e : e, 0]]) { const g = c.createLinearGradient(x, y, x2 || x + (w === e ? (x === 0 ? e : -e) : 0), y2 === undefined ? y : y2); g.addColorStop(0, 'rgba(150,110,60,.2)'); g.addColorStop(1, 'rgba(150,110,60,0)'); c.fillStyle = g; c.fillRect(x, y, w, h); }
  // codex: The laid sheet carries faint guide rules, a little writing through from the reverse and thumb wear.
  c.save();
  c.strokeStyle='rgba(116,119,103,.13)'; c.lineWidth=1.3;
  for(let row=0;row<8;row++) { const y=330+row*109; c.beginPath(); c.moveTo(80,y); c.lineTo(W-77,y+0.7); c.stroke(); }
  const outer=gutterLeft?W:0;
  const thumb=c.createRadialGradient(outer,H-12,1,outer,H-12,132);
  thumb.addColorStop(0,'rgba(141,106,64,.25)'); thumb.addColorStop(0.47,'rgba(161,124,78,.09)'); thumb.addColorStop(1,'rgba(161,124,78,0)');
  c.fillStyle=thumb; c.fillRect(0,H-150,W,150);
  if(seed===12) {
    c.lineWidth=3.2; c.strokeStyle='rgba(137,102,59,.12)'; c.beginPath();
    c.ellipse(W*0.88,H*0.145,65,58,-0.18,0.22,5.55); c.stroke();
  }
  const reverse=PAGES[(seed-11+2)%4].q.split(' ');
  c.translate(W-96,345); c.scale(-1,1); c.font='47px "Bradley Hand",cursive';
  c.fillStyle='rgba(83,82,96,.060)';
  for(let i=0;i<reverse.length;i+=5) c.fillText(reverse.slice(i,i+5).join(' '),0,Math.floor(i/5)*106);
  c.restore();
  return cv;
}
// codex: Each guest keeps a hand, a pen and a margin of their own. The page measurements are in canvas pixels.
const HANDS=[
  {family:'Kalam',fallback:'"Noteworthy", "Segoe Print"',weight:400,size:72,leading:104,margin:94,right:83,skew:-0.045,drift:-4,pen:'liner',ink:'#292b2d'},
  {family:'Patrick Hand',fallback:'"Chalkboard SE", "Comic Sans MS"',weight:400,size:78,leading:110,margin:73,right:84,skew:0.012,drift:4,pen:'ballpoint',ink:'#263e73'},
  {family:'Edu SA Beginner',fallback:'"Marker Felt", "Segoe Print"',weight:500,size:76,leading:107,margin:111,right:96,skew:0,drift:2,pen:'pencil',ink:'#29333f'},
  {family:'Caveat',fallback:'"Bradley Hand", "Segoe Print"',weight:600,size:86,leading:113,margin:79,right:82,skew:-0.092,drift:-7,pen:'fountain',ink:'#403027'}
];
const handFace=(h,size)=>`${h.weight} ${size}px "${h.family}", ${h.fallback}, cursive`;
function inkEntry(cv,p,seed) {
  const c=cv.getContext('2d'), h=HANDS[PAGES.indexOf(p)], R=rng(seed+771), W=cv.width,H=cv.height;
  c.save(); c.globalCompositeOperation='multiply'; c.fillStyle=h.ink;
  let size=h.size, leading=h.leading, firstY=343;
  const width=W-h.margin-h.right;
  const words=p.q.split(' ');
  const crossed=(word)=>h.pen==='liner' && word==='three.';
  const inserted=(word)=>h.pen==='ballpoint' && word==='even';
  const advances=(word)=>{
    const letters=Array.from(word);
    return letters.reduce((sum,letter)=>sum+c.measureText(letter).width,0);
  };
  function arrange() {
    c.font=handFace(h,size);
    const gap=advances(' '), lines=[]; let line=[],used=0;
    for(const word of words) {
      const extra=crossed(word)?advances('two ')*0.73:0;
      const wide=inserted(word)?size*0.52:advances(word)+extra;
      if(line.length && used+wide>width-10) { lines.push(line); line=[];used=0; }
      line.push({word,wide,extra});used+=wide+gap;
    }
    if(line.length) lines.push(line);
    return lines;
  }
  let lines=arrange();
  while(firstY+(lines.length-1)*leading>H-310 && size>65) {
    size-=2; leading-=2; lines=arrange();
  }
  const phase=R()*6.2832;
  function write(word,x,y,px,fast=0) {
    c.font=handFace(h,px);
    const pen=h.pen, chars=Array.from(word); let at=x;
    for(let i=0;i<chars.length;i++) {
      const ch=chars[i], advance=c.measureText(ch).width, unit=(at-h.margin)/width;
      const wander=1.8*Math.sin(unit*7+phase)+0.8*Math.sin(unit*19+phase);
      c.save(); c.translate(at,y+h.drift*unit+wander+(R()-0.5)*1.4);
      c.rotate((R()-0.5)*(0.036+fast*0.022));
      c.transform(1+(R()-0.5)*0.038,0,h.skew-fast*0.025,1+(R()-0.5)*0.047,0,0);
      const pressure=pen==='pencil' ? 0.938+R()*0.055 : (pen==='fountain' ? (i===0 || i===chars.length-1 ? 0.98:0.89+R()*0.09) : 0.88+R()*0.10);
      c.globalAlpha=pressure; c.fillText(ch,0,0);
      if(pen==='fountain' || pen==='ballpoint') {
        c.globalAlpha=pen==='fountain'?0.15:0.07;
        c.fillText(ch,pen==='fountain'?0.72:0.42,0.32);
      }
      if(pen==='pencil') {
        c.globalCompositeOperation='screen';c.fillStyle='#b5b1aa';c.globalAlpha=0.018;
        c.fillText(ch,0.38,-0.58);
      }
      c.restore(); at+=advance;
    }
    return at;
  }
  write(p.when,h.margin,190,Math.round(size*0.66));
  const gap=(()=>{c.font=handFace(h,size);return advances(' ');})();
  for(let row=0;row<lines.length;row++) {
    let x=h.margin+(R()-0.5)*10, y=firstY+row*leading+(R()-0.5)*3;
    for(const {word,wide,extra} of lines[row]) {
      if(crossed(word)) {
        write('two',x,y-2,size*0.72);
        c.save(); c.strokeStyle=h.ink;c.lineWidth=4.4;c.globalAlpha=0.97;
        c.beginPath();c.moveTo(x-1,y-size*0.18);c.quadraticCurveTo(x+extra*0.4,y-size*0.22,x+extra*0.9,y-size*0.37);c.stroke();c.restore();
        write(word,x+extra,y,size);
      } else if(inserted(word)) {
        write(word,x-0.2*size,y-0.80*size,size*0.66);
        c.save();c.strokeStyle=h.ink;c.lineWidth=3.4;c.beginPath();c.moveTo(x,y-4);c.lineTo(x+wide*0.42,y-0.18*size);c.lineTo(x+wide*0.74,y-5);c.stroke();c.restore();
      } else write(word,x,y,size);
      x+=wide+gap;
    }
  }
  let sigSize=Math.round(size*1.15);
  c.font=handFace(h,sigSize);
  while(advances(p.sign)>width && sigSize>size*0.75) { sigSize-=2;c.font=handFace(h,sigSize); }
  const sigX=W-h.right-advances(p.sign), sigY=Math.min(H-126,firstY+lines.length*leading+70);
  write(p.sign,sigX,sigY,sigSize,1);
  c.restore();
}
// the cover cloth: a fine plain weave as a bump map, for the green buckram of a cabin's guestbook
function weaveCanvas() {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d'), R = rng(9);
  c.fillStyle = '#808080'; c.fillRect(0, 0, N, N);
  const p = 8;
  for (let j = 0; j < N / p; j++) for (let i = 0; i < N / p; i++) { const over = (i + j) & 1, v = 110 + R() * 40 + (over ? 40 : -10); c.fillStyle = `rgb(${v},${v},${v})`; if (over) c.fillRect(i * p + 1, j * p, p - 2, p); else c.fillRect(i * p, j * p + 1, p, p - 2); }
  return cv;
}
const tex = (cv, srgb = true) => { const t = new THREE.CanvasTexture(cv); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

// a flat page on the block: a grid over z0..z1 with a slight dip into the gutter, uv u across (reading order), v up the page
function pageGeo(z0, z1) {
  const NX = 9, NZ = 20, pos = [], uv = [], idx = [];
  for (let j = 0; j <= NX; j++) for (let i = 0; i <= NZ; i++) {
    const u = i / NZ, x = -PH / 2 + PH * j / NX, z = z0 + (z1 - z0) * u;
    // codex: Shallow positive cockle clears both the page block and the resting leaf above.
    const cockle=0.00026*(0.5+0.5*Math.sin(47*x+2.2*Math.sin(21*z)))*Math.sin(Math.PI*u)**2;
    pos.push(x, TOP + 0.00032 + cockle, z); uv.push(u, j / NX);
  }
  for (let j = 0; j < NX; j++) for (let i = 0; i < NZ; i++) { const a = j * (NZ + 1) + i, b = a + 1, cc = a + NZ + 1, dd = cc + 1; idx.push(a, b, cc, b, dd, cc); }   // wound so the face looks up
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// the turning sheet: anchored at the spine, its angle integrated along its width (the cloth skill's tangent-angle form),
// so it keeps its length while the free edge lags behind and the paper curls over
const NS = 32;
function sheetGeo(back) {
  const pos = new Float32Array((NS + 1) * 2 * 3), uv = [], idx = [];
  for (let j = 0; j < 2; j++) for (let i = 0; i <= NS; i++) uv.push(back ? 1 - i / NS : i / NS, j);
  for (let i = 0; i < NS; i++) { const a = i, b = i + 1, c = i + NS + 1, d = c + 1; if (back) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }   // the front looks up while the leaf lies on the right
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
function bend(geos, th) {
  const ds = PW / NS, P = [];
  let z = 0, y = 0;
  for (let i = 0; i <= NS; i++) {
    P.push([z, y]);
    const s = (i + 0.5) / NS, phi = th - 0.95 * Math.sin(th) * Math.pow(s, 1.5);
    z += Math.cos(phi) * ds; y += Math.sin(phi) * ds;
  }
  const lift = 0.0009 + 0.0007 * Math.sin(th);
  for (const g of geos) {
    const a = g.attributes.position.array;
    for (let j = 0; j < 2; j++) for (let i = 0; i <= NS; i++) { const k = (j * (NS + 1) + i) * 3; a[k] = -PH / 2 + PH * j; a[k + 1] = TOP + lift + P[i][1]; a[k + 2] = P[i][0]; }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  }
}
let book = null, sheet = null, turned = -1;
function buildBook() {
  const grp = new THREE.Group(); grp.name = 'guestbook';
  // codex: Buckram wraps the rounded boards and wears through at the projecting corners.
  const bump = tex(weaveCanvas(), false);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(8, 6);
  const green = new THREE.Color(0x324b37), boardGrey = new THREE.Color(0x938066);
  const cloth = new THREE.MeshPhysicalMaterial({ color: green, roughness: 0.86, sheen: 0.48,
    sheenColor: new THREE.Color(0x62755c), sheenRoughness: 0.73, bumpMap: bump, bumpScale: 0.00021 });
  const coverMat = cloth.clone(); coverMat.color.set(0xffffff); coverMat.vertexColors = true;
  const halfX = PH/2+OV, halfZ = (PW+OV)/2, rad = 0.005;
  const outline = new THREE.Shape();
  outline.moveTo(-halfX+rad,-halfZ); outline.lineTo(halfX-rad,-halfZ);
  outline.quadraticCurveTo(halfX,-halfZ,halfX,-halfZ+rad); outline.lineTo(halfX,halfZ-rad);
  outline.quadraticCurveTo(halfX,halfZ,halfX-rad,halfZ); outline.lineTo(-halfX+rad,halfZ);
  outline.quadraticCurveTo(-halfX,halfZ,-halfX,halfZ-rad); outline.lineTo(-halfX,-halfZ+rad);
  outline.quadraticCurveTo(-halfX,-halfZ,-halfX+rad,-halfZ);
  const pig = new THREE.Color(), boards = [];
  for (const side of [-1,1]) {
    const bevel=0.00055;
    const g = new THREE.ExtrudeGeometry(outline, { depth: CT-2*bevel, steps:1, bevelEnabled:true,
      bevelSize:bevel, bevelThickness:bevel, bevelSegments:2, curveSegments:5 });
    g.rotateX(-Math.PI/2); g.translate(0,bevel,side*halfZ);
    const pos=g.attributes.position, col=[], uv=g.attributes.uv;
    for (let i=0;i<pos.count;i++) {
      const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i), dx=halfX-Math.abs(x), dz=2*halfZ-Math.abs(z);
      const nick=clamp(1-Math.hypot(dx*0.88,dz)/(x*side<0?0.008:0.0055))*(0.44+0.55*Math.sin(x*3341+z*1934)**2);
      const hinge=Math.exp(-Math.pow((Math.abs(z)-0.009)/0.0025,2));
      pig.copy(green).lerp(boardGrey,nick).multiplyScalar(1-0.24*hinge);
      col.push(pig.r,pig.g,pig.b); uv.setXY(i,x/0.25,z/0.185+y/0.185);
    }
    g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); boards.push(g);
  }
  grp.add(new THREE.Mesh(mergeGeometries(boards), coverMat));
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,PH+2*OV,16,1,false,Math.PI,Math.PI),cloth);
  spine.rotation.z=Math.PI/2; spine.position.y=CT+0.002; grp.add(spine);
  const bandMat=new THREE.MeshStandardMaterial({roughness:0.90,vertexColors:true});
  const bands = [];
  for(const end of [-1,1]) {
    const geometry=new THREE.CylinderGeometry(0.0015,0.0015,0.014,8,14);
    const coords=geometry.attributes.position, colours=[], cream=new THREE.Color(0xdfcaa2), pine=new THREE.Color(0x35523a);
    for(let i=0;i<coords.count;i++) {
      const stripe=Math.floor((coords.getY(i)+0.0071)/0.001);
      const c=stripe%3===0?pine:cream; colours.push(c.r,c.g,c.b);
    }
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colours,3)); geometry.rotateX(Math.PI/2);
    geometry.translate(end*(PH/2+0.001),TOP-0.0014,0); bands.push(geometry);
  }
  grp.add(new THREE.Mesh(mergeGeometries(bands), bandMat));
  // codex: Uneven leaf edges catch the lamp in broken lines along the cut block.
  const edge=document.createElement('canvas'); edge.width=256; edge.height=128;
  const ec=edge.getContext('2d'), rand=rng(716);
  ec.fillStyle='#e8ddc6'; ec.fillRect(0,0,256,128);
  for(let y=0;y<128;y+=1.6+rand()*1.2) {
    const lift=rand()*1.2-0.6;
    ec.strokeStyle=`rgba(99,79,54,${0.13+0.18*rand()})`; ec.lineWidth=0.52+rand()*0.48;
    ec.beginPath(); ec.moveTo(0,y); ec.quadraticCurveTo(130,y+lift,256,y+lift*0.5); ec.stroke();
  }
  const edgeMat = new THREE.MeshStandardMaterial({ map: tex(edge), color: 0xd8cdb6, roughness: 0.95 }), creamMat = new THREE.MeshStandardMaterial({ color: 0xd8cdb6, roughness: 0.95 });
  // codex: The two page blocks draw their cut edges together and their cream faces together.
  const blocks = [], sides = [], faces = [];
  for (const sign of [-1, 1]) {
    const block = new THREE.BoxGeometry(PH, ST, PW - 0.004);
    block.translate(0, CT + ST / 2, sign * (PW / 2 + 0.002));
    const vertexOffset = blocks.length * block.attributes.position.count;
    for (const group of block.groups) {
      const indices = group.materialIndex === 2 || group.materialIndex === 3 ? faces : sides;
      for (let i = group.start; i < group.start + group.count; i++) indices.push(block.index.getX(i) + vertexOffset);
    }
    blocks.push(block);
  }
  const leaves = mergeGeometries(blocks);
  leaves.setIndex([...sides, ...faces]);
  leaves.addGroup(0, sides.length, 0);
  leaves.addGroup(sides.length, faces.length, 1);
  grp.add(new THREE.Mesh(leaves, [edgeMat, creamMat]));
  // the pages: the first spread (Ines | Noor) and, under the turning leaf, the next right page (Marc)
  const paper = (cv) => new THREE.MeshStandardMaterial({ map: tex(cv), color: 0xd8cdb6, roughness: 0.92, metalness: 0 });   // a shade under white, so the lamps warm it rather than burn it out
  const canv = PAGES.map((p, i) => pageCanvas(i % 2 === 1, 11 + i));
  const mats = canv.map(paper);
  const left = new THREE.Mesh(pageGeo(-PW, 0), mats[0]); grp.add(left);
  const right = new THREE.Mesh(pageGeo(0, PW), mats[3]); grp.add(right);
  const fg = sheetGeo(false), bg = sheetGeo(true);
  const front = new THREE.Mesh(fg, mats[1]), backM = new THREE.Mesh(bg, mats[2]); grp.add(front, backM);
  sheet = [fg, bg]; bend(sheet, 0);
  // codex: The ribbon leaves the head of the gutter, twists over the page block and settles on the linen.
  const tailY=FFL+0.753-AT.y+0.00026;
  const points=[
    [0.097,TOP-0.003,-0.001], [0.120,TOP-0.002,0], [0.128,TOP-0.0025,0.002],
    [0.134,0.006,0.0046], [0.142,tailY+0.0014,0.009], [0.154,tailY,0.012],
    [0.167,tailY+0.0005,0.008], [0.180,tailY,0.003]
  ].map(p=>new THREE.Vector3(...p));
  const path=new THREE.CatmullRomCurve3(points), pos=[],uv=[],idx=[];
  const segments=28;
  for(let i=0;i<=segments;i++) {
    const t=i/segments, p=path.getPoint(t), tangent=path.getTangent(t);
    const side=new THREE.Vector3(-tangent.z,0,tangent.x).normalize();
    side.applyAxisAngle(tangent,0.62*Math.sin(Math.PI*t)**2*Math.sin(2*Math.PI*t+0.5));
    for(const across of [-1,0,1]) {
      const point=p.clone().addScaledVector(side,across*0.0031);
      if(i===segments && across===0) point.addScaledVector(tangent,-0.0025);
      const dome=0.00024*(1-Math.abs(across));
      pos.push(point.x,point.y+dome,point.z,point.x,point.y-0.00027,point.z);
      uv.push(t,(across+1)/2,t,(across+1)/2);
    }
    if(!i) continue;
    const a=(i-1)*6,b=i*6;
    for(const j of [0,2]) idx.push(a+j,a+j+2,b+j,a+j+2,b+j+2,b+j, a+j+1,b+j+1,a+j+3,a+j+3,b+j+1,b+j+3);
    idx.push(a,b,a+1,b,b+1,a+1,a+4,a+5,b+4,b+4,a+5,b+5);
  }
  const ribbonGeo=new THREE.BufferGeometry(); ribbonGeo.setIndex(idx);
  ribbonGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); ribbonGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); ribbonGeo.computeVertexNormals();
  const satin=new THREE.MeshPhysicalMaterial({color:0x580f15,roughness:0.47,sheen:0.66,sheenRoughness:0.34,
    sheenColor:new THREE.Color(0x6c2f34),side:THREE.DoubleSide});
  grp.add(new THREE.Mesh(ribbonGeo,satin));
  const end=points[points.length-1], loose=[];
  for(let i=0;i<4;i++) { const z=end.z+(i-1.5)*0.0014; loose.push(end.x-0.0003,end.y,z,end.x+0.0018+i*0.0006,end.y-0.0001,z+(i%2?0.0008:-0.0006)); }
  const threads=new THREE.BufferGeometry(); threads.setAttribute('position',new THREE.Float32BufferAttribute(loose,3));
  grp.add(new THREE.LineSegments(threads,new THREE.LineBasicMaterial({color:0x792c28})));
  const shadowPos=[],shadowColour=[],shadowFaces=[];
  for(let i=0;i<=12;i++) {
    const t=0.59+0.41*i/12,p=path.getPoint(t), tan=path.getTangent(t), side=new THREE.Vector3(-tan.z,0,tan.x).normalize();
    for(const u of [-1,0,1]) { const q=p.clone().addScaledVector(side,u*0.005); shadowPos.push(q.x,tailY-0.00014,q.z); shadowColour.push(0,0,0,u===0?0.21:0); }
    if(i) for(const j of [0,1]) { const a=(i-1)*3+j; shadowFaces.push(a,a+1,a+3,a+1,a+4,a+3); }
  }
  const sg=new THREE.BufferGeometry(); sg.setIndex(shadowFaces); sg.setAttribute('position',new THREE.Float32BufferAttribute(shadowPos,3)); sg.setAttribute('color',new THREE.Float32BufferAttribute(shadowColour,4));
  grp.add(new THREE.Mesh(sg,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide})));
  // a soft contact shadow on the oak
  { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'), g = c.createRadialGradient(64, 64, 10, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,.7)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(PH + 0.07, PW * 2 + 0.08), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: tex(cv, false), transparent: true, opacity: 0.55, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.0006; grp.add(m); }
  // in the depth the contact shadow and the lens read (layer 2): without it the runner's hem under the book was shaded
  // over the pages and the blur took the table's depth for the book's (the contact shadow plane stays out)
  grp.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; if (!o.material.transparent) o.layers.enable(2); } });
  grp.position.set(HX + AT.x, AT.y, HZ + AT.z); grp.rotation.y = AT.yaw;
  grp.visible = false;
  // codex: Print a legible local hand immediately. Once the four typefaces arrive, re-ink the same four textures.
  const printed=canv.map(cv=>{const out=document.createElement('canvas');out.width=cv.width;out.height=cv.height;return out;});
  const printPage=(i)=>{
    const out=printed[i], ctx=out.getContext('2d');
    ctx.drawImage(canv[i],0,0);inkEntry(out,PAGES[i],11+i);mats[i].map.image=out;mats[i].map.needsUpdate=true;
  };
  PAGES.forEach((p,i)=>printPage(i));
  if(WIDE() && document.fonts) {
    let link=document.querySelector('link[data-ferrow-hands]');
    const ready=()=>{
      HANDS.forEach((h,i)=>document.fonts.load(handFace(h,h.size),PAGES[i].q).then(loaded=>{
        if(loaded.length) printPage(i);
      }).catch(()=>{}));
    };
    if(!link) {
      link=document.createElement('link');link.rel='stylesheet';link.dataset.ferrowHands='';
      link.href='https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Kalam&family=Patrick+Hand&display=swap';
      link.addEventListener('load',ready,{once:true});document.head.append(link);
    } else if(link.sheet) ready();
    else link.addEventListener('load',ready,{once:true});
    document.fonts.load(handFace(HANDS[2],HANDS[2].size),PAGES[2].q).then(loaded=>{if(loaded.length) printPage(2);}).catch(()=>{});
  }
  return grp;
}

// ---- the camera: the table, the page, the room, the door, the path ------------------------------------------------------
// Keys in the cabin's own metres (x across, z from the back wall to the glass at 10.8 and the porch to 12.6, y up with
// the floor at 0.4), timed on the section's progress u. rest: the camera arrives and leaves without speed there.
const K = [
  { u: 0.0, e: [1.27, 1.63, 6.6], l: [1.95, 1.155, 6.55], f: 30, rest: true },      // sat at the table, the open book
  { u: 0.1, e: [1.34, 1.58, 6.62], l: [1.96, 1.155, 6.56], f: 29, rest: true },      // leaning in to read
  { u: 0.44, e: [1.35, 1.58, 6.62], l: [1.96, 1.155, 6.57], f: 29, rest: true },     // (the page turns in here)
  { u: 0.56, e: [1.02, 2.02, 6.15], l: [2.5, 1.32, 8.3], f: 44 },                    // standing up: the table, the sofa, the stove
  { u: 0.65, e: [1.32, 1.96, 8.55], l: [1.6, 1.86, 12.5], f: 50 },                   // across the room to the door
  { u: 0.73, e: [1.5, 1.96, 10.45], l: [2.0, 1.82, 14.5], f: 52 },                   // at the door
  { u: 0.79, e: [2.0, 1.95, 12.7], l: [5.2, 1.6, 14.6], f: 52 },                     // on the porch: the chairs and the fire bowl on the right
  { u: 0.86, e: [2.7, 1.86, 15.7], l: [3.9, 1.7, 12.6], f: 53 },                     // down the steps, turning back to the fire and the cabin
  { u: 0.93, e: [5.1, 1.8, 18.7], l: [2.6, 2.3, 11.0], f: 54 },                      // on the path, the whole cabin
  { u: 1.0, e: [7.5, 1.65, 22.3], l: [-5.5, 2.4, 9.0], f: 54, rest: true },          // the last call's frame (our dusk film)
];
const herm = (p0, p1, m0, m1, t) => { const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * p1 + (t3 - t2) * m1; };
function camAt(u) {
  let i = 0; while (i < K.length - 2 && u > K[i + 1].u) i++;
  const A = K[i], B = K[i + 1], h = B.u - A.u, t = clamp((u - A.u) / h);
  const tan = (j, key) => { const k = K[j]; if (k.rest || j === 0 || j === K.length - 1) return [0, 0, 0]; const p = K[j - 1], n = K[j + 1]; return k[key].map((v, c) => (n[key][c] - p[key][c]) / (n.u - p.u)); };
  const mix = (key) => { const m0 = tan(i, key), m1 = tan(i + 1, key); return A[key].map((v, c) => herm(v, B[key][c], m0[c] * h, m1[c] * h, t)); };
  return { eye: mix('e'), look: mix('l'), fov: A.f + (B.f - A.f) * (t * t * (3 - 2 * t)) };
}

// ---- the section --------------------------------------------------------------------------------------------------------
let api = null, view = null, sec = null, get = null, stage = null, cv = null, shade = null, head = null, mounted = false;
const S = 0.858;   // the evening as the walk ends it: the lamps and the stove lit, the fire bowl going outside
export function ready(a, v) {
  api = a; view = v;
  book = buildBook(); api.scene.add(book); api.book = book;
  if (WIDE()) mountWhenBuilt();
}
const HEAD = '<p class="kick"><span>Le carnet</span><i></i><span>Dans chaque cabane</span></p><h2>Un carnet sur la table, <em>pour bien s’installer.</em></h2>';
function mountWhenBuilt() {
  sec = document.getElementById('voices'); get = document.getElementById('get'); if (!sec) return;
  const go = () => { if (mounted) return; mounted = true; mount(); };
  // end-options builds the section's cards inside main.js's start-up; the moment it has, this rebuilds it
  if (sec.querySelector('.vo-head') || sec.querySelector('.quotes li')) go();
  else { const mo = new MutationObserver(() => { if (sec.querySelector('.vo-head') || sec.querySelector('.quotes li')) { mo.disconnect(); go(); } }); mo.observe(sec, { childList: true, subtree: true }); setTimeout(go, 4000); }
}
function mount() {
  document.body.classList.add('tb');
  if (!document.querySelector('link[href="css/table-book.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/table-book.css'; document.head.append(l); }
  sec.innerHTML = '';
  head = document.createElement('div'); head.className = 'tb-head'; head.innerHTML = HEAD; sec.append(head);
  import('./hl-options.js').then(({ registerHeading }) => registerHeading(head.querySelector('h2')));
  // the entries as text too, for screen readers and search (the page shows them written in the book)
  const sr = document.createElement('ul'); sr.className = 'tb-sr';
  sr.innerHTML = PAGES.map((p) => `<li><blockquote>${p.q}</blockquote><p>${p.sign}, ${p.when}</p></li>`).join(''); sec.append(sr);
  stage = document.createElement('div'); stage.className = 'tb-stage'; stage.setAttribute('aria-hidden', 'true');
  cv = document.createElement('canvas'); shade = document.createElement('div'); shade.className = 'tb-shade'; stage.append(cv, shade);
  sec.parentElement.insertBefore(stage, sec);
}
export function frame(T) {
  if (!mounted || !stage) return;
  const vh = innerHeight, r = sec.getBoundingClientRect();
  const tp = document.querySelector('.top'), th = tp ? tp.getBoundingClientRect().height : 0;
  const gt = get ? get.getBoundingClientRect().top : r.bottom;
  const on = r.top < vh && gt + (get ? get.offsetHeight : 0) > 0;
  stage.style.visibility = on ? 'visible' : 'hidden';
  if (!on) return;
  // progress: from the section's top at the top of the screen to the last call locked under the header
  const span = Math.max(1, (gt - th) - r.top), u = clamp(-r.top / span); _dbg.tbU = u;
  stage.style.clipPath = r.top > 0 ? `inset(${Math.round(r.top)}px 0 0 0)` : 'none';
  const th0 = Math.PI * io((u - 0.15) / 0.21);
  if (Math.abs(th0 - turned) > 1e-4) { bend(sheet, th0); turned = th0; }
  const c = camAt(u), dx = c.look[0] - c.eye[0], dy = c.look[1] - c.eye[1], dz = c.look[2] - c.eye[2];
  // focus on the page while reading, on what the camera looks at after; the blur eases off as the lens widens outside
  // the focus: the open page, then what the camera looks at in the room, then the cabin from outside
  const dist = (p) => Math.hypot(p[0] - c.eye[0], p[1] - c.eye[1], p[2] - c.eye[2]);
  const fBook = dist([AT.x, AT.y + 0.015, AT.z]), fLook = Math.hypot(dx, dy, dz), fCab = dist([2.8, 2.0, 10.2]);
  const a = ss(0.46, 0.58, u), b = ss(0.76, 0.86, u);
  const focus = fBook * (1 - a) + (fLook * (1 - b) + fCab * b) * a, close = 1 - ss(0.46, 0.6, u);
  // the front door swings open as the camera crosses the room and stands open while it goes out
  // codex: This camera steps onto the real porch when it leaves the guestbook.
  api.scene.userData.bookFestoon = true;
  try {
    view(cv, { tour: true, world: true, eye: c.eye, look: c.look, fov: c.fov, s: S, T: T + 99, door: ss(0.6, 0.7, u), dof: [focus, 8 + 6 * close, 6 + 4 * close] });
  } finally { api.scene.userData.bookFestoon = false; }
  head.style.opacity = (1 - ss(0.46, 0.54, u)).toFixed(3);
  shade.style.opacity = ss(0.84, 1, u).toFixed(3);
}
window.lsk_tbCam = camAt; window.lsk_tbBook = () => book;   // debug: the camera at a progress, for composing the keys (tools/dusk-film.mjs takes eye and look)

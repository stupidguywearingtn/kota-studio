const _dbg = {};   // Kota : anciens outils de mise au point, gardés en local (aucun crochet global)
// Three transitions between the three cabin photos in the pinned cabins run, behind ?cphoto= (Sam, Dec 3: "right now
// I think we have a pretty basic transition, very common, clean, professional. I just want to explore transitions that
// fit our landing page more"). Without the switch the photos cross-fade as before.
//   ?cphoto=boards  Boards: the next cabin drops in board by board from the left, like larch cladding going on
//   ?cphoto=drawn   Drawn: the photo dims to a dark sheet, the next cabin is drawn on it in white line, then its photo
//                   washes in through the drawing
//   ?cphoto=trees   Trees: a birch close to the lens crosses the frame and the next cabin is behind it, as if you walk
//                   from one cabin to the next through the forest
// One small WebGL2 canvas over the photos, drawn only while a transition is under way (u between 0 and 1). At rest the
// photos themselves show, so the section looks exactly as it did whenever it is still. Procedural, no new assets.
// Sam picked Drawn (picks19, Dec 3): the default now. ?cphoto=now brings back the cross-fade, which reduced motion gets too.
const QS = new URLSearchParams('');
const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const KEY = QS.get('cphoto') === 'now' || RM ? null : ['boards', 'drawn', 'trees'].includes(QS.get('cphoto')) ? QS.get('cphoto') : 'drawn';
export const PHONE_SECS = KEY === 'drawn' ? 1.7 : 1.25;   // a tap on a phone plays the change on a clock this long

const VS = `#version 300 es
in vec2 p; out vec2 vUv;
void main() { vUv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;   // vUv.y runs down, like the image

const HEAD = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uA, uB;
uniform float uU, uLod;
uniform vec2 uRes, uCov;          // the canvas in pixels; how much of the square photo shows (object-fit: cover)
uniform vec4 uBoxB;               // where the next picture sits: its uv = uv * xy + zw (the same crop as the photo, or the walk's canvas)
vec2 cov(vec2 uv) { return (uv - .5) * uCov + .5; }
vec2 covB(vec2 uv) { return clamp(uv * uBoxB.xy + uBoxB.zw, 0., 1.); }
float h1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float h2(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 q) { vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 q) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vn(q); q = q * 2.03 + 17.1; a *= .5; } return s; }
float lum(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
`;

const FS = {
  // Boards: the photo is cut into upright boards about 100 px wide; each one drops from above carrying its strip of the
  // next cabin, left to right, a little out of step. A hairline gap and a soft shadow mark each board while it moves and
  // clear before the end, so the last frame is the plain photo.
  boards: HEAD + `
uniform float uN;
void main() {
  vec2 uv = vUv; float N = uN;
  float bi = floor(uv.x * N), bx = fract(uv.x * N);
  float d = bi / max(1., N - 1.) * .5 + h1(bi + 3.) * .07;
  float b = clamp((uU - d) / .4, 0., 1.);
  float e = 1. - pow(1. - b, 3.);
  float clear = 1. - smoothstep(.86, 1., uU);              // the joints fade once the wall is on
  vec3 c;
  if (uv.y < e) {
    c = texture(uB, covB(vec2(uv.x, uv.y + 1. - e))).rgb;
    float px = uRes.x / N;                                   // one board in pixels
    float joint = smoothstep(0., 2.5 / px, bx) * smoothstep(0., 1.5 / px, 1. - bx);
    float side = mix(.84, 1., smoothstep(0., .5, bx));      // the board is a hair darker by the joint on its left
    c *= mix(1., (.45 + .55 * joint) * side, clear);
    float foot = smoothstep(e - 4. / uRes.y, e, uv.y) * (1. - step(.999, b));
    c *= 1. - .45 * foot;                                    // its sawn foot
  } else {
    c = texture(uA, cov(uv)).rgb * (1. - .2 * smoothstep(0., .8, uU));
    float sh = (1. - smoothstep(0., .06, uv.y - e)) * step(.001, b) * (1. - step(.999, b));
    c *= 1. - .4 * sh;                                       // the falling board's shadow on the wall below it
  }
  o = vec4(c, 1.);
}`,
  // Drawn: the photo dims to a dark sheet, the next cabin is drawn on it left to right in paper-white lines (an XDoG
  // of the photo, from two blurs out of the mip chain, so the line weight follows the screen), then its colour washes
  // in through the drawing. A dark sheet, not a cream one, so the white words on the left stay readable all the way.
  drawn: HEAD + `
void main() {
  vec2 uv = vUv, q = cov(uv), qb = covB(uv);
  vec3 A = texture(uA, q).rgb, B = texture(uB, qb).rgb;
  float g1 = lum(textureLod(uB, qb, uLod).rgb), g2 = lum(textureLod(uB, qb, uLod + 1.7).rgb);
  float ink = 1. - smoothstep(-.034, -.008, g1 - .975 * g2);
  float fine = 1. - smoothstep(-.024, -.004, lum(textureLod(uB, qb, max(uLod - .6, 0.)).rgb) - .985 * g1);
  ink = max(ink, fine * .45);
  float tone = lum(textureLod(uB, qb, uLod + 3.).rgb);
  vec3 sheet = vec3(.105, .1, .094) * (.85 + .5 * smoothstep(.05, .7, tone));
  sheet *= .96 + .06 * vn(uv * uRes / 3.);                 // tooth
  vec3 line = vec3(.93, .91, .86);
  float dim = smoothstep(0., .38, uU);
  vec3 c = mix(A, sheet, dim);
  float front = smoothstep(.1, .55, uU) * 1.35 - .2 + .07 * (fbm(vec2(uv.y * 4., 3.)) - .5);
  float drawn = smoothstep(front, front - .05, uv.x);
  float lines = ink * .8 * drawn * (1. - smoothstep(.78, .98, uU));
  float w = fbm(uv * vec2(3.2, 2.6) + 4.);
  float wash = smoothstep(w - .08, w + .08, smoothstep(.52, 1., uU) * 1.45 - .25);
  c = mix(c, B, wash);
  c = mix(c, line, lines * (1. - .6 * wash));
  // the pen's nib: a warm point of light riding the front while it draws
  float nib = exp(-pow((uv.x - front) * 60., 2.)) * smoothstep(.1, .2, uU) * (1. - smoothstep(.5, .56, uU));
  c += vec3(.78, .25, .18) * nib * ink * .9;
  o = vec4(c, 1.);
}`,
  // Trees: you walk on to the next cabin. A birch close to the lens, soft with depth, crosses from right to left much
  // faster than the forest behind it, and a thin pine further back crosses slower. The old cabin drifts left and in,
  // the new one arrives from the right, and the cut between them sits behind the birch.
  trees: HEAD + `
vec3 bark(float dx, float y, float seed) {
  // birch: creamy white, thin dark dashes across the trunk (lenticels), broken along their length, and a few darker
  // scars; all of it soft, since the trunk is close to the lens and out of focus
  float cyl = sqrt(max(0., 1. - dx * dx));
  float y2 = y * 70.;
  float band = vn(vec2(dx * .9 + seed, y2));
  float broken = smoothstep(.25, .65, vn(vec2(dx * 3.5 + 11., y2 * .45)));
  float dash = smoothstep(.7, .9, band) * broken;
  float scar = smoothstep(.66, .82, fbm(vec2(dx * 1.6 + seed, y * 4.5)));
  float marks = max(dash * .8, scar * .85);
  vec3 c = mix(vec3(.84, .83, .78), vec3(.14, .13, .12), marks);
  c *= .94 + .06 * vn(vec2(dx * 6. + seed, y * 40.));
  return c * (.3 + .6 * pow(cyl, .7)) * .8;
}
void main() {
  vec2 uv = vUv; float u = uU, e = u * u * (3. - 2. * u), asp = uRes.x / uRes.y;
  float Z = .14, S = .055;
  vec2 qa = (uv - .5) / (1. + Z * e) + .5 + vec2(S * e, 0.);
  vec2 qb = (uv - .5) / (1. + Z * (1. - e)) + .5 - vec2(S * (1. - e), 0.);
  float hw = asp > 1.2 ? .085 : .15;                        // the birch's half width, in screen widths
  float xc = mix(1. + hw * 1.3, -hw * 1.3, u) + (uv.y - .5) * .035;
  vec3 c = uv.x > xc ? texture(uB, covB(qb)).rgb : texture(uA, cov(qa)).rgb;
  // the pine further back: thin, dark, slower
  float hw2 = hw * .32, xc2 = mix(1. + hw2 * 2., -hw2 * 2., clamp(u * 1.15 - .08, 0., 1.)) - (uv.y - .5) * .02;
  float d2 = (uv.x - xc2) / hw2, m2 = 1. - smoothstep(.7, 1.25, abs(d2));
  vec3 pine = mix(vec3(.16, .11, .08), vec3(.05, .04, .035), vn(vec2(d2 * 3., uv.y * 14.))) * (.5 + .5 * sqrt(max(0., 1. - d2 * d2)));
  c = mix(c, pine, m2 * .96);
  // the birch, with a soft shadow of depth around it
  float dx = (uv.x - xc) / hw;
  c *= 1. - .3 * (1. - smoothstep(.9, 1.9, abs(dx)));
  float m = 1. - smoothstep(.78, 1.12, abs(dx));
  c = mix(c, bark(clamp(dx, -1., 1.), uv.y / asp, 3.), m);
  o = vec4(c, 1.);
}`,
};

let cv = null, gl = null, prog = null, U = {}, failed = false;
// on and working: false without the switch, under reduced motion, with no WebGL2, or once the context is lost
export const active = () => !!KEY && !failed;
const tex = [];
function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
function setup(view) {
  cv = document.createElement('canvas'); cv.className = 'cp-canvas'; cv.setAttribute('aria-hidden', 'true');
  view.insertBefore(cv, view.querySelector('.cv-shade') || view.querySelector('.maq-name'));
  try {
    gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false });
    if (!gl) throw new Error('no webgl2');
    // a lost context (the GPU reset, a tab left long in the background): back to the cross-fade, never a black frame
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); failed = true; cv.style.visibility = 'hidden'; });
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS[KEY])); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(prog);
    ['uA', 'uB', 'uU', 'uLod', 'uRes', 'uCov', 'uN', 'uBoxB'].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
    gl.uniform1i(U.uA, 0); gl.uniform1i(U.uB, 1);
  } catch (e) { console.warn('cphoto: falls back to the cross-fade', e); failed = true; cv.remove(); }
}
function texOf(i, im) {
  if (tex[i]) return tex[i];
  if (!im || (im.complete === false) || !(im.naturalWidth || im.width)) return null;
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return (tex[i] = t);
}
// Ahead of the run: decode the three photos off the main thread (createImageBitmap), upload one a frame, compile and
// draw once while hidden, so the first change never stalls (it froze 0.8 s on the first frame that drew).
let warmStep = 0; const bmp = [];
export function warm(view, photos) {
  if (!KEY || failed || warmStep > photos.length + 1) return;
  if (!photos.every((im) => im && im.complete && im.naturalWidth)) return;
  if (!cv) { setup(view); if (failed) return; }
  if (warmStep === 0) { warmStep = 1; photos.forEach((im, i) => { (window.createImageBitmap ? createImageBitmap(im) : Promise.resolve(im)).then((b) => { bmp[i] = b; }, () => { bmp[i] = im; }); }); return; }
  if (warmStep <= photos.length) { const i = warmStep - 1; if (!bmp[i]) return; texOf(i, bmp[i]); warmStep++; return; }
  render(photos, 0, 0.5); warmStep++;            // the program's first real draw, into the hidden canvas
}
// i0: the photo on show, u: 0 to 1 on the way to the next one. Returns true while the canvas covers the photos.
export function draw(view, photos, i0, u) {
  if (!KEY || failed) return false;
  const live = u > 0.0005 && u < 0.9995 && i0 < photos.length - 1;
  if (!live) { if (cv && !walkLive) cv.style.visibility = 'hidden'; _dbg.cp = { i0, u: 0 }; return false; }   // the walk's change may own the canvas
  if (!cv) setup(view);
  if (failed) return false;
  if (!render(photos, i0, u)) return false;
  cv.style.visibility = 'visible';
  _dbg.cp = { i0, u: +u.toFixed(4) };   // for the checks (tools/cabins-check.mjs)
  return true;
}
function render(photos, i0, u) {
  const a = texOf(i0, bmp[i0] || photos[i0]), b = texOf(i0 + 1, bmp[i0 + 1] || photos[i0 + 1]);
  if (!a || !b) return false;
  const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.max(2, Math.round(cv.clientWidth * dpr)), h = Math.max(2, Math.round(cv.clientHeight * dpr));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const im = photos[i0], ia = im.naturalWidth / im.naturalHeight, ca = w / h;
  const cov = ca > ia ? [1, ia / ca] : [ca / ia, 1];
  gl.viewport(0, 0, w, h); gl.useProgram(prog);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b);
  gl.uniform1f(U.uU, u); gl.uniform2f(U.uRes, w, h); gl.uniform2f(U.uCov, cov[0], cov[1]);
  gl.uniform4f(U.uBoxB, cov[0], cov[1], 0.5 - 0.5 * cov[0], 0.5 - 0.5 * cov[1]);   // the next photo: the same crop
  gl.uniform1f(U.uLod, Math.max(0, Math.log2(im.naturalWidth * cov[0] / w)) + 1);   // the drawing's line weight follows the screen
  gl.uniform1f(U.uN, Math.max(6, Math.round(cv.clientWidth / 104)));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  return true;
}

// Dec 3 (Sam: "after the Lisière 80, instead of scrolling up, the same image transition to reveal the inside of the
// Lisière 50"): the same change, from the 80's photo to the walk's own canvas, which keeps drawing its first view under
// the cabins while this plays. u: 0 to 1. fresh: read the walk's canvas this frame (the walk holds still, so a snapshot
// serves the drawing, and only the end of the wash needs it live). Returns true while the canvas covers the photo.
let walkTex = null, walkLive = false;
export function drawWalk(view, imA, cvB, u, fresh = true) {
  if (!KEY || failed || !imA || !cvB) return false;
  if (!(u > 0.0005 && u < 0.9995)) { if (cv && walkLive) cv.style.visibility = 'hidden'; walkLive = false; _dbg.cpw = 0; return false; }
  if (!cv) setup(view);
  if (failed || !cvB.width || !cvB.height) return false;
  const a = texOf(2, bmp[2] || imA); if (!a) return false;
  if (!walkTex && !fresh) return false;
  if (!walkTex) {
    walkTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, walkTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  if (fresh) { gl.bindTexture(gl.TEXTURE_2D, walkTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cvB); gl.generateMipmap(gl.TEXTURE_2D); }   // the walk as it is now
  const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.max(2, Math.round(cv.clientWidth * dpr)), h = Math.max(2, Math.round(cv.clientHeight * dpr));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const ia = imA.naturalWidth / imA.naturalHeight, ca = w / h, cov = ca > ia ? [1, ia / ca] : [ca / ia, 1];
  // the walk's canvas in this canvas's frame: both are measured on the screen
  const r = cv.getBoundingClientRect(), rb = cvB.getBoundingClientRect();
  gl.viewport(0, 0, w, h); gl.useProgram(prog);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, walkTex);
  gl.uniform1f(U.uU, u); gl.uniform2f(U.uRes, w, h); gl.uniform2f(U.uCov, cov[0], cov[1]);
  gl.uniform4f(U.uBoxB, r.width / rb.width, r.height / rb.height, (r.left - rb.left) / rb.width, (r.top - rb.top) / rb.height);
  gl.uniform1f(U.uLod, Math.max(0, Math.log2(cvB.width / w)) + 1);      // the walk's lines at the same weight as a photo's
  gl.uniform1f(U.uN, Math.max(6, Math.round(cv.clientWidth / 104)));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  cv.style.visibility = 'visible'; walkLive = true;
  _dbg.cpw = +u.toFixed(4);   // for the checks
  return true;
}

// r3: contact shadow for the walk-through, as screen-space ambient occlusion (both blind judges put "nothing touches,
// everything floats" first). Rendered on the side and multiplied over the finished frame, so the page's colour
// pipeline (tone mapping, the house shader's display-space tail) stays exactly as it was:
//   1. depth of the cabin and its furniture only (layer 2: no forest, no glass, no ink lines), at half resolution
//   2. occlusion: 16 samples in a hemisphere round each pixel's normal, rebuilt from depth, range-checked
//   3. a depth-aware 4 x 4 blur
//   4. multiplied into the canvas region the walk view was drawn in
// After the 3d-wood-lighting-scorecard skill (contact pools) and build-ultra-realistic-game-interiors (contact
// darkening under furniture, read the room with air off first).
import * as THREE from 'three';

const QUAD_V = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const N = 16;

export function makeSSAO(renderer) {
  const mk = () => new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false });
  const depthRT = new THREE.WebGLRenderTarget(2, 2, { depthTexture: new THREE.DepthTexture(2, 2, THREE.UnsignedIntType) });
  const aoRT = mk(), blurRT = mk();
  const depthMat = new THREE.MeshBasicMaterial({ colorWrite: false });
  const kernel = [];
  for (let i = 0; i < N; i++) {               // a hemisphere kernel, denser near the centre
    const v = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 0.85 + 0.15).normalize();
    const s = i / N; v.multiplyScalar(0.12 + 0.88 * s * s); kernel.push(v);
  }
  const ao = new THREE.ShaderMaterial({
    uniforms: { tDepth: { value: depthRT.depthTexture }, uProj: { value: new THREE.Matrix4() }, uProjInv: { value: new THREE.Matrix4() },
      uRes: { value: new THREE.Vector2() }, uRadius: { value: 0.16 }, uKernel: { value: kernel } },
    vertexShader: QUAD_V,
    fragmentShader: /* glsl */`
      uniform sampler2D tDepth; uniform mat4 uProj, uProjInv; uniform vec2 uRes; uniform float uRadius; uniform vec3 uKernel[${N}];
      varying vec2 vUv;
      vec3 viewAt(vec2 uv){ float d = texture2D(tDepth, uv).x; vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
      float h12(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        float d0 = texture2D(tDepth, vUv).x; if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
        vec3 P = viewAt(vUv); vec2 px = 1.0 / uRes;
        vec3 l = viewAt(vUv - vec2(px.x, 0.0)), r = viewAt(vUv + vec2(px.x, 0.0)), dn = viewAt(vUv - vec2(0.0, px.y)), up = viewAt(vUv + vec2(0.0, px.y));
        vec3 dx = abs(r.z - P.z) < abs(P.z - l.z) ? r - P : P - l, dy = abs(up.z - P.z) < abs(P.z - dn.z) ? up - P : P - dn;
        vec3 Nn = normalize(cross(dx, dy));
        vec2 cell = mod(floor(gl_FragCoord.xy), 4.0); float a = (cell.x * 4.0 + cell.y + 0.5) / 16.0 * 6.2831 * 2.3; vec3 rv = vec3(cos(a), sin(a), 0.0);   // a 4 x 4 pattern the 4 x 4 blur cancels exactly
        vec3 T = normalize(rv - Nn * dot(rv, Nn)), B = cross(Nn, T); mat3 tbn = mat3(T, B, Nn);
        float rad = uRadius * clamp(-P.z / 3.0, 0.75, 1.35), occ = 0.0;
        for (int i = 0; i < ${N}; i++) {
          vec3 S = P + tbn * uKernel[i] * rad;
          vec4 c = uProj * vec4(S, 1.0); vec2 suv = c.xy / c.w * 0.5 + 0.5;
          if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) continue;
          float sz = viewAt(suv).z;
          float range = smoothstep(0.0, 1.0, rad / max(abs(P.z - sz), 1e-4));
          occ += (sz >= S.z + 0.02 * rad ? 1.0 : 0.0) * range;
        }
        gl_FragColor = vec4(vec3(1.0 - occ / float(${N})), 1.0);
      }` ,
    depthTest: false, depthWrite: false,
  });
  const blur = new THREE.ShaderMaterial({
    uniforms: { tAO: { value: aoRT.texture }, tDepth: { value: depthRT.depthTexture }, uRes: { value: new THREE.Vector2() } },
    vertexShader: QUAD_V,
    fragmentShader: /* glsl */`
      uniform sampler2D tAO, tDepth; uniform vec2 uRes; varying vec2 vUv;
      void main(){
        float d0 = texture2D(tDepth, vUv).x, s = 0.0, w = 0.0;
        for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) {
          vec2 o = (vec2(float(x), float(y)) + 0.5) / uRes; float dd = texture2D(tDepth, vUv + o).x;
          float k = 1.0 / (1.0 + 4000.0 * abs(dd - d0)); s += texture2D(tAO, vUv + o).r * k; w += k;
        }
        gl_FragColor = vec4(vec3(s / max(w, 1e-4)), 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  // multiply into whatever is on the canvas: result = dst * src
  const comp = new THREE.ShaderMaterial({
    uniforms: { tAO: { value: blurRT.texture }, uK: { value: 0.85 }, uPow: { value: 1.2 }, uVig: { value: 0 }, uAsp: { value: 1 } },
    vertexShader: QUAD_V,
    // and a lens vignette: the corners fall off a little, warm, as in a photograph (r3)
    fragmentShader: `uniform sampler2D tAO; uniform float uK, uPow, uVig, uAsp; varying vec2 vUv;
      void main(){ float a = uK > 0.0 ? pow(texture2D(tAO, vUv).r, uPow) : 1.0; vec2 q = (vUv - 0.5) * vec2(uAsp, 1.0) / max(uAsp, 1.0);
        float v = 1.0 - uVig * smoothstep(0.32, 0.78, length(q));
        gl_FragColor = vec4(vec3(mix(1.0, a, uK)) * mix(vec3(1.0), vec3(1.0, 0.97, 0.94), 1.0 - v) * v, 1.0); }`,
    transparent: true, depthTest: false, depthWrite: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
    blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  });
  // r3: depth of field for the model on the desk: the finished frame is copied, then each pixel gathers a disc whose
  // size is its distance from the focus plane (thin-lens circle of confusion), from the depth the occlusion pass made.
  // A close photograph of a model is never sharp front to back (both judges).
  let fbTex = null;
  const dofMat = new THREE.ShaderMaterial({
    uniforms: { tCol: { value: null }, tDepth: { value: depthRT.depthTexture }, uProjInv: { value: new THREE.Matrix4() }, uFocus: { value: 20 }, uK: { value: 1 }, uMax: { value: 10 }, uDbg: { value: +(new URLSearchParams('').get('dofdbg') || 0) }, uRes: { value: new THREE.Vector2() } },
    vertexShader: QUAD_V,
    fragmentShader: /* glsl */`
      uniform sampler2D tCol, tDepth; uniform mat4 uProjInv; uniform float uFocus, uK, uMax, uDbg; uniform vec2 uRes; varying vec2 vUv;
      // explicit level 0: these reads sit in a branch that differs pixel to pixel, where implicit derivatives are undefined
      float zAt(vec2 uv){ float d = textureLod(tDepth, uv, 0.0).x; vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return -p.z / p.w; }
      float coc(float z){ return clamp(abs(1.0 / uFocus - 1.0 / max(z, 0.1)) * uK, 0.0, uMax); }
      void main(){
        float z0 = zAt(vUv), c0 = coc(z0); vec3 acc = texture2D(tCol, vUv).rgb; float wsum = 1.0;
        if (uDbg > 0.5) { gl_FragColor = vec4(uDbg > 1.5 ? vec3(c0 / uMax) : acc, 1.0); return; }
        if (c0 > 0.6) {
          for (int i = 1; i < 14; i++) {
            float r = sqrt(float(i) / 14.0) * c0, a = float(i) * 2.39996;
            vec2 o = vec2(cos(a), sin(a)) * r / uRes, uv = vUv + o;
            float zi = zAt(uv), ci = coc(zi);
            // a sample counts if it is blurred enough to reach here, or lies behind us (no sharp bleed onto a blur)
            float w = smoothstep(r - 0.5, r + 0.5, max(ci, zi > z0 ? c0 : 0.0));
            acc += textureLod(tCol, uv, 0.0).rgb * w; wsum += w;
          }
        }
        gl_FragColor = vec4(acc / wsum, c0 / uMax);
      }`,
    depthTest: false, depthWrite: false,
  });
  // the gather runs at half resolution; this puts the sharp frame back where the blur is under a pixel or so
  const dofComp = new THREE.ShaderMaterial({
    uniforms: { tCol: { value: null }, tBlur: { value: null }, uMax: { value: 10 } },
    vertexShader: QUAD_V,
    fragmentShader: 'uniform sampler2D tCol, tBlur; uniform float uMax; varying vec2 vUv; void main(){ vec4 b = texture2D(tBlur, vUv); vec3 c = texture2D(tCol, vUv).rgb; gl_FragColor = vec4(mix(c, b.rgb, smoothstep(0.7, 2.2, b.a * uMax)), 1.0); }',
    depthTest: false, depthWrite: false,
  });
  let dofRT = null;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ao); quad.frustumCulled = false;
  const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const draw = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(quad, qCam); };

  return {
    // w, h: the region's size in CSS pixels; the viewport and scissor for it are already set on the canvas
    // depth of field over the whole canvas, after run() (it reuses run's depth). focus: metres to the sharp plane,
    // k: pixels of blur (at 1x) for something twice as far as the focus, max: the cap
    dof(camera, focus, k = 60, max = 7) {
      const pr = renderer.getPixelRatio(), size = renderer.getDrawingBufferSize(new THREE.Vector2());
      if (!fbTex || fbTex.width !== size.x || fbTex.height !== size.y) {
        if (fbTex) fbTex.dispose(); fbTex = new THREE.WebGLRenderTarget(size.x, size.y, { depthBuffer: false });
        renderer.setRenderTarget(fbTex); renderer.setRenderTarget(null);       // make its framebuffer exist
      }
      // the canvas is multisampled (antialias), and WebGL2 won't copyTexSubImage from a multisampled buffer, so the frame
      // is resolved into the target with a blit, and the binding three.js believes in (none) is put back after
      const gl = renderer.getContext(), fb = renderer.properties.get(fbTex).__webglFramebuffer;
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fb);
      gl.blitFramebuffer(0, 0, size.x, size.y, 0, 0, size.x, size.y, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      const hw = Math.max(2, size.x >> 1), hh = Math.max(2, size.y >> 1);
      if (!dofRT || dofRT.width !== hw || dofRT.height !== hh) { if (dofRT) dofRT.dispose(); dofRT = new THREE.WebGLRenderTarget(hw, hh, { depthBuffer: false, type: THREE.HalfFloatType }); }
      // uK: blur by relative distance from the focus, a model photographed close. Sizes are in half-res pixels.
      const u = dofMat.uniforms; u.tCol.value = fbTex.texture; u.uProjInv.value.copy(camera.projectionMatrixInverse); u.uFocus.value = focus; u.uK.value = k * focus * pr / 2; u.uMax.value = max * pr / 2; u.uRes.value.set(hw, hh);
      draw(dofMat, dofRT);
      dofComp.uniforms.tCol.value = fbTex.texture; dofComp.uniforms.tBlur.value = dofRT.texture; dofComp.uniforms.uMax.value = max * pr / 2;
      const ac = renderer.autoClear; renderer.autoClear = false; draw(dofComp, null); renderer.autoClear = ac;
    },
    // just the lens vignette, over whatever was drawn (the story on the desk)
    vignette(w, h, k) {
      comp.uniforms.uK.value = 0; comp.uniforms.uVig.value = k; comp.uniforms.uAsp.value = w / Math.max(h, 1);
      const ac = renderer.autoClear; renderer.autoClear = false; draw(comp, null); renderer.autoClear = ac;
    },
    run(scene, camera, w, h, strength = 0.85, vig = 0.2, dvIn = 0, radius = 0.16) {
      ao.uniforms.uRadius.value = radius;   // r4: the walk asks for a tighter one (a grey ring spread round the bowl and the mugs)
      comp.uniforms.uVig.value = vig; comp.uniforms.uAsp.value = w / Math.max(h, 1);
      // a quarter of a 2x frame (half of a 1x one): contact shadow is soft, the blur hides the rest
      const pr = renderer.getPixelRatio(), dv = dvIn || (pr >= 1.5 ? 4 : 2), W = Math.max(2, Math.round(w * pr / dv)), H = Math.max(2, Math.round(h * pr / dv));
      if (depthRT.width !== W || depthRT.height !== H) { depthRT.setSize(W, H); aoRT.setSize(W, H); blurRT.setSize(W, H); }
      const au = renderer.shadowMap.autoUpdate, ac = renderer.autoClear, bg = scene.background, mask = camera.layers.mask;
      // each solid draws with the depth material its shadow already uses (the paper's fold, the leaves' shapes, the
      // fronts' cuts), so the depth is what the eye sees: a flat override saw the 80's roof through the standing sheet
      const swap = [];
      scene.traverse((o) => { if (o.isMesh && o.layers.isEnabled(2)) { swap.push(o, o.material); o.material = o.customDepthMaterial || depthMat; } });
      renderer.shadowMap.autoUpdate = false; scene.background = null; camera.layers.set(2);
      renderer.setRenderTarget(depthRT); renderer.clear(); renderer.render(scene, camera);
      for (let i = 0; i < swap.length; i += 2) swap[i].material = swap[i + 1];
      scene.background = bg; camera.layers.mask = mask; renderer.shadowMap.autoUpdate = au;
      ao.uniforms.uProj.value.copy(camera.projectionMatrix); ao.uniforms.uProjInv.value.copy(camera.projectionMatrixInverse);
      ao.uniforms.uRes.value.set(W, H); blur.uniforms.uRes.value.set(W, H);
      draw(ao, aoRT); draw(blur, blurRT);
      comp.uniforms.uK.value = strength;
      renderer.autoClear = false; draw(comp, null); renderer.autoClear = ac;
    },
  };
}

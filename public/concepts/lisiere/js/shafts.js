// r16: sun shafts in the forest air for the walk (package 04, after 3d-sky-rays). The skill's screen-space version
// blurs the sky toward the sun's spot on screen, but on the porch the sun stands off to the left, outside the frame, so
// this marches the light instead: each pixel's ray, from the eye to whatever it hits, is sampled against the sun's own
// shadow map, and the air that the sun reaches adds a little warm light. The trunks, the crowns that cast and the
// cabin cut the light into shafts by themselves, and they move with the sun. Rendered on the side, like the contact
// shadow (js/ssao.js), and added over the finished frame:
//   1. depth of what stops a ray (the cabin, the trees with their leaf cut-outs, the ground), a quarter of a 2x frame
//   2. 28 steps along each ray through the shadow map, jittered in a 4 x 4 pattern, half of it height fog
//   3. a 4 x 4 depth-aware blur that takes the jitter out
//   4. added onto the canvas region the walk view was drawn in
// ?noshafts turns it off.
import * as THREE from 'three';

const QUAD_V = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const N = 28;

export function makeShafts(renderer) {
  const depthRT = new THREE.WebGLRenderTarget(2, 2, { depthTexture: new THREE.DepthTexture(2, 2, THREE.UnsignedIntType) });
  const rayRT = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false, type: THREE.HalfFloatType });
  const blurRT = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false, type: THREE.HalfFloatType });
  const depthMat = new THREE.MeshBasicMaterial({ colorWrite: false });
  const march = new THREE.ShaderMaterial({
    uniforms: {
      tDepth: { value: depthRT.depthTexture }, tShadow: { value: null }, uShadowM: { value: new THREE.Matrix4() },
      uProjInv: { value: new THREE.Matrix4() }, uCamW: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uMaxT: { value: 30 }, uFogH: { value: 0.12 },
    },
    vertexShader: QUAD_V,
    fragmentShader: /* glsl */`
      #include <packing>
      uniform sampler2D tDepth, tShadow; uniform mat4 uShadowM, uProjInv, uCamW; uniform vec3 uCam, uSunDir; uniform float uMaxT, uFogH;
      varying vec2 vUv;
      void main(){
        float d = texture2D(tDepth, vUv).x;
        vec4 vp = uProjInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); vp /= vp.w;
        vec3 wp = (uCamW * vec4(vp.xyz, 1.0)).xyz, rd = wp - uCam; float tEnd = length(rd); rd /= max(tEnd, 1e-4);
        if (d >= 0.99999) tEnd = uMaxT; tEnd = min(tEnd, uMaxT);
        vec2 cell = mod(floor(gl_FragCoord.xy), 4.0); float j = (cell.x * 4.0 + mod(cell.y * 3.0 + cell.x, 4.0) + 0.5) / 16.0;
        float dt = tEnd / float(${N}), lit = 0.0, all = 0.0;
        for (int i = 0; i < ${N}; i++) {
          vec3 p = uCam + rd * ((float(i) + j) * dt);
          vec4 sc = uShadowM * vec4(p, 1.0); sc.xyz /= sc.w;
          float l = 1.0;
          if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) l = step(sc.z - 0.003, unpackRGBAToDepth(texture2D(tShadow, sc.xy)));
          float air = exp(-max(p.y, 0.0) * uFogH) * dt;   // forest air is thicker near the floor
          lit += l * air; all += air;
        }
        // r: light that reached the air, g: all the air (for the depth-aware blur's weights, b: the view depth)
        gl_FragColor = vec4(lit, all, tEnd, 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  const blur = new THREE.ShaderMaterial({
    uniforms: { tRay: { value: rayRT.texture }, uRes: { value: new THREE.Vector2() } },
    vertexShader: QUAD_V,
    fragmentShader: /* glsl */`
      uniform sampler2D tRay; uniform vec2 uRes; varying vec2 vUv;
      void main(){
        vec4 c0 = texture2D(tRay, vUv); vec2 s = vec2(0.0); float w = 0.0;
        for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) {
          vec4 c = texture2D(tRay, vUv + (vec2(float(x), float(y)) + 0.5) / uRes);
          float k = 1.0 / (1.0 + 2.0 * abs(c.b - c0.b)); s += c.rg * k; w += k;
        }
        gl_FragColor = vec4(s / max(w, 1e-4), c0.b, 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  // added onto the canvas: the lit air in the sun's colour, stronger looking toward the sun (forward scattering), with
  // the unlit air taken back a touch so the shadowed bands between shafts read darker than plain haze
  const comp = new THREE.ShaderMaterial({
    uniforms: { tRay: { value: blurRT.texture }, uCol: { value: new THREE.Color() }, uK: { value: 0 }, uProjInv: { value: new THREE.Matrix4() }, uCamW: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) } },
    vertexShader: QUAD_V,
    fragmentShader: /* glsl */`
      uniform sampler2D tRay; uniform vec3 uCol, uCam, uSunDir; uniform float uK; uniform mat4 uProjInv, uCamW; varying vec2 vUv;
      void main(){
        vec4 r = texture2D(tRay, vUv);
        vec4 vp = uProjInv * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); vp /= vp.w; vec3 rd = normalize((uCamW * vec4(vp.xyz, 1.0)).xyz - uCam);
        float c = max(dot(rd, uSunDir), 0.0), phase = 0.15 + 2.4 * pow(c, 4.0) + 0.8 * pow(c, 1.5);   // forward scattering: the air glows toward the sun
        float shaft = r.r - 0.5 * (r.g - r.r);   // the shadowed air reads darker than plain haze
        gl_FragColor = vec4(uCol * max(shaft, 0.0) * phase * uK, 1.0);
      }`,
    transparent: true, depthTest: false, depthWrite: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), march); quad.frustumCulled = false;
  const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const draw = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(quad, qCam); };

  return {
    // w, h: the region in CSS pixels (its viewport and scissor are set on the canvas). sun: the shadow-casting light.
    // col: the sun's colour times its strength, k: how much (0 skips the pass), layer: what stops a ray
    run(scene, camera, w, h, sun, col, k, layer = 3, maxT = 22) {
      if (k <= 0.001 || !sun.shadow.map) return;
      const pr = renderer.getPixelRatio(), dv = pr >= 1.5 ? 4 : 2, W = Math.max(2, Math.round(w * pr / dv)), H = Math.max(2, Math.round(h * pr / dv));
      if (depthRT.width !== W || depthRT.height !== H) { depthRT.setSize(W, H); rayRT.setSize(W, H); blurRT.setSize(W, H); }
      const au = renderer.shadowMap.autoUpdate, ac = renderer.autoClear, bg = scene.background, mask = camera.layers.mask;
      const vp = renderer.getViewport(new THREE.Vector4()), sci = renderer.getScissor(new THREE.Vector4()), sct = renderer.getScissorTest();
      const swap = [];
      scene.traverse((o) => { if (o.isMesh && o.layers.isEnabled(layer) && o.visible) { swap.push(o, o.material); o.material = o.customDepthMaterial || depthMat; } });
      renderer.shadowMap.autoUpdate = false; scene.background = null; camera.layers.set(layer);
      renderer.setRenderTarget(depthRT); renderer.clear(); renderer.render(scene, camera);
      for (let i = 0; i < swap.length; i += 2) swap[i].material = swap[i + 1];
      scene.background = bg; camera.layers.mask = mask; renderer.shadowMap.autoUpdate = au;
      const sd = new THREE.Vector3().subVectors(sun.position, sun.target.position).normalize();
      const m = march.uniforms; m.tShadow.value = sun.shadow.map.texture; m.uShadowM.value.copy(sun.shadow.matrix);
      m.uProjInv.value.copy(camera.projectionMatrixInverse); m.uCamW.value.copy(camera.matrixWorld); m.uCam.value.setFromMatrixPosition(camera.matrixWorld); m.uSunDir.value.copy(sd); m.uMaxT.value = maxT;
      blur.uniforms.uRes.value.set(W, H);
      draw(march, rayRT); draw(blur, blurRT);
      const c = comp.uniforms; c.uCol.value.copy(col); c.uK.value = k; c.uProjInv.value.copy(camera.projectionMatrixInverse); c.uCamW.value.copy(camera.matrixWorld); c.uCam.value.copy(m.uCam.value); c.uSunDir.value.copy(sd);
      renderer.setRenderTarget(null); renderer.setViewport(vp); renderer.setScissor(sci); renderer.setScissorTest(sct);
      renderer.autoClear = false; quad.material = comp; renderer.render(quad, qCam); renderer.autoClear = ac;
    },
  };
}

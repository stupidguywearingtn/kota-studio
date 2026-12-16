(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,43216,e=>{"use strict";let t,n;var i=e.i(31067),o=e.i(71645),r=e.i(90072),a=e.i(38408),s=r,l=r;let d=new l.VQ,u=new l.cE;class c extends l.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new l.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new l.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new l.hC(t,6,1);return this.setAttribute("instanceStart",new l.Zq(n,3,0)),this.setAttribute("instanceEnd",new l.Zq(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let i=new l.hC(n,2*t,1);return this.setAttribute("instanceColorStart",new l.Zq(i,t,0)),this.setAttribute("instanceColorEnd",new l.Zq(i,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new l.nw(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new l.VQ);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),d.setFromBufferAttribute(t),this.boundingBox.union(d))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new l.L0),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let o=0,r=e.count;o<r;o++)u.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(u)),u.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(u));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var f=r,h=e.i(8560);let p=parseInt(r.Tu.replace(/\D+/g,""));class m extends f.Zg{constructor(e){super({type:"LineMaterial",uniforms:f.SP.clone(f.SP.merge([h.O.common,h.O.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new f.wq(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${p>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let y=p>=125?"uv1":"uv2",v=new s.$i,g=new s.cE,x=new s.cE,w=new s.$i,S=new s.$i,z=new s.$i,E=new s.cE,b=new s.nd,A=new s._i,M=new s.cE,L=new s.VQ,_=new s.L0,O=new s.$i;function U(e,t,i){return O.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),O.multiplyScalar(1/O.w),O.x=n/i.width,O.y=n/i.height,O.applyMatrix4(e.projectionMatrixInverse),O.multiplyScalar(1/O.w),Math.abs(Math.max(O.x,O.y))}class I extends s.kE{constructor(e=new c,t=new m({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let e=0,o=0,r=t.count;e<r;e++,o+=2)g.fromBufferAttribute(t,e),x.fromBufferAttribute(n,e),i[o]=0===o?0:i[o-1],i[o+1]=i[o]+g.distanceTo(x);let o=new s.hC(i,2,1);return e.setAttribute("instanceDistanceStart",new s.Zq(o,1,0)),e.setAttribute("instanceDistanceEnd",new s.Zq(o,1,1)),this}raycast(e,i){let o,r,a=this.material.worldUnits,l=e.camera;null!==l||a||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let d=void 0!==e.params.Line2&&e.params.Line2.threshold||0;t=e.ray;let u=this.matrixWorld,c=this.geometry,f=this.material;if(n=f.linewidth+d,null===c.boundingSphere&&c.computeBoundingSphere(),_.copy(c.boundingSphere).applyMatrix4(u),a)o=.5*n;else{let e=Math.max(l.near,_.distanceToPoint(t.origin));o=U(l,e,f.resolution)}if(_.radius+=o,!1!==t.intersectsSphere(_)){if(null===c.boundingBox&&c.computeBoundingBox(),L.copy(c.boundingBox).applyMatrix4(u),a)r=.5*n;else{let e=Math.max(l.near,L.distanceToPoint(t.origin));r=U(l,e,f.resolution)}L.expandByScalar(r),!1!==t.intersectsBox(L)&&(a?function(e,i){let o=e.matrixWorld,r=e.geometry,a=r.attributes.instanceStart,l=r.attributes.instanceEnd,d=Math.min(r.instanceCount,a.count);for(let r=0;r<d;r++){A.start.fromBufferAttribute(a,r),A.end.fromBufferAttribute(l,r),A.applyMatrix4(o);let d=new s.cE,u=new s.cE;t.distanceSqToSegment(A.start,A.end,u,d),u.distanceTo(d)<.5*n&&i.push({point:u,pointOnLine:d,distance:t.origin.distanceTo(u),object:e,face:null,faceIndex:r,uv:null,[y]:null})}}(this,i):function(e,i,o){let r=i.projectionMatrix,a=e.material.resolution,l=e.matrixWorld,d=e.geometry,u=d.attributes.instanceStart,c=d.attributes.instanceEnd,f=Math.min(d.instanceCount,u.count),h=-i.near;t.at(1,z),z.w=1,z.applyMatrix4(i.matrixWorldInverse),z.applyMatrix4(r),z.multiplyScalar(1/z.w),z.x*=a.x/2,z.y*=a.y/2,z.z=0,E.copy(z),b.multiplyMatrices(i.matrixWorldInverse,l);for(let i=0;i<f;i++){if(w.fromBufferAttribute(u,i),S.fromBufferAttribute(c,i),w.w=1,S.w=1,w.applyMatrix4(b),S.applyMatrix4(b),w.z>h&&S.z>h)continue;if(w.z>h){let e=w.z-S.z,t=(w.z-h)/e;w.lerp(S,t)}else if(S.z>h){let e=S.z-w.z,t=(S.z-h)/e;S.lerp(w,t)}w.applyMatrix4(r),S.applyMatrix4(r),w.multiplyScalar(1/w.w),S.multiplyScalar(1/S.w),w.x*=a.x/2,w.y*=a.y/2,S.x*=a.x/2,S.y*=a.y/2,A.start.copy(w),A.start.z=0,A.end.copy(S),A.end.z=0;let d=A.closestPointToPointParameter(E,!0);A.at(d,M);let f=s.rB.lerp(w.z,S.z,d),p=f>=-1&&f<=1,m=E.distanceTo(M)<.5*n;if(p&&m){A.start.fromBufferAttribute(u,i),A.end.fromBufferAttribute(c,i),A.start.applyMatrix4(l),A.end.applyMatrix4(l);let n=new s.cE,r=new s.cE;t.distanceSqToSegment(A.start,A.end,r,n),o.push({point:r,pointOnLine:n,distance:t.origin.distanceTo(r),object:e,face:null,faceIndex:i,uv:null,[y]:null})}}}(this,l,i))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(v),this.material.uniforms.resolution.value.set(v.z,v.w))}}class D extends c{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,i=new Float32Array(2*n);if(3===t)for(let o=0;o<n;o+=t)i[2*o]=e[o],i[2*o+1]=e[o+1],i[2*o+2]=e[o+2],i[2*o+3]=e[o+3],i[2*o+4]=e[o+4],i[2*o+5]=e[o+5];else for(let o=0;o<n;o+=t)i[2*o]=e[o],i[2*o+1]=e[o+1],i[2*o+2]=e[o+2],i[2*o+3]=e[o+3],i[2*o+4]=e[o+4],i[2*o+5]=e[o+5],i[2*o+6]=e[o+6],i[2*o+7]=e[o+7];return super.setColors(i,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class P extends I{constructor(e=new D,t=new m({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let T=o.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:s,lineWidth:l,segments:d,dashed:u,...f},h){var p,y;let v=(0,a.f)(e=>e.size),g=o.useMemo(()=>d?new I:new P,[d]),[x]=o.useState(()=>new m),w=(null==n||null==(p=n[0])?void 0:p.length)===4?4:3,S=o.useMemo(()=>{let i=d?new c:new D,o=e.map(e=>{let t=Array.isArray(e);return e instanceof r.cE||e instanceof r.$i?[e.x,e.y,e.z]:e instanceof r.wq?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(i.setPositions(o.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof r.Es?e.toArray():e);i.setColors(e.flat(),w)}return i},[e,d,n,w]);return o.useLayoutEffect(()=>{g.computeLineDistances()},[e,g]),o.useLayoutEffect(()=>{u?x.defines.USE_DASH="":delete x.defines.USE_DASH,x.needsUpdate=!0},[u,x]),o.useEffect(()=>()=>{S.dispose(),x.dispose()},[S]),o.createElement("primitive",(0,i.f)({object:g,ref:h},f),o.createElement("primitive",{object:S,attach:"geometry"}),o.createElement("primitive",(0,i.f)({object:x,attach:"material",color:t,vertexColors:!!n,resolution:[v.width,v.height],linewidth:null!=(y=null!=s?s:l)?y:1,dashed:u,transparent:4===w},f)))});e.s(["f",0,T],43216)},47666,e=>{e.q("/concepts/rive-et-pierre/_next/static/media/draco_decoder.3fxh80hta8g-w.js")},82246,e=>{e.q("/concepts/rive-et-pierre/_next/static/media/draco_decoder.1bybcc4ldd_qd.wasm")},30405,e=>{e.q("/concepts/rive-et-pierre/_next/static/media/draco_wasm_wrapper.12tceh-ordsvm.js")},64545,e=>{e.q("/concepts/rive-et-pierre/_next/static/media/draco_decoder.0b9du-p-095or.wasm")},50363,e=>{e.q("/concepts/rive-et-pierre/_next/static/media/draco_wasm_wrapper.17xdiksd57u-k.js")},14299,93564,39162,e=>{"use strict";var t=e.i(89970),n=e.i(167),i=e.i(63671),o=e.i(68214),r=e.i(94566),a=e.i(17039),s=e.i(90072);let l=new s.cE,d=new s.cE,u={controls:null,camera:null,target:new s.cE(0,34,4),lastInteraction:0,interacting:!1,fpActive:!1,introDone:!1,getSpherical(){let e=this.camera,t=this.target;if(this.controls)return this.controls.getTarget(l),t.copy(l),{tx:t.x,ty:t.y,tz:t.z,r:this.controls.distance,az:this.controls.azimuthAngle,pol:this.controls.polarAngle};if(!e)return{tx:t.x,ty:t.y,tz:t.z,r:150,az:.6,pol:1.2};l.copy(e.position).sub(t);let n=new s.tQ().setFromVector3(l);return{tx:t.x,ty:t.y,tz:t.z,r:n.radius,az:n.theta,pol:n.phi}},setSpherical(e){let t=Math.sin(e.pol),n=e.tx+e.r*t*Math.sin(e.az),i=e.ty+e.r*Math.cos(e.pol),o=e.tz+e.r*t*Math.cos(e.az);this.setLookAt(n,i,o,e.tx,e.ty,e.tz)},setLookAt(e,t,n,i,o,r){this.target.set(i,o,r),this.controls&&this.controls.setLookAt(e,t,n,i,o,r,!1),this.camera&&(this.camera.position.set(e,t,n),this.camera.lookAt(d.set(i,o,r)))},setFov(e){!this.camera||.01>Math.abs(this.camera.fov-e)||(this.camera.fov=e,this.camera.updateProjectionMatrix())},setNear(e,t){this.camera&&(this.camera.near!==e||this.camera.far!==t)&&(this.camera.near=e,this.camera.far=t,this.camera.updateProjectionMatrix())}};function c(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),e+n}window.__rig=u,e.s(["w",0,u,"z",0,c],93564);let f=new Set(["FLOOR","APARTMENT","WALKTHROUGH"]),h=null,p=null;function m(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}function y(e){let t=window.innerWidth/Math.max(1,window.innerHeight);return t<1.1?e*Math.min(1.9,1.15/t):e}let v={front:{t:[0,34,6],r:152,az:.02,pol:1.36},east:{t:[0,34,0],r:150,az:Math.PI/2,pol:1.3},west:{t:[0,34,0],r:150,az:-Math.PI/2,pol:1.3},north:{t:[0,34,0],r:150,az:Math.PI,pol:1.3},aerial:{t:[0,20,12],r:210,az:.78,pol:.78},street:{t:[0,22,0],r:74,az:.3,pol:1.5},top:{t:[0,0,6],r:230,az:1e-4,pol:.03}};function g(){return{tx:0,ty:38,tz:4,r:y(188),az:.56,pol:1.39}}function x(){return{tx:0,ty:16,tz:10,r:52,az:-.25,pol:1.5}}function w(e,t){let n=t[0],i=1/0;for(let o of t){let t=Math.abs(c(e,o)-e);t<i&&(i=t,n=o)}return c(e,n)}function S(e,t,i){let o=(0,n.c)(e)+.6;if(i)return{tx:0,ty:o,tz:0,r:y(108),az:c(t.az,0),pol:.015};let r=w(t.az,[Math.PI/4,-Math.PI/4,3*Math.PI/4,-3*Math.PI/4]);return{tx:0,ty:o,tz:.5,r:y(52),az:r,pol:.86}}function z(e,t){let i=n.t+5+n.B*e;return{tx:0,ty:.53*i,tz:2,r:y(120+1.35*i),az:t.az,pol:1.32}}function E(e){let t=o.Y.getState(),r=u.getSpherical(),a="top"===t.floorView.projection;switch(e.mode){case"BUILDING":return g();case"FLOOR":return S(e.level??1,r,a);case"APARTMENT":return function(e,t,o,r,a){let s=o?.units.find(e=>e.unitId===t),l=(0,i.l)((0,n.f)(e)).units.find(e=>e.id===s?.layout.unit),d=(0,n.c)(e)+.6;if(!l)return S(e,r,a);let u=l.bounds,f=Math.max(u.x1-u.x0,u.z1-u.z0),h=(u.x0+u.x1)/2,p=(u.z0+u.z1)/2;if(a)return{tx:h,ty:d,tz:p,r:y(2.6*f+18),az:c(r.az,0),pol:.015};let m=p>0?0:Math.PI,v=w(r.az,[m+Math.PI/5,m-Math.PI/5]);return{tx:h,ty:d,tz:p,r:y(1.25*f+10),az:v,pol:.8}}(e.level??1,e.unit??"",t.inventory,r,a);case"EXPLODED":return z(t.explode.distance,r);case"AMENITIES":return function(e,t){let n=t?.amenities.find(t=>t.id===e.amenity);if(!n)return{tx:0,ty:18,tz:14,r:y(240),az:.7,pol:.98};let[i,o,r]=n.camera.position,[a,s,l]=n.camera.target,d=i-a,u=o-s,c=r-l,f=Math.hypot(d,u,c);return{tx:a,ty:s,tz:l,r:y(f),az:Math.atan2(d,c),pol:Math.acos(u/f)}}(e,t.inventory);default:return null}}function b(e,t,i){let o={};for(let r of n.x){let a={lift:0,cut:0,hidden:!1,interior:0};if("FLOOR"===e.mode||"APARTMENT"===e.mode){let t=e.level??1;r>t?(a.lift=40+(r-t)*2.4,a.hidden=!0):r===t&&(a.cut=1,a.interior=1)}else"WALKTHROUGH"===e.mode?r===e.level&&(a.cut=1,a.interior=1):"EXPLODED"===e.mode&&(a.lift=r===n.D?0:r*t,a.cut=i.facade||r===n.D||r===n.B?0:1);o[r]=a}return o}function A(e){let t=o.Y.getState().inventory;return t?.units.filter(t=>t.level===e).map(e=>e.unitId)??[]}function M(e,t,n,i,o={}){let r=u.getSpherical(),a={...r,fov:u.camera?.fov??38},s=c(r.az,t.az),l=()=>{u.setSpherical(a),u.setFov(a.fov)};if(o.phased){let o=Math.max(1.55*t.r,Math.min(r.r,2.4*t.r));e.to(a,{az:s,tx:t.tx,ty:t.ty,tz:t.tz,duration:.6*i,ease:"power2.inOut",onUpdate:l},n),e.to(a,{r:o,pol:Math.min(r.pol,1.32),duration:.5*i,ease:"power1.inOut",onUpdate:l},n),e.to(a,{r:t.r,pol:t.pol,duration:.55*i,ease:"power3.inOut",onUpdate:l},n+.45*i)}else e.to(a,{az:s,tx:t.tx,ty:t.ty,tz:t.tz,r:t.r,pol:t.pol,duration:i,ease:"power3.inOut",onUpdate:l},n);void 0!==o.fov&&e.to(a,{fov:o.fov,duration:.8*i,ease:"power2.inOut",onUpdate:l},n+.1*i)}function L(){p&&(p.kill(),p=null)}function _(e){"WALKTHROUGH"===e?u.setNear(.05,2600):"APARTMENT"===e||"FLOOR"===e?u.setNear(.2,4200):u.setNear(.6,6e3)}function O(e,n=1.4,i){L();let o=t.f.timeline({onUpdate:r.x});p=o,M(o,e,0,m()?1e-4:n,{fov:i}),m()&&o.progress(1)}let U=-1,I=!1;function D(){h&&!u.introDone&&h.progress(1)}e.s(["r",0,38,"f",0,f,"y",0,function(){let e=o.Y.getState();if("EXPLODED"!==e.nav.mode)return;U!==e.explode.distance&&(U>=0&&O(z(e.explode.distance,u.getSpherical()),.9),U=e.explode.distance);let i=b(e.nav,e.explode.distance,e.explode.layers),a=m()?1e-4:1,s=t.f.timeline({onUpdate:r.x});n.x.forEach((e,t)=>{s.to(r.v[e],{lift:i[e].lift,cut:i[e].cut,duration:.55*a,ease:"power2.out",overwrite:"auto"},.012*t*a)}),s.to(r.E,{structure:+!!e.explode.layers.structure,layouts:+!!e.explode.layers.layouts,landscape:+!!e.explode.layers.landscape,duration:.5*a,overwrite:"auto"},0)},"L",0,g,"s",0,L,"O",0,x,"g",0,E,"e",0,function(){I=!0,D()},"k",0,function(){let e=o.Y.getState();if("WALKTHROUGH"===e.nav.mode)return;let t=E(e.nav);t&&O(t,1.4,"top"===e.floorView.projection&&f.has(e.nav.mode)?24:38)},"K",0,function(e){let n=m()||I,i=g(),o=x();u.setSpherical(o),r.E.intro=0;let a=t.f.timeline({onUpdate:r.x,onComplete:()=>{u.introDone=!0,e()}});if(h=a,n)return r.E.intro=1,u.setSpherical(i),a.progress(1),u.introDone=!0,e(),a;a.to(r.E,{intro:1,duration:4.2,ease:"power2.inOut"},.1);let s=t.f.timeline({onUpdate:r.x});return p=s,M(s,i,0,5.2,{phased:!1}),a.add(s,0),a},"h",0,function(e,i){let s=o.Y.getState(),l=m(),d=l?1e-4:1;h?.kill(),L(),u.fpActive=!1,s.setTransitioning(!0);let c=t.f.timeline({onUpdate:r.x,onComplete:()=>{o.Y.getState().setTransitioning(!1),"WALKTHROUGH"===i.mode&&(u.fpActive=!0),(0,r.x)()}});h=c;let y=b(i,s.explode.distance,s.explode.layers),v=f.has(i.mode),g=!f.has(e.mode),x=0;for(let e of n.x){let t=r.v[e],n=y[e];n.interior<t.interior-.001&&(c.to(t,{interior:n.interior,duration:.5*d,ease:"power2.in"},0),x=Math.max(x,.4*d)),n.cut<t.cut-.001&&(c.to(t,{cut:n.cut,duration:.65*d,ease:"power2.inOut"},.25*d),x=Math.max(x,.6*d))}let w=x>0?x:.3*d,S=n.x.filter(e=>y[e].lift>r.v[e].lift+.01),z=n.x.filter(e=>y[e].lift<r.v[e].lift-.01).reverse(),O="EXPLODED"===i.mode||"EXPLODED"===e.mode?.045:.03;for(let e of(S.forEach((e,t)=>{let n=r.v[e],i=y[e];c.to(n,{lift:i.lift,duration:1.1*d,ease:"power3.inOut",onStart:()=>{n.hidden=!1},onComplete:()=>{n.hidden=i.hidden}},w+t*O*d)}),z.forEach((e,t)=>{let n=r.v[e];n.hidden=!1,c.to(n,{lift:y[e].lift,duration:1.1*d,ease:"power3.inOut",onComplete:()=>n.hidden=y[e].hidden},w+t*O*d)}),n.x))S.includes(e)||z.includes(e)||(r.v[e].hidden=y[e].hidden);let I=w+1.1*d+Math.max(S.length,z.length)*O*d,D=v&&g?Math.max(+d,w+.6*d):w+.35*d;for(let e of n.x){let t=r.v[e],n=y[e];n.cut>t.cut+.001&&c.to(t,{cut:n.cut,duration:.8*d,ease:"power2.inOut"},D),n.interior>t.interior+.001&&c.to(t,{interior:n.interior,duration:+d,ease:"power3.out"},D+.5*d)}let P=i.level??e.level;if(null!=P)for(let e of A(P)){let t=(0,r.G)(e),n=+(("APARTMENT"===i.mode||"WALKTHROUGH"===i.mode)&&i.unit===e),o=+(("APARTMENT"===i.mode||"WALKTHROUGH"===i.mode)&&i.unit!==e);c.to(t,{focus:n,fade:o,duration:.9*d,ease:"power2.inOut"},"APARTMENT"===i.mode?.2*d:0)}if(null!==e.level&&e.level!==i.level)for(let t of A(e.level))c.to((0,r.G)(t),{focus:0,fade:0,duration:.5*d},0);let T="EXPLODED"===i.mode;T&&(U=s.explode.distance),c.to(r.E,{explodeLabels:+!!T,structure:T&&s.explode.layers.structure?1:0,layouts:T&&s.explode.layers.layouts?1:0,landscape:T&&!s.explode.layers.landscape?0:1,duration:.8*d,ease:"power2.inOut"},T?.5*I:0),r.E.amenityFocus="AMENITIES"===i.mode?i.amenity:null,c.to(r.E,{amenityGlow:"AMENITIES"===i.mode&&i.amenity?1:0,duration:.8*d},.2*d);let C=t.f.timeline({onUpdate:r.x});if(p=C,_("WALKTHROUGH"===i.mode?"APARTMENT":i.mode),"WALKTHROUGH"===i.mode){let e=function(e){let t=o.Y.getState(),i=t.inventory?.units.find(t=>t.unitId===e.unit);if(!i)return null;let r=((0,a.peekInterior)(i.layout.template,t.interior.theme)??(0,a.prepareInterior)(i.layout.template,t.interior.theme)).units[i.layout.unit],s=(0,n.c)(i.level);return{start:r.start,y:s}}(i);if(e&&u.camera){let t=u.camera.position.clone(),n=u.target.clone(),i={x:e.start.x,y:e.y+1.62,z:e.start.z},a={x:e.start.lookX,y:e.y+1.5,z:e.start.lookZ},s={t:0},l={x:(t.x+i.x)/2,y:Math.max(t.y,i.y+9),z:(t.z+i.z)/2};C.to(s,{t:1,duration:2.4*d,ease:"power2.inOut",onUpdate:()=>{let e=s.t,r=1-e,d=r*r*t.x+2*r*e*l.x+e*e*i.x,c=r*r*t.y+2*r*e*l.y+e*e*i.y,f=r*r*t.z+2*r*e*l.z+e*e*i.z,h=Math.min(1,1.25*e);u.setLookAt(d,c,f,n.x+(a.x-n.x)*h,n.y+(a.y-n.y)*h,n.z+(a.z-n.z)*h),u.setFov(38+(o.Y.getState().fov-38)*e)},onComplete:()=>_("WALKTHROUGH")},.15*d),c.to(r.E,{ceilings:1,duration:.6*d},1.7*d)}}else{c.to(r.E,{ceilings:0,duration:.3*d},0);let t=E(i);if(t){let n=f.has(i.mode)&&g,r=(n?2.6:"BUILDING"===i.mode&&f.has(e.mode)?2.2:1.9)*d,a="top"===o.Y.getState().floorView.projection&&("FLOOR"===i.mode||"APARTMENT"===i.mode);M(C,t,"WALKTHROUGH"===e.mode?0:n?.05:.15*d,r,{phased:n,fov:a?24:38})}}l&&(c.progress(1),C.progress(1))},"P",0,D,"Z",0,function(e){let t=v[e];O({tx:t.t[0],ty:t.t[1],tz:t.t[2],r:y(t.r),az:t.az,pol:t.pol},1.6,38)}],14299);let P={zenith:"#040811",horizon:"#18233a",ground:"#08090c",sun:"#a9bcff",sunIntensity:0,hemiSky:"#2b3a5c",hemiGround:"#0b0c0f",hemiIntensity:.32,env:.22,fog:"#101827",fogDensity:.0011,night:1,lit:.56,moon:1},T=[[0,P],[4.8,{...P,zenith:"#0a1226",horizon:"#2e3250",fog:"#1d2236",lit:.3}],[6,{zenith:"#304a7c",horizon:"#f0a27a",ground:"#2a2522",sun:"#ffab74",sunIntensity:1.1,hemiSky:"#9cb0d6",hemiGround:"#4a3d34",hemiIntensity:.5,env:.5,fog:"#d2a08e",fogDensity:.0013,night:.45,lit:.2,moon:.2}],[7.2,{zenith:"#4a76b3",horizon:"#f2cdb0",ground:"#5a5348",sun:"#ffd9b0",sunIntensity:2.2,hemiSky:"#b6cbe6",hemiGround:"#5a5046",hemiIntensity:.65,env:.8,fog:"#dccbc0",fogDensity:.001,night:.08,lit:.06,moon:0}],[9,{zenith:"#3f74ba",horizon:"#cfe0ee",ground:"#6e6a60",sun:"#fff1dc",sunIntensity:2.8,hemiSky:"#bdd4ec",hemiGround:"#605b51",hemiIntensity:.72,env:.95,fog:"#c9d7e3",fogDensity:.0011,night:0,lit:.03,moon:0}],[13,{zenith:"#3569b0",horizon:"#d5e4ef",ground:"#78736a",sun:"#fff8ec",sunIntensity:3.1,hemiSky:"#c3d7ea",hemiGround:"#666055",hemiIntensity:.75,env:1,fog:"#cbd8e3",fogDensity:.00105,night:0,lit:.02,moon:0}],[16.2,{zenith:"#3e6aa8",horizon:"#e7dcc4",ground:"#736a5c",sun:"#ffe7c2",sunIntensity:2.8,hemiSky:"#c9cfd8",hemiGround:"#645a4c",hemiIntensity:.7,env:.92,fog:"#d8d2c6",fogDensity:.0011,night:0,lit:.03,moon:0}],[17.4,{zenith:"#476ba3",horizon:"#f4c287",ground:"#6b5a48",sun:"#ffbd72",sunIntensity:2.4,hemiSky:"#cfc5c0",hemiGround:"#5e4d3d",hemiIntensity:.62,env:.85,fog:"#e6c39c",fogDensity:.001,night:.06,lit:.1,moon:0}],[18.5,{zenith:"#2f4270",horizon:"#ef8656",ground:"#3a2c27",sun:"#ff8650",sunIntensity:1.25,hemiSky:"#a487a0",hemiGround:"#3c2c28",hemiIntensity:.45,env:.55,fog:"#c48473",fogDensity:.0012,night:.45,lit:.32,moon:.1}],[19.5,{zenith:"#121a33",horizon:"#5d4c70",ground:"#14131a",sun:"#c48ab0",sunIntensity:.12,hemiSky:"#53587a",hemiGround:"#17151b",hemiIntensity:.34,env:.3,fog:"#342f48",fogDensity:.0012,night:.85,lit:.5,moon:.6}],[21.2,P],[24,P]].map(([e,t])=>({h:e,zenith:new s.Es(t.zenith),horizon:new s.Es(t.horizon),ground:new s.Es(t.ground),sun:new s.Es(t.sun),hemiSky:new s.Es(t.hemiSky),hemiGround:new s.Es(t.hemiGround),fog:new s.Es(t.fog),sunIntensity:t.sunIntensity,hemiIntensity:t.hemiIntensity,env:t.env,fogDensity:t.fogDensity,night:t.night,lit:t.lit,moon:t.moon})),C={zenith:new s.Es,horizon:new s.Es,ground:new s.Es,sun:new s.Es,hemiSky:new s.Es,hemiGround:new s.Es,fog:new s.Es,sunIntensity:0,hemiIntensity:0,env:0,fogDensity:0,night:0,lit:0,moon:0},B=new s.cE,R=new s.cE(-.42,.72,-.55).normalize();e.s(["J",0,[{id:"sunrise",label:"Lever du soleil",hour:6.3},{id:"morning",label:"Matin",hour:9},{id:"afternoon",label:"Après-midi",hour:14.5},{id:"golden",label:"Heure dorée",hour:17.4},{id:"sunset",label:"Coucher du soleil",hour:18.55},{id:"night",label:"Nuit",hour:21.6}],"O",0,function(e){let t=Math.floor(e)%24,n=Math.round((e-Math.floor(e))*60)%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`},"L",0,function(){return R},"P",0,function(e){let t=(e%24+24)%24,n=0;for(;n<T.length-2&&T[n+1].h<=t;)n++;let i=T[n],o=T[n+1],r=s.rB.smoothstep(t,i.h,o.h);return C.zenith.copy(i.zenith).lerp(o.zenith,r),C.horizon.copy(i.horizon).lerp(o.horizon,r),C.ground.copy(i.ground).lerp(o.ground,r),C.sun.copy(i.sun).lerp(o.sun,r),C.hemiSky.copy(i.hemiSky).lerp(o.hemiSky,r),C.hemiGround.copy(i.hemiGround).lerp(o.hemiGround,r),C.fog.copy(i.fog).lerp(o.fog,r),C.sunIntensity=s.rB.lerp(i.sunIntensity,o.sunIntensity,r),C.hemiIntensity=s.rB.lerp(i.hemiIntensity,o.hemiIntensity,r),C.env=s.rB.lerp(i.env,o.env,r),C.fogDensity=s.rB.lerp(i.fogDensity,o.fogDensity,r),C.night=s.rB.lerp(i.night,o.night,r),C.lit=s.rB.lerp(i.lit,o.lit,r),C.moon=s.rB.lerp(i.moon,o.moon,r),C},"S",0,function(e){let t=(e-6)/13,n=1.95-3.9*t,i=1.02*Math.sin(Math.min(Math.max(t,-.1),1.1)*Math.PI)-.04;return B.set(Math.cos(i)*Math.sin(n),Math.sin(i),Math.cos(i)*Math.cos(n)),B}],39162)},520,e=>{"use strict";var t=e.i(75949),n=e.i(78056);let i=new Map;e.s(["f",0,function(e){let o=i.get(e);return o||(o=(0,n.A)(e,t.W.textures,t.W.textureSize||512),i.set(e,o)),o}])}]);
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,18614,e=>{"use strict";var t=e.i(37178),i=e.i(92512);let r=(0,e.i(64301).f)("minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var a=e.i(54108),s=e.i(22107),o=e.i(19455),n=e.i(24529),l=e.i(23572);let c=null,h=!1,d=1,u=new Map,f=new Map,p=async t=>{let{buildBlockForm:i}=await e.A(22809);return i(t)},m=t=>{let i=JSON.stringify(l.f.map(e=>t[e])),r=f.get(i);if(r)return r;let a=(t=>{let i=h?null:(()=>{if(c||"u"<typeof Worker)return c;try{c=e.r(30203)(Worker,{type:"module"})}catch{return null}return c.onmessage=e=>{let{id:t,build:i,error:r}=e.data,a=u.get(t);a&&(u.delete(t),i?a.resolve(i):a.reject(Error(r??"Block form build failed")))},c.onerror=()=>{u.forEach(e=>e.reject(Error("Block form worker failed"))),u.clear(),c?.terminate(),c=null,h=!0},c})();if(!i)return p(t);let r=d++;return new Promise((e,a)=>{u.set(r,{resolve:e,reject:a}),i.postMessage({id:r,settings:t})}).catch(()=>p(t))})(t);if(f.set(i,a),a.catch(()=>f.delete(i)),f.size>12){let e=f.keys().next().value;void 0!==e&&f.delete(e)}return a},v={linear:e=>e,"ease-out":e=>1-Math.pow(1-e,3),"ease-in-out":e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},g=e=>Math.min(1,Math.max(0,e)),x=(e,t)=>v[e](g(t));var M=e.i(88177),S=e.i(26687);let w={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var P=M;class _{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}let b=new P.Sc(-1,1,1,-1,0,1);class E extends P.ld{constructor(){super(),this.setAttribute("position",new P.ki([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new P.ki([0,2,0,0,2,0],2))}}let T=new E;class C{constructor(e){this._mesh=new P.kE(T,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,b)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class y extends _{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof M.Zg?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=M.SP.clone(e.uniforms),this.material=new M.Zg({name:void 0!==e.name?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new C(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class R extends _{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r,a,s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0),this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,0xffffffff),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,0xffffffff),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class D extends _{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class A{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),void 0===t){let i=e.getSize(new M.wq);this._width=i.width,this._height=i.height,(t=new M.qL(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:M.HN})).texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y(w),this.copyPass.material.blending=M.A1,this.timer=new M.US}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);-1!==t&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),void 0===e&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(!1!==r.enabled){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let t=this.renderer.getContext(),i=this.renderer.state.buffers.stencil;i.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),i.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}void 0!==R&&(r instanceof R?i=!0:r instanceof D&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(void 0===e){let t=this.renderer.getSize(new M.wq);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}let N={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new M.wq},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new M.nd},cameraProjectionMatrixInverse:{value:new M.nd},cameraWorldMatrix:{value:new M.nd},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new M.cE(-1,-1,-1)},sceneBoxMax:{value:new M.cE(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},U={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},z={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`},k={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:I(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new M.wq},cameraProjectionMatrixInverse:{value:new M.nd},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function I(e,t,i){let r=function(e,t,i){let r=[];for(let a=0;a<e;a++){let s=2*Math.PI*t*a/e,o=Math.pow(a/(e-1),i);r.push(new M.cE(Math.cos(s),Math.sin(s),o))}return r}(e,t,i),a="vec3[SAMPLES](";for(let t=0;t<e;t++){let i=r[t];a+=`vec3(${i.x}, ${i.y}, ${i.z})${t<e-1?",":")"}`}return a}class L{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(256*e.random());this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[255&e];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,r,a,s,o,n=.5*(Math.sqrt(3)-1)*(e+t),l=Math.floor(e+n),c=Math.floor(t+n),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=e-(l-d),f=t-(c-d);u>f?(s=1,o=0):(s=0,o=1);let p=u-s+h,m=f-o+h,v=u-1+2*h,g=f-1+2*h,x=255&l,M=255&c,S=this.perm[x+this.perm[M]]%12,w=this.perm[x+s+this.perm[M+o]]%12,P=this.perm[x+1+this.perm[M+1]]%12,_=.5-u*u-f*f;_<0?i=0:(_*=_,i=_*_*this._dot(this.grad3[S],u,f));let b=.5-p*p-m*m;b<0?r=0:(b*=b,r=b*b*this._dot(this.grad3[w],p,m));let E=.5-v*v-g*g;return E<0?a=0:(E*=E,a=E*E*this._dot(this.grad3[P],v,g)),70*(i+r+a)}noise3d(e,t,i){let r,a,s,o,n,l,c,h,d,u,f=1/3*(e+t+i),p=Math.floor(e+f),m=Math.floor(t+f),v=Math.floor(i+f),g=1/6*(p+m+v),x=e-(p-g),M=t-(m-g),S=i-(v-g);x>=M?M>=S?(n=1,l=0,c=0,h=1,d=1,u=0):(x>=S?(n=1,l=0,c=0):(n=0,l=0,c=1),h=1,d=0,u=1):M<S?(n=0,l=0,c=1,h=0,d=1,u=1):x<S?(n=0,l=1,c=0,h=0,d=1,u=1):(n=0,l=1,c=0,h=1,d=1,u=0);let w=x-n+1/6,P=M-l+1/6,_=S-c+1/6,b=x-h+1/6*2,E=M-d+1/6*2,T=S-u+1/6*2,C=x-1+1/6*3,y=M-1+1/6*3,R=S-1+1/6*3,D=255&p,A=255&m,N=255&v,U=this.perm[D+this.perm[A+this.perm[N]]]%12,z=this.perm[D+n+this.perm[A+l+this.perm[N+c]]]%12,k=this.perm[D+h+this.perm[A+d+this.perm[N+u]]]%12,I=this.perm[D+1+this.perm[A+1+this.perm[N+1]]]%12,L=.6-x*x-M*M-S*S;L<0?r=0:(L*=L,r=L*L*this._dot3(this.grad3[U],x,M,S));let O=.6-w*w-P*P-_*_;O<0?a=0:(O*=O,a=O*O*this._dot3(this.grad3[z],w,P,_));let F=.6-b*b-E*E-T*T;F<0?s=0:(F*=F,s=F*F*this._dot3(this.grad3[k],b,E,T));let B=.6-C*C-y*y-R*R;return B<0?o=0:(B*=B,o=B*B*this._dot3(this.grad3[I],C,y,R)),32*(r+a+s+o)}noise4d(e,t,i,r){let a,s,o,n,l,c=this.grad4,h=this.simplex,d=this.perm,u=(5-Math.sqrt(5))/20,f=(Math.sqrt(5)-1)/4*(e+t+i+r),p=Math.floor(e+f),m=Math.floor(t+f),v=Math.floor(i+f),g=Math.floor(r+f),x=(p+m+v+g)*u,M=e-(p-x),S=t-(m-x),w=i-(v-x),P=r-(g-x),_=32*(M>S)+16*(M>w)+8*(S>w)+4*(M>P)+2*(S>P)+ +(w>P),b=+(h[_][0]>=3),E=+(h[_][1]>=3),T=+(h[_][2]>=3),C=+(h[_][3]>=3),y=+(h[_][0]>=2),R=+(h[_][1]>=2),D=+(h[_][2]>=2),A=+(h[_][3]>=2),N=+(h[_][0]>=1),U=+(h[_][1]>=1),z=+(h[_][2]>=1),k=+(h[_][3]>=1),I=M-b+u,L=S-E+u,O=w-T+u,F=P-C+u,B=M-y+2*u,V=S-R+2*u,j=w-D+2*u,G=P-A+2*u,q=M-N+3*u,H=S-U+3*u,W=w-z+3*u,Z=P-k+3*u,X=M-1+4*u,Q=S-1+4*u,Y=w-1+4*u,K=P-1+4*u,$=255&p,J=255&m,ee=255&v,et=255&g,ei=d[$+d[J+d[ee+d[et]]]]%32,er=d[$+b+d[J+E+d[ee+T+d[et+C]]]]%32,ea=d[$+y+d[J+R+d[ee+D+d[et+A]]]]%32,es=d[$+N+d[J+U+d[ee+z+d[et+k]]]]%32,eo=d[$+1+d[J+1+d[ee+1+d[et+1]]]]%32,en=.6-M*M-S*S-w*w-P*P;en<0?a=0:(en*=en,a=en*en*this._dot4(c[ei],M,S,w,P));let el=.6-I*I-L*L-O*O-F*F;el<0?s=0:(el*=el,s=el*el*this._dot4(c[er],I,L,O,F));let ec=.6-B*B-V*V-j*j-G*G;ec<0?o=0:(ec*=ec,o=ec*ec*this._dot4(c[ea],B,V,j,G));let eh=.6-q*q-H*H-W*W-Z*Z;eh<0?n=0:(eh*=eh,n=eh*eh*this._dot4(c[es],q,H,W,Z));let ed=.6-X*X-Q*Q-Y*Y-K*K;return ed<0?l=0:(ed*=ed,l=ed*ed*this._dot4(c[eo],X,Q,Y,K)),27*(a+s+o+n+l)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,r){return e[0]*t+e[1]*i+e[2]*r}_dot4(e,t,i,r,a){return e[0]*t+e[1]*i+e[2]*r+e[3]*a}}class O extends _{constructor(e,t,i=512,r=512,a,s,o){super(),this.width=i,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=function(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),i=function(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),i=t*t,r=Array(i).fill(0),a=Math.floor(t/2),s=t-1;for(let e=1;e<=i;){if(-1===a&&s===t?(s=t-2,a=0):(s===t&&(s=0),a<0&&(a=t-1)),0!==r[a*t+s]){s-=2,a++;continue}r[a*t+s]=e++,s++,a--}return r}(t),r=i.length,a=new Uint8Array(4*r);for(let e=0;e<r;++e){let t=2*Math.PI*i[e]/r,s=new M.cE(Math.cos(t),Math.sin(t),0).normalize();a[4*e]=(.5*s.x+.5)*255,a[4*e+1]=(.5*s.y+.5)*255,a[4*e+2]=127,a[4*e+3]=255}let s=new M.U7(a,t,t);return s.wrapS=M.FP,s.wrapT=M.FP,s.needsUpdate=!0,s}(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new M.qL(this.width,this.height,{type:M.HN,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new M.Zg({defines:Object.assign({},N.defines),uniforms:M.SP.clone(N.uniforms),vertexShader:N.vertexShader,fragmentShader:N.fragmentShader,blending:M.A1,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new M.y6,this.normalMaterial.blending=M.A1,this.pdMaterial=new M.Zg({defines:Object.assign({},k.defines),uniforms:M.SP.clone(k.uniforms),vertexShader:k.vertexShader,fragmentShader:k.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new M.Zg({defines:Object.assign({},U.defines),uniforms:M.SP.clone(U.uniforms),vertexShader:U.vertexShader,fragmentShader:U.fragmentShader,blending:M.A1}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new M.Zg({uniforms:M.SP.clone(w.uniforms),vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:M.eq,blendDst:M.DB,blendEquation:M.qR,blendSrcAlpha:M.bf,blendDstAlpha:M.DB,blendEquationAlpha:M.qR}),this.blendMaterial=new M.Zg({uniforms:M.SP.clone(z.uniforms),vertexShader:z.vertexShader,fragmentShader:z.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:M.UM,blendSrc:M.eq,blendDst:M.DB,blendEquation:M.qR,blendSrcAlpha:M.bf,blendDstAlpha:M.DB,blendEquationAlpha:M.qR}),this._fsQuad=new C(null),this._originalClearColor=new M.Es,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),void 0!==s&&this.updateGtaoMaterial(s),void 0!==o&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(void 0!==e)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(void 0===this.normalRenderTarget){let e=new M.ei;e.format=M.nE,e.type=M.bH,this.normalRenderTarget=new M.qL(this.width,this.height,{minFilter:M.r8,magFilter:M.r8,type:M.HN,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=1!==this.gtaoMaterial.defines.SCENE_CLIP_BOX,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=0===this.gtaoMaterial.defines.SCENE_CLIP_BOX,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){void 0!==e.radius&&(this.gtaoMaterial.uniforms.radius.value=e.radius),void 0!==e.distanceExponent&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),void 0!==e.thickness&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),void 0!==e.distanceFallOff&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),void 0!==e.scale&&(this.gtaoMaterial.uniforms.scale.value=e.scale),void 0!==e.samples&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),void 0!==e.screenSpaceRadius&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;void 0!==e.lumaPhi&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),void 0!==e.depthPhi&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),void 0!==e.normalPhi&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),void 0!==e.radius&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),void 0!==e.radiusExponent&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),void 0!==e.rings&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),void 0!==e.samples&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=I(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case O.OUTPUT.Off:break;case O.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=M.A1,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=M.A1,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=M.A1,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=M.A1,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case O.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=M.A1,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,r,a){e.getClearColor(this._originalClearColor);let s=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,null!=r&&(e.setClearColor(r),e.setClearAlpha(a||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(s)}_renderOverride(e,t,i,r,a){e.getClearColor(this._originalClearColor);let s=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r=t.clearColor||r,a=t.clearAlpha||a,null!=r&&(e.setClearColor(r),e.setClearAlpha(a||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(s)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new L,i=new Uint8Array(e*e*4);for(let r=0;r<e;r++)for(let a=0;a<e;a++){let s=r,o=a;i[(r*e+a)*4]=(.5*t.noise(s,o)+.5)*255,i[(r*e+a)*4+1]=(.5*t.noise(s+e,o)+.5)*255,i[(r*e+a)*4+2]=(.5*t.noise(s,o+e)+.5)*255,i[(r*e+a)*4+3]=(.5*t.noise(s+e,o+e)+.5)*255}let r=new M.U7(i,e,e,M.W1,M.Zi);return r.wrapS=M.FP,r.wrapT=M.FP,r.needsUpdate=!0,r}}O.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};let F={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class B extends _{constructor(){super(),this.isOutputPass=!0,this.uniforms=M.SP.clone(F.uniforms),this.material=new M.or({name:F.name,uniforms:this.uniforms,vertexShader:F.vertexShader,fragmentShader:F.fragmentShader}),this._fsQuad=new C(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},M.v0.getTransfer(this._outputColorSpace)===M.W7&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===M.N9?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===M.Gr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===M.d4?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===M.c2?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===M.Li?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===M.x8?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===M.lG&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),!0===this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class V extends _{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new M.Es}render(e,t,i){let r,a,s=e.autoClear;e.autoClear=!1,null!==this.overrideMaterial&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),null!==this.clearColor&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),null!==this.clearAlpha&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),!0==this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),!0===this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),null!==this.clearColor&&e.setClearColor(this._oldClearColor),null!==this.clearAlpha&&e.setClearAlpha(r),null!==this.overrideMaterial&&(this.scene.overrideMaterial=a),e.autoClear=s}}var j=l;let G=e=>{let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(255&t)/255]},q=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],H=(e,t,i,r=.4,a=.5)=>{let s,o=G(e),n=G(t),l=G(i),c=[[o[0]*r,o[1]*r,o[2]*r],o,n,l,(s=[1,1,1],[l[0]+(s[0]-l[0])*a,l[1]+(s[1]-l[1])*a,l[2]+(s[2]-l[2])*a])],h=c.map(q);h[0]=0,h[4]=1;for(let e=1;e<5;e++)h[e]=Math.max(h[e],h[e-1]+.02);return{cols:c,pos:h}},W=parseInt(M.Tu,10)>=182?M.Yx:M.Wq,Z=`
  attribute vec3 pivot;
  attribute vec3 spin;
  attribute vec3 lift;
  uniform float uBurst;
  uniform float uLift;
  vec3 burstRotate(vec3 v) {
    float len = length(spin);
    if (len < 1e-6) return v;
    vec3 k = spin / len;
    float a = len * uBurst;
    float c = cos(a);
    float s = sin(a);
    return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
  }
`,X=e=>{e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nattribute float shade;\nvarying float vShade;").replace("#include <begin_vertex>","#include <begin_vertex>\nvShade = shade;"),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>\nvarying float vShade;").replace("#include <color_fragment>","#include <color_fragment>\ndiffuseColor.rgb *= vShade;")},Q=(e,t,i)=>{e.uniforms.uBurst=t.burst,e.uniforms.uLift=t.lift,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${Z}`),i&&(e.vertexShader=e.vertexShader.replace("#include <beginnormal_vertex>","#include <beginnormal_vertex>\nobjectNormal = burstRotate(objectNormal);")),e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ntransformed = burstRotate(transformed - pivot) + pivot + lift * uLift;")},Y={neutral:M.x8,aces:M.c2,agx:M.Li},K=[-4,2,-5],$=e=>{let t=new M.ld;return t.setAttribute("position",new M.ki(e.position,3)),t.setAttribute("normal",new M.ki(e.normal,3)),t.setAttribute("shade",new M.ki(e.shade,1)),e.pivot&&t.setAttribute("pivot",new M.ki(e.pivot,3)),e.spin&&t.setAttribute("spin",new M.ki(e.spin,3)),e.lift&&t.setAttribute("lift",new M.ki(e.lift,3)),t},J=["angle","strength","balance","sat","exposure","fill","ao","lightAz","lightEl"],ee=["form","seed","core"],et=l.f.filter(e=>!ee.includes(e)),ei=e=>et.includes(e),er=e=>J.includes(e),ea=Math.PI/180,es=(e,t)=>{let i=Math.max(e.end-e.start,.001),r=x(e.easing,Math.min(1,Math.max(0,(t-e.start)/i))),a=e.from+(e.to-e.from)*r;if(!ei(e.property))return a;let s=Math.round(20*r)/20;return e.from+(e.to-e.from)*s},eo=(e,t,i)=>{let r=x(e.easing,t),a={settings:i,burst:r,lift:r,size:1,yaw:0,pitch:0,zoom:1,hasLook:!1,hasGeometry:!1};if(!e.tracks.length)return a;let s={...i};for(let i of e.tracks){let e=es(i,t);switch(i.property){case"burst":a.burst=e,a.lift=e;break;case"openAngle":a.burst=e;break;case"lift":a.lift=e;break;case"size":a.size=e;break;case"yaw":a.yaw=e*ea;break;case"pitch":a.pitch=e*ea;break;case"zoom":a.zoom=e;break;default:if(void 0===s[i.property])break;s[i.property]=e,er(i.property)&&(a.hasLook=!0),ei(i.property)&&(a.hasGeometry=!0)}}return a.settings=s,a},en=e=>JSON.stringify((e=>{let t={},i={...e};for(let e of l.f)t[e]=i[e];return t})(e));var el=e.i(75157);let ec=Math.PI/180,eh=85*ec,ed=(e,t,i)=>Math.min(i,Math.max(t,e));e.s(["BlockFormClient",0,({form:e})=>{let c=(0,i.useRef)(null),h=(0,i.useRef)(null),[d,u]=(0,i.useState)(0),f=(0,i.useRef)(null),p=(0,i.useRef)(null),v=(0,i.useRef)(e),x=(0,i.useRef)(0),w=(0,i.useRef)(0),P=(0,i.useRef)(1),_=(0,i.useRef)(null),[b,E]=(0,i.useState)(!1),T=(0,i.useRef)(+("open"===e.motion.burst)),[C,R]=(0,i.useState)(!1),[D,N]=(0,i.useState)(!1),[U,z]=(0,i.useState)(!1),k=(0,n.f)(),I=function(e,t,{getInitialValueInEffect:r}={getInitialValueInEffect:!0}){let[a,s]=(0,i.useState)(r?t:!!("u">typeof window&&"matchMedia"in window)&&window.matchMedia(e).matches);return(0,i.useEffect)(()=>{try{let i=window.matchMedia(e);s(i.matches);var t=e=>s(e.matches);try{return i.addEventListener("change",t),()=>i.removeEventListener("change",t)}catch(e){return i.addListener(t),()=>i.removeListener(t)}}catch(e){return}},[e]),a||!1}("(max-width: 767px), (pointer: coarse)",!1,{getInitialValueInEffect:!1}),{motion:L,settings:F,camera:G}=e,q=e.quality[I?"phone":"desktop"],Z=l.F.includes(F.form),J=JSON.stringify(L.tracks),ee="off"!==e.motion.interaction,et="rotate-zoom"===e.motion.interaction;(0,i.useEffect)(()=>{v.current=e},[e]);let ei=(0,i.useCallback)(()=>{var e;let t=f.current;if(!t)return;let i=v.current,r=eo(i.motion,T.current,i.settings);e={yaw:x.current,pitch:w.current,zoom:P.current},t.setBurstParts(r.burst,r.lift),r.hasLook&&t.setLook(r.settings),t.setRotation(e.yaw+r.yaw),t.setView(e.pitch+r.pitch,e.zoom*r.zoom,r.size),r.hasGeometry&&p.current?.request(r.settings),t.render()},[]);(0,i.useEffect)(()=>{let e=c.current;if(!e)return;let t=new IntersectionObserver(([e])=>{N(e.isIntersecting),z(e.isIntersecting&&e.intersectionRatio>=L.threshold-.001)},{threshold:[0,L.threshold]});return t.observe(e),()=>t.disconnect()},[L.threshold]),(0,i.useEffect)(()=>{let e,t=h.current;if(!t)return;if(t.dataset.isUsed)return void u(e=>e+1);t.dataset.isUsed="true";try{e=((e,{profile:t=j.x.desktop,pixelRatio:i,preserveDrawingBuffer:r=!1}={})=>{let a,s,o,n,c,h,d,u,f=new S.T({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:r});f.setClearColor(0,0),f.setPixelRatio(i??Math.min(window.devicePixelRatio,t.maxPixelRatio)),f.outputColorSpace=M.nj,f.toneMapping=M.x8,f.shadowMap.enabled=!0,f.shadowMap.type=M.i8;let p=new M.P6,m=new S.c(f),v="",g=new M.zm(30,1,.2,60),x=new M.ya(0xffffff,.7);x.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize);let w=new M.VF(0xffffff,9079434,.1),P=new M.ya(0xffffff,0);P.position.set(...K),p.add(x,x.target,w,P);let _=new M.C9;p.add(_);let b=(o={burst:a={value:1},lift:s={value:1}},(c=(n=()=>new M.Ox({color:0xffffff,roughness:1,metalness:0,clearcoat:0}))()).onBeforeCompile=X,c.customProgramCacheKey=()=>"blockForm-rest",(h=n()).onBeforeCompile=e=>{X(e),Q(e,o,!0)},h.customProgramCacheKey=()=>"blockForm-burst",(d=new M.QQ({depthPacking:W})).onBeforeCompile=e=>Q(e,o,!1),d.customProgramCacheKey=()=>"blockForm-burst-depth",{rest:c,burst:h,burstDepth:d,core:u=new M.Ox({color:0x9a9a9a,roughness:.6}),burstUniform:a,liftUniform:s,dispose:()=>[c,h,d,u].forEach(e=>e.dispose())}),E=new M.kE(new M.ld,b.rest),T=new M.kE(new M.ld,b.burst);T.customDepthMaterial=b.burstDepth;let C=new M.kE(new M.ld,b.core);for(let e of[E,T])e.castShadow=e.receiveShadow=!0;T.frustumCulled=!1,C.receiveShadow=!0,_.add(E,T,C);let R=new A(f,new M.qL(1,1,{type:M.HN,samples:t.samples}));R.addPass(new V(p,g)),R.addPass(new B);let D={uniforms:{tDiffuse:{value:null},rampA:{value:Array.from({length:5},()=>new M.cE)},rampB:{value:Array.from({length:5},()=>new M.cE)},posA:{value:[0,.25,.5,.75,1]},posB:{value:[0,.25,.5,.75,1]},dir:{value:new M.wq(1,0)},strength:{value:1},balance:{value:0},sat:{value:1},aspect:{value:1},sweepSoftness:{value:.55},sweepScale:{value:1.4}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec3 rampA[5];
    uniform vec3 rampB[5];
    uniform float posA[5];
    uniform float posB[5];
    uniform vec2 dir;
    uniform float strength, balance, sat, aspect, sweepSoftness, sweepScale;
    varying vec2 vUv;
    vec3 ramp(vec3 s[5], float p[5], float l) {
      vec3 c = s[0];
      for (int i = 1; i < 5; i++) c = mix(c, s[i], clamp((l - p[i - 1]) / (p[i] - p[i - 1]), 0.0, 1.0));
      return c;
    }
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      if (tex.a < 0.002) { gl_FragColor = vec4(0.0); return; }
      vec3 src = tex.rgb / tex.a;
      float l = dot(src, vec3(0.2126, 0.7152, 0.0722));
      vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
      float t = smoothstep(-sweepSoftness, sweepSoftness, dot(p, dir) / max(aspect, 1.0) * sweepScale);
      float m = clamp(0.5 + (t - 0.5) * strength + balance, 0.0, 1.0);
      vec3 c = mix(ramp(rampA, posA, l), ramp(rampB, posB, l), m);
      float g = dot(c, vec3(0.2126, 0.7152, 0.0722));
      gl_FragColor = vec4(mix(vec3(g), c, sat) * tex.a, tex.a);
    }`},N=new M.Zg(D);R.addPass(new y(N));let U=D.uniforms,z=null,k={width:1,height:1},I=2,L="sphere",F=null,G=()=>{if(!F)return;let e=M.rA.degToRad(F.lightAz),t=M.rA.degToRad(F.lightEl);x.position.set(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)).multiplyScalar(4*I),x.target.position.set(0,0,0),Object.assign(x.shadow.camera,{left:-I,right:I,top:I,bottom:-I,near:2.5*I,far:5.5*I}),x.shadow.camera.updateProjectionMatrix(),x.castShadow=F.shadows&&!j.F.includes(L),x.shadow.needsUpdate=!0},q=(e,t)=>{e.geometry.dispose(),e.geometry=t},Z=new M.cE;return{camera:g,setBuild(e,t){L=t,I=e.radius,q(E,$(e.rest)),q(T,$(e.burst));let i=new M.ld;e.core&&(i.setAttribute("position",new M.ki(e.core.position,3)),i.setAttribute("normal",new M.ki(e.core.normal,3))),q(C,i),C.visible=!!e.core,_.rotation.y=0,G()},setCamera(e){g.position.set(...e.position),Z.set(...e.target),g.lookAt(Z),g.fov=e.fov;let t=g.position.distanceTo(Z);g.near=Math.max(.05,t-8),g.far=t+8,g.updateProjectionMatrix()},setLook(e){let i,r,a;F=e;let s=[e.roomTone,e.keySoftbox,e.stripLight,e.overheadLight,e.rimStrip,e.floorBounce].join();if(s!==v){let t,i,r,a,o;p.environment?.dispose(),t=new M.P6,i=[],(r=(e,r)=>{let a=new M.kE(e,r);return t.add(a),i.push(e,r),a})(new M.kG(24,24,24),new M.p$({color:new M.Es().setScalar(e.roomTone),side:M.tw})),(a=(e,t,i,a,s,o)=>{let n=r(new M.CQ(e,t),new M.p$({color:new M.Es().setScalar(o),side:M.Vs}));n.position.set(i,a,s),n.lookAt(0,0,0)})(7,5,-4,7,6,e.keySoftbox),a(2,9,8,1,1,e.stripLight),a(8,8,0,11,0,e.overheadLight),a(2.5,7,-5,2,-8,e.rimStrip),a(10,3,0,-10,3,e.floorBounce),o=m.fromScene(t,.035).texture,i.forEach(e=>e.dispose()),p.environment=o,v=s}for(let t of(p.environmentIntensity=e.envIntensity,f.toneMapping=Y[e.toneMapping]??M.x8,f.toneMappingExposure=e.exposure,x.intensity=e.keyIntensity,x.shadow.radius=e.shadowRadius,x.shadow.bias=e.shadowBias,x.shadow.normalBias=e.shadowNormalBias,P.intensity=e.rimIntensity,P.visible=e.rimIntensity>0,w.intensity=e.fill,w.groundColor.set(e.fillGround),[b.rest,b.burst]))t.metalness=e.metalness,t.clearcoat=e.clearcoat,t.clearcoatRoughness=e.clearcoatRoughness;b.core.color.set(e.coreColor),b.core.roughness=e.coreRough;let o=e.ssao&&t.isOcclusionEnabled;if(o||z){let t=(()=>{var e,t;let i;return z?z:(e=(z=new O(p,g,k.width,k.height)).normalMaterial,t={burst:b.burstUniform,lift:b.liftUniform},i=e.onBeforeCompile.bind(e),e.onBeforeCompile=(e,r)=>{i(e,r),Q(e,t,!0)},e.customProgramCacheKey=()=>`blockForm-burst-${e.type}`,z.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:9,rings:3,samples:24}),R.insertPass(z,1),z)})();t.enabled=o,t.blendIntensity=e.ao,t.updateGtaoMaterial({radius:e.aoRadius,distanceExponent:e.aoDistanceExponent,thickness:e.aoThickness,scale:1,samples:e.aoSamples})}i=H(e.aS,e.aM,e.aL,e.shadowDepth,e.highlightLift),r=H(e.bS,e.bM,e.bL,e.shadowDepth,e.highlightLift),i.cols.forEach((e,t)=>U.rampA.value[t].set(e[0],e[1],e[2])),r.cols.forEach((e,t)=>U.rampB.value[t].set(e[0],e[1],e[2])),U.posA.value=i.pos,U.posB.value=r.pos,a=M.rA.degToRad(e.angle),U.dir.value.set(Math.cos(a),Math.sin(a)),U.strength.value=e.strength,U.balance.value=Math.max(e.balance,l.J),U.sat.value=Math.min(e.sat,1),U.sweepSoftness.value=e.sweepSoftness,U.sweepScale.value=e.sweepScale,G()},setBurst(e){b.burstUniform.value=e,b.liftUniform.value=e,x.shadow.needsUpdate=!0},setBurstParts(e,t){b.burstUniform.value=e,b.liftUniform.value=t,x.shadow.needsUpdate=!0},setRotation(e){_.rotation.y=e},setView(e,t,i=1){_.rotation.x=e,_.scale.setScalar(i),x.shadow.needsUpdate=!0,g.zoom=t,g.updateProjectionMatrix()},setSize(e,t){e&&t&&(k={width:e,height:t},f.setSize(e,t,!1),R.setPixelRatio(f.getPixelRatio()),R.setSize(e,t),g.aspect=e/t,U.aspect.value=e/t,g.updateProjectionMatrix())},render(){R.render()},dispose(){for(let e of[E,T,C])e.geometry.dispose();b.dispose(),p.environment?.dispose(),m.dispose(),x.shadow.map?.dispose(),z?.dispose(),N.dispose(),R.dispose(),f.dispose(),f.forceContextLoss()}}})(t,{profile:q})}catch{return}f.current=e,e.setSize(t.clientWidth,t.clientHeight);let i=new ResizeObserver(([t])=>{e.setSize(t.contentRect.width,t.contentRect.height),e.render()});return i.observe(t),()=>{i.disconnect(),e.dispose(),f.current=null,R(!1)}},[q,d]),(0,i.useEffect)(()=>{var e;let t,i,r,a,s,o,n=!1,l=eo(v.current.motion,T.current,F),c=(e=e=>{f.current?.setBuild(e,F.form),ei()},t="",i="",r=null,a=!1,s=!1,o=()=>{if(a||s||!r||i===t)return;let n=i;a=!0,m(r).then(i=>{s||(t=n,e(i))}).catch(()=>void 0).finally(()=>{a=!1,o()})},{request(e){let t=en(e);t!==i&&(i=t,r=e,o())},setShown(e){i=t=en(e),r=e},dispose(){s=!0}});return m(l.settings).then(e=>{let t=f.current;!n&&t&&(t.setBuild(e,F.form),t.setLook(l.settings),t.setCamera(G),c.setShown(l.settings),p.current=c,ei(),R(!0))}).catch(()=>void 0),()=>{n=!0,c.dispose(),p.current=null}},[F,G,J,q,d,ei]),(0,i.useEffect)(()=>{c.current?.closest("[data-block-form]")?.setAttribute("data-ready",String(C))},[C]),(0,i.useEffect)(()=>{!C||("closed"===L.burst||"open"===L.burst||k)&&(T.current=+("closed"!==L.burst),ei())},[L.burst,k,C,ei,J,L.easing]),(0,i.useEffect)(()=>{"on-view"!==L.burst||!L.shouldReplay||k||D||(T.current=0,C&&ei())},[L.burst,L.shouldReplay,D,k,C,ei]),(0,i.useEffect)(()=>{let e=f.current,t=c.current;if(!e||!t||!C||!D||k)return;let i=Z?0:L.spinDegreesPerSecond*ec/1e3,r="scroll"===L.burst,a="on-view"===L.burst;if(!i&&!r&&!(a&&U&&T.current<1))return;let s=0,o=performance.now(),n=a&&0===T.current?L.delayMs:0,l=-1,h=e=>{let c=Math.min(e-o,100);o=e;let d=!1;if(i&&(x.current+=i*c,d=!0),r){var u,f;let e,i;u=t.getBoundingClientRect(),f=window.innerHeight,e=(u.top+u.height/2)/f,T.current=.001>Math.abs(i=L.scrollStart-L.scrollEnd)?+(e<=L.scrollEnd):g((L.scrollStart-e)/i)}else a&&U&&T.current<1&&(n>0?n-=c:T.current=Math.min(1,T.current+c/Math.max(L.durationMs,1)));T.current!==l&&(l=T.current,d=!0),d&&ei(),(i||r||a&&T.current<1)&&(s=requestAnimationFrame(h))};return s=requestAnimationFrame(h),()=>cancelAnimationFrame(s)},[C,D,U,k,Z,L,ei]);let er=e=>{P.current=ed(P.current*e,.6,3),ei()};(0,i.useEffect)(()=>{let e=c.current;if(!e||!et||!C)return;let t=e=>{(e.ctrlKey||e.metaKey)&&(e.preventDefault(),P.current=ed(P.current*Math.exp(-(.01*e.deltaY)),.6,3),ei())};return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t)},[et,C,ei]);let ea=ee&&C,es=()=>{_.current=null,E(!1)};return(0,t.jsxs)("div",{ref:c,className:(0,el.f)("absolute inset-0",ea&&"touch-pan-y",ea&&(b?"cursor-grabbing":"cursor-grab")),onPointerDown:e=>{ea&&0===e.button&&(e.currentTarget.setPointerCapture(e.pointerId),_.current={x:e.clientX,y:e.clientY,isTouch:"touch"===e.pointerType},E(!0))},onPointerMove:e=>{let t=_.current;t&&(x.current+=(e.clientX-t.x)*.008,t.isTouch||(w.current=ed(w.current+(e.clientY-t.y)*.008,-eh,eh)),t.x=e.clientX,t.y=e.clientY,ei())},onPointerUp:es,onPointerCancel:es,children:[(0,t.jsx)("canvas",{ref:h,"aria-hidden":!0,className:(0,el.f)("size-full opacity-0 transition-opacity duration-700",C&&"opacity-100")},`${JSON.stringify(q)}-${d}`),ea&&(0,t.jsxs)("div",{className:"absolute right-2 bottom-2 flex gap-1",onPointerDown:e=>e.stopPropagation(),children:[et&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o.f,{type:"button",variant:"secondary",size:"icon-sm","aria-label":"Zoom in",onClick:()=>er(1.25),children:(0,t.jsx)(a.f,{})}),(0,t.jsx)(o.f,{type:"button",variant:"secondary",size:"icon-sm","aria-label":"Zoom out",onClick:()=>er(.8),children:(0,t.jsx)(r,{})})]}),(0,t.jsx)(o.f,{type:"button",variant:"secondary",size:"icon-sm","aria-label":"Reset view",onClick:()=>{x.current=0,w.current=0,P.current=1,ei()},children:(0,t.jsx)(s.f,{})})]})]})}],18614)},38090,function(e){e.n(e.i(18614))},14682,e=>{e.q("/pixelup-runware-playground-site/_next/static/media/blockForm.worker.1msh_69-urr4a.ts")},30203,e=>{e.v(e.r(10914).f("static/chunks/turbopack-worker-1hrsqshz0gfey.js",["static/chunks/1bqzdhocw0cis.js","static/chunks/3zg-upqg7_2y9.js","static/chunks/1v-9w_swuo8wa.js","static/chunks/turbopack-152_0ohsqqd5a.js","static/chunks/turbopack-0uxzz55rkn81r.js"]))},10914,e=>{"use strict";e.s(["f",0,function(t,i){return(r,a)=>(function(t,i,r,a){let s="SharedWorker"===t.name,o=e.b,n=[r.map(t=>e.h("string"==typeof t?t:t.path,o)).reverse(),e.X,o],l=["NEXT_DEPLOYMENT_ID","NEXT_CLIENT_ASSET_SUFFIX"];for(let e=0;e<l.length;e++)n.push(globalThis[l[e]]);let c=new URL(e.h(i,o),location.origin),h=JSON.stringify(n);return s?c.searchParams.set("params",h):c.hash="#params="+encodeURIComponent(h),new t(c,a?{...a,type:void 0}:void 0)})(r,t,i,a)}])}]);
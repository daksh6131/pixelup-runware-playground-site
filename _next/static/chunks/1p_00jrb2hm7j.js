(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,45226,e=>{"use strict";var t=e.i(88177);function o(e,t,a=new Map){let s=e.isInterleavedBufferAttribute,n=s?e.data:e,i=s?n.stride:e.itemSize,r=s?a.get(n):void 0;if(void 0===r){let o=new n.array.constructor(t.length*i);for(let e=0;e<t.length;e++)for(let a=0;a<i;a++)o[e*i+a]=n.array[t[e]*i+a];(r=s?new n.constructor(o,i,n.meshPerAttribute):new e.constructor(o,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(n.usage),s&&a.set(n,r)}let l=s?new e.constructor(r,e.itemSize,e.offset,e.normalized):r;return l.name=e.name,s||(l.gpuType=e.gpuType),l}e.s(["$",0,function(e,t=1e-4){t=Math.max(t,Number.EPSILON);let a={},s=e.getIndex(),n=e.getAttribute("position"),i=s?s.count:n.count,r=0,l=Object.keys(e.attributes),c=[],f=new Map,d=[],u=["getX","getY","getZ","getW"],v=.5*t,m=Math.pow(10,Math.log10(1/t)),h=v*m;for(let t=0;t<i;t++){let o=s?s.getX(t):t,n="";for(let t=0,a=l.length;t<a;t++){let a=l[t],s=e.getAttribute(a),i=s.itemSize;for(let e=0;e<i;e++)n+=`${Math.trunc(s[u[e]](o)*m+h)},`}n in a?d.push(a[n]):(c.push(o),a[n]=r,d.push(r),r++)}let p=e.clone();for(let t in e.attributes)p.setAttribute(t,o(e.attributes[t],c,f));for(let t in e.morphAttributes)p.morphAttributes[t]=e.morphAttributes[t].map(e=>o(e,c,f));return p.setIndex(d),p},"v",0,function(e,o){if(o===t.pV)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(o!==t.wD&&o!==t.ol)return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",o),e;{let a=e.getIndex();if(null===a){let t=[],o=e.getAttribute("position");if(void 0===o)return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e;for(let e=0;e<o.count;e++)t.push(e);e.setIndex(t),a=e.getIndex()}let s=a.count-2,n=[];if(o===t.wD)for(let e=1;e<=s;e++)n.push(a.getX(0)),n.push(a.getX(e)),n.push(a.getX(e+1));else for(let e=0;e<s;e++)e%2==0?(n.push(a.getX(e)),n.push(a.getX(e+1)),n.push(a.getX(e+2))):(n.push(a.getX(e+2)),n.push(a.getX(e+1)),n.push(a.getX(e)));return n.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(n),e.clearGroups(),e}}])},78833,e=>{"use strict";var t=e.i(88177),o=e.i(26687),a=e.i(45226),s=e.i(56181);let n=`
uniform vec3 uInk;
uniform vec3 uPaper;
uniform vec3 uGreen;
uniform vec3 uGreenDeep;
uniform float uTime;
uniform float uLine;
uniform float uShade;
uniform float uVeil;
uniform vec2 uFocus;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

// One pixel of ink at a distance, in pixels.
float ink(float pixels) {
  return 1.0 - smoothstep(uLine - 0.5, uLine + 0.5, pixels);
}

// A band from a to b in a cell, its edges a pixel soft.
float band(float at, float a, float b, float soft) {
  return smoothstep(a - soft, a + soft, at) * (1.0 - smoothstep(b - soft, b + soft, at));
}

// A pattern thins out where its cells are too small to draw.
float legible(float cellPixels) {
  return smoothstep(2.0, 5.0, cellPixels);
}

// What is not in focus pales toward the paper.
vec3 veiled(vec3 colour, vec2 ground) {
  float away = distance(ground, uFocus);
  float far = smoothstep(9.0, 34.0, away) * uVeil;
  return mix(colour, uPaper, far);
}
`,i=`
uniform float uRise;
float risen(vec2 home, float seed) {
  float wait = length(home - vec2(5.0, 0.0)) * 0.016 + fract(seed * 7.0) * 0.05;
  float t = clamp((uRise * 1.7 - wait) / 0.55, 0.0, 1.0);
  float back = t - 1.0;
  return max(0.001, 1.0 + 2.2 * back * back * back + 1.2 * back * back);
}
`,r=`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec3 aSize;
attribute vec4 aLook;
attribute vec3 aMore;
attribute vec2 aHome;
varying vec2 vAt;
varying vec3 vGround;
varying vec3 vFacing;
flat varying vec2 vFace;
flat varying vec4 vLook;
flat varying vec3 vMore;
flat varying float vIsTop;
${i}

void main() {
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>

  vec3 at = position * aSize;
  vLook = aLook;
  vMore = aMore;
  vIsTop = 0.0;
  #ifdef IS_ROUND
    if (abs(normal.y) > 0.5) {
      vIsTop = 1.0;
      vFace = aSize.xz;
      vAt = at.xz + aSize.xz * 0.5;
    } else {
      vFace = vec2(aSize.x * 3.14159, aSize.y);
      vAt = vec2(uv.x * vFace.x, at.y + aSize.y * 0.5);
    }
  #else
    if (abs(normal.y) > 0.5) {
      vIsTop = 1.0;
      vFace = aSize.xz;
      vAt = at.xz + aSize.xz * 0.5;
    } else if (abs(normal.x) > 0.5) {
      vFace = aSize.zy;
      vAt = at.zy + aSize.zy * 0.5;
    } else {
      vFace = aSize.xy;
      vAt = at.xy + aSize.xy * 0.5;
    }
  #endif

  vec4 worldPosition = instanceMatrix * vec4(transformed, 1.0);
  worldPosition = modelMatrix * worldPosition;
  worldPosition.y *= risen(aHome, aLook.w);
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  vGround = worldPosition.xyz;
  vFacing = normalize(mat3(instanceMatrix) * (normal / (aSize * aSize)));
  #include <shadowmap_vertex>
}
`,l=`
attribute vec4 aLook;
attribute vec2 aHome;
${i}
void main() {
  vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.0);
  worldPosition.y *= risen(aHome, aLook.w);
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`,c=`
void main() {
  gl_FragColor = vec4(1.0);
}
`,f=`
#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec2 vAt;
varying vec3 vGround;
varying vec3 vFacing;
flat varying vec2 vFace;
flat varying vec4 vLook;
flat varying vec3 vMore;
flat varying float vIsTop;
uniform float uPool;
uniform float uPods;
uniform vec3 uSun;
uniform vec3 uSight;
${n}

// The tone under the pattern, 0 ink to 1 paper, and what the pattern adds.
struct Surface {
  float tone;
  float green;
};

vec2 cells(vec2 want) {
  return vFace / max(vec2(1.0), floor(vFace / want + 0.5));
}

void windows(inout Surface s, vec2 soft) {
  vec2 cell = cells(vec2(0.42, 0.5));
  vec2 at = vAt / cell;
  vec2 in_ = fract(at);
  vec2 w = soft / cell;
  float pane = band(in_.x, 0.24, 0.76, w.x) * band(in_.y, 0.24, 0.78, w.y);
  float mood = hash(floor(at) + vLook.w * 91.0 + floor(uTime * 0.16 + hash(floor(at)) * 9.0));
  float glass = s.tone > 0.45 ? (mood > 0.86 ? 0.72 : 0.24 + mood * 0.14) : (mood > 0.58 ? 0.94 : 0.12);
  s.tone = mix(s.tone, glass, pane * legible(1.0 / w.x) * 0.92);
}

void ribbon(inout Surface s, vec2 soft) {
  vec2 cell = cells(vec2(0.5, 0.46));
  vec2 at = vAt / cell;
  vec2 in_ = fract(at);
  vec2 w = soft / cell;
  float pane = band(in_.y, 0.3, 0.82, w.y);
  float post = 1.0 - band(in_.x, 0.05, 0.95, w.x);
  float mood = hash(floor(at) + vLook.w * 37.0);
  float glass = s.tone > 0.45 ? 0.2 + mood * 0.16 : (mood > 0.66 ? 0.86 : 0.1 + mood * 0.1);
  glass = mix(glass, s.tone, post * 0.6);
  s.tone = mix(s.tone, glass, pane * legible(1.0 / w.y) * 0.92);
}

void glassWall(inout Surface s, vec2 soft) {
  vec2 cell = cells(vec2(0.4, 0.48));
  vec2 at = vAt / cell;
  vec2 in_ = fract(at);
  vec2 w = soft / cell;
  float mood = hash(floor(at) + vLook.w * 17.0);
  // The sky in it, brighter up the wall, and a cloud's edge across it.
  float sky = smoothstep(0.0, 9.0, vGround.y) * 0.34;
  float glare = smoothstep(0.0, 0.05, sin((vAt.x * 0.8 + vAt.y) * 0.55 + vLook.w * 40.0) - 0.62) * 0.2;
  s.tone = s.tone * 0.8 + sky + glare + (mood - 0.5) * 0.09;
  float bars = 1.0 - band(in_.x, 0.06, 0.94, w.x) * band(in_.y, 0.07, 0.93, w.y);
  s.tone = mix(s.tone, min(1.0, s.tone + 0.34), bars * legible(1.0 / w.x) * 0.8);
}

void ribs(inout Surface s, vec2 soft) {
  float at = vAt.x / 0.15;
  float w = soft.x / 0.15;
  s.tone -= band(fract(at), 0.42, 0.72, w) * 0.2 * legible(1.0 / w);
}

void fins(inout Surface s, vec2 soft) {
  float cell = cells(vec2(0.3, 1.0)).x;
  float w = soft.x / cell;
  float slot = band(fract(vAt.x / cell), 0.36, 0.86, w) * band(vAt.y, 0.22, vFace.y - 0.18, soft.y);
  s.tone = mix(s.tone, s.tone > 0.45 ? 0.26 : 0.75, slot * legible(1.0 / w) * 0.86);
}

void louvre(inout Surface s, vec2 soft) {
  float w = soft.y / 0.11;
  s.tone -= band(fract(vAt.y / 0.11), 0.45, 0.8, w) * 0.32 * legible(1.0 / w) * step(0.05, s.tone);
  s.tone = max(s.tone, 0.06);
}

// Racks: trays with their lamps, each blinking to its own time.
float trays(vec2 at, vec2 size, vec2 soft, float busy, out float lamp) {
  vec2 cell = vec2(size.x, size.y / 9.0);
  vec2 in_ = fract(at / cell);
  vec2 w = soft / cell;
  float tray = band(in_.x, 0.1, 0.9, w.x) * band(in_.y, 0.16, 0.86, w.y);
  vec2 dotCell = vec2(size.x / 6.0, cell.y);
  vec2 dotAt = fract(at / dotCell) - 0.5;
  float on = step(1.0 - busy, hash(floor(at / dotCell) + floor(uTime * 2.6 + hash(floor(at / dotCell)) * 7.0)));
  lamp = on * tray * (1.0 - smoothstep(0.2, 0.34, max(abs(dotAt.x), abs(dotAt.y) * 0.8)));
  return tray * legible(1.0 / w.y);
}

void rack(inout Surface s, vec2 soft) {
  float lamp;
  float tray = trays(vAt, vec2(vFace.x, vFace.y), soft, 0.5, lamp);
  s.tone = mix(s.tone * 0.5, s.tone * 1.25, tray);
  s.tone = mix(s.tone, 0.97, lamp);
}

#ifdef IS_LATTICE
void lattice(inout Surface s, vec2 soft) {
  float size = min(vFace.x, vFace.y) < 0.6 ? min(vFace.x, vFace.y) : 0.42;
  vec2 at = fract(vAt / size);
  float cross_ = min(abs(at.x - at.y), abs(at.x + at.y - 1.0));
  vec2 rim = min(vAt, vFace - vAt);
  float bar = max(step(cross_, max(0.07, soft.x / size)), step(min(rim.x, rim.y), max(0.035, soft.x)));
  if (bar < 0.5) discard;
}
#endif

void doors(inout Surface s, vec2 soft) {
  float cell = cells(vec2(0.42, 1.0)).x;
  float w = soft.x / cell;
  float leaf = band(fract(vAt.x / cell), 0.08, 0.92, w) * band(vAt.y, 0.08, vFace.y - 0.08, soft.y);
  s.tone = mix(s.tone * 0.62, s.tone, leaf);
  s.tone = mix(s.tone, s.tone * 0.55, band(fract(vAt.x / cell), 0.62, 0.68, w) * leaf);
}

void docks(inout Surface s, vec2 soft) {
  float cell = cells(vec2(1.15, 1.0)).x;
  float w = soft.x / cell;
  float door = band(fract(vAt.x / cell), 0.2, 0.8, w) * band(vAt.y, 0.02, 0.78, soft.y);
  float slat = band(fract(vAt.y / 0.1), 0.5, 0.8, soft.y / 0.1);
  s.tone = mix(s.tone, 0.32 - slat * 0.12, door);
  s.tone -= band(vAt.y, vFace.y - 0.3, vFace.y - 0.18, soft.y) * 0.5;
}

// A pod's wall: white ribs, that clear to the racks inside once it is yours.
void podWall(inout Surface s, vec2 soft, bool isLong) {
  if (!isLong) {
    doors(s, soft);
    return;
  }
  float clear = vMore.x > 2.5 ? smoothstep(0.0, 0.5, uPods * 1.6 - vAt.x / vFace.x) : 0.0;
  Surface wall = s;
  ribs(wall, soft);
  float pane = band(vAt.x, 0.12, vFace.x - 0.12, soft.x) * band(vAt.y, 0.14, vFace.y - 0.14, soft.y);
  float lamp;
  vec2 size = vec2((vFace.x - 0.24) / 7.0, vFace.y - 0.28);
  float tray = trays(vAt - vec2(0.12, 0.14), size, soft, 0.55, lamp);
  float inside = mix(0.05, 0.2, tray);
  s.tone = mix(wall.tone, inside, pane * clear);
  s.green = max(s.green, pane * clear * (lamp + 0.18 * tray));
}

// A fan in its square: the well, the blades turning, and the hub.
void fan(inout Surface s, vec2 at, float seed, float soft) {
  float reach = length(at);
  float well = 1.0 - smoothstep(0.42 - soft, 0.42 + soft, reach);
  float turn = atan(at.y, at.x) + uTime * (2.4 + seed) + reach * 2.4;
  float blade = smoothstep(-0.25, 0.25, sin(turn * 5.0));
  float hub = 1.0 - smoothstep(0.1 - soft, 0.1 + soft, reach);
  float inside = mix(0.08, 0.42, blade);
  inside = mix(inside, 0.85, hub);
  s.tone = mix(s.tone, inside, well);
}

void fans(inout Surface s, vec2 soft) {
  vec2 cell = vFace / max(vMore.yz, vec2(1.0));
  vec2 at = vAt / cell;
  vec2 in_ = fract(at) - 0.5;
  float across = min(cell.x, cell.y);
  fan(s, in_ * cell / across, hash(floor(at) + vLook.w), soft.x / across);
}

void solar(inout Surface s, vec2 soft) {
  vec2 cell = cells(vec2(0.2, 0.25));
  vec2 in_ = fract(vAt / cell);
  vec2 w = soft / cell;
  float line_ = 1.0 - band(in_.x, 0.06, 0.94, w.x) * band(in_.y, 0.06, 0.94, w.y);
  float glare = smoothstep(0.3, 1.0, sin((vGround.x - vGround.z) * 0.32 - uTime * 0.35)) * 0.2;
  s.tone += glare;
  s.tone = mix(s.tone, 0.62, line_ * legible(1.0 / w.x) * 0.75);
}

void water(inout Surface s, vec2 soft) {
  vec2 at = vGround.xz;
  float row = floor(at.y / 0.34);
  float run = fract(at.x * 0.42 + hash(vec2(row, 3.0)) * 7.0 + uTime * 0.05 * (0.6 + hash(vec2(row, 5.0))));
  float dash_ = band(fract(at.y / 0.34), 0.42, 0.42 + max(0.14, soft.y * 3.0), soft.y * 2.0);
  float crest = dash_ * band(run, 0.1, 0.1 + 0.34 * hash(vec2(row, 9.0)), 0.02);
  s.tone += crest * 0.36;
}

void flatTop(inout Surface s, vec2 soft, int kind) {
  vec2 rim = min(vAt, vFace - vAt);
  float side = min(rim.x, rim.y);
  if (kind == 1) {
    // A parapet, and the roof a step down inside it.
    float inner = smoothstep(0.1 - soft.x, 0.1 + soft.x, side);
    s.tone = mix(min(1.0, s.tone + 0.1), s.tone * 0.93, inner);
    s.tone -= band(side, 0.1, 0.1 + soft.x * 1.4, soft.x * 0.5) * 0.3;
  } else if (kind == 2) {
    vec2 at = fract(vGround.xz / 0.7);
    vec2 w = soft / 0.7;
    float seam = 1.0 - band(at.x, 0.02, 0.98, w.x) * band(at.y, 0.02, 0.98, w.y);
    s.tone -= seam * 0.09 * legible(0.3 / w.x);
    s.tone -= band(side, 0.16, 0.2, soft.x) * 0.16;
  } else if (kind == 5) {
    vec2 at = vGround.xz / 0.34;
    vec2 off = vec2(hash(floor(at)), hash(floor(at) + 7.0)) * 0.5 - 0.25;
    float tuft = 1.0 - smoothstep(0.05, 0.05 + soft.x / 0.34, length(fract(at) - 0.5 - off));
    s.tone -= tuft * 0.3 * step(0.35, hash(floor(at) + 3.0));
  } else if (kind == 7) {
    vec2 at = (vAt - vFace * 0.5) / min(vFace.x, vFace.y);
    float ring = band(length(at), 0.34, 0.38, soft.x / vFace.x);
    float letter = max(
      band(abs(at.x), 0.1, 0.15, soft.x / vFace.x) * step(abs(at.y), 0.18),
      step(abs(at.x), 0.12) * step(abs(at.y), 0.025)
    );
    s.tone = mix(s.tone, 0.16, max(ring, letter));
  } else if (kind == 8) {
    vec2 at = vAt - vFace * 0.5;
    float stall = band(abs(fract(at.x / 0.98 + 0.5) - 0.5), 0.47, 0.53, soft.x);
    float row = step(1.3, mod(at.y + 5.35, 2.8));
    s.tone += stall * row * 0.2;
  } else if (kind == 9) {
    vec2 at = vAt - vFace * 0.5;
    float lines = max(band(side, 0.18, 0.24, soft.x), band(abs(at.y), -1.0, 0.03, soft.y) * step(0.2, side));
    lines = max(lines, band(length(at), 0.5, 0.56, soft.x));
    s.tone = mix(s.tone, 1.0, lines);
    s.tone -= step(0.5, fract(vAt.y / 1.2)) * 0.05;
  } else if (kind == 10) {
    vec2 at = fract(vAt / 0.3);
    vec2 w = soft / 0.3;
    float seam = 1.0 - band(at.x, 0.05, 0.95, w.x) * band(at.y, 0.05, 0.95, w.y);
    s.tone -= seam * 0.16 * legible(0.4 / w.x);
  }
}

void main() {
  vec2 soft = fwidth(vAt);
  vec3 facing = normalize(vFacing);
  int side = int(vLook.y + 0.5);
  int top = int(vLook.z + 0.5);
  bool isTop = vIsTop > 0.5;
  Surface s = Surface(vLook.x, 0.0);

  #ifndef IS_BLOB
    if (isTop) {
      if (top == 3) fans(s, soft);
      else if (top == 4) solar(s, soft);
      else if (top == 6) water(s, soft);
      else flatTop(s, soft, top);
    } else {
      if (side == 1) windows(s, soft);
      else if (side == 2) ribbon(s, soft);
      else if (side == 3) glassWall(s, soft);
      else if (side == 4) ribs(s, soft);
      else if (side == 5) rack(s, soft);
      else if (side == 6) fins(s, soft);
      else if (side == 7) louvre(s, soft);
      #ifdef IS_LATTICE
      else if (side == 8) lattice(s, soft);
      #endif
      else if (side == 9) podWall(s, soft, vFace.x > 2.0);
      else if (side == 10) doors(s, soft);
      else if (side == 11) docks(s, soft);
      // The street's own shade, up the foot of every wall.
      s.tone *= mix(0.84, 1.0, smoothstep(0.0, 0.9, vGround.y));
    }
  #endif

  // Each way a face can look has its tone: the sun is high in the south.
  vec3 share = facing * facing;
  float tone = share.y * 1.0 + share.z * (facing.z > 0.0 ? 0.9 : 0.6) + share.x * (facing.x < 0.0 ? 0.66 : 0.94);
  float toSun = smoothstep(0.0, 0.2, dot(facing, uSun));
  float shade = 1.0 - (1.0 - getShadowMask()) * toSun * uShade;
  tone *= mix(0.6, 1.0, shade);

  // What is yours turns green, and the burst takes turns.
  int group = int(vMore.x + 0.5);
  float yours = 0.0;
  if (group == 1) yours = smoothstep(0.0, 0.3, uPool * 1.4 - vMore.y * 0.03);
  if (group == 2) yours = uPool * smoothstep(0.35, 0.6, sin(uTime * 0.7 - vMore.y * 0.55)) * 0.96;
  if (group == 4) yours = uPods;
  vec3 plain = mix(uInk, uPaper, clamp(s.tone * tone, 0.0, 1.0));
  float lift = clamp((tone - 0.5) / 0.5, 0.0, 1.0);
  vec3 green = mix(uGreenDeep, uGreen, lift);
  if (group == 1 || group == 2) green = mix(uGreenDeep * 0.5, green, isTop ? 1.0 : smoothstep(0.1, 0.42, s.tone));
  vec3 colour = mix(plain, green, yours);
  colour = mix(colour, uGreen, s.green);

  // Ink along every edge, and paper along the dark ones.
  #ifndef IS_BLOB
    vec2 rim = min(vAt, vFace - vAt) / max(soft, vec2(1e-5));
    float edge = min(rim.x, rim.y);
    #ifdef IS_ROUND
      edge = isTop ? (0.5 * vFace.x - length((vAt - vFace * 0.5) * vec2(1.0, vFace.x / vFace.y))) / soft.x : rim.y;
    #endif
    float small = smoothstep(2.0, 9.0, min(vFace.x / soft.x, vFace.y / soft.y));
    vec3 stroke = s.tone * tone > 0.34 ? uInk : mix(uInk, uPaper, 0.5);
    colour = mix(colour, stroke, ink(edge) * mix(0.16, 0.62, small));
  #endif
  #if defined(IS_ROUND) || defined(IS_BLOB)
    float grazing = dot(facing, uSight);
    if (!isTop) colour = mix(colour, uInk, ink(grazing / max(fwidth(grazing), 1e-4)) * 0.5);
  #endif

  gl_FragColor = vec4(veiled(colour, vGround.xz), 1.0);
}
`,d=`
#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vGround;
void main() {
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  vGround = worldPosition.xyz;
  #include <shadowmap_vertex>
}
`,u=`
#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vGround;
uniform float uRoad;
const float BLOCK = ${s.r.toFixed(2)};
const float ROAD = ${s.h.toFixed(2)};
${n}

float street(float across, float along, float alongRoad, vec2 soft) {
  float away = abs(across);
  float open_ = step(2.1, abs(alongRoad));
  float dashes = band(away, -1.0, 0.035, soft.x) * step(fract(along / 1.05), 0.5) * open_;
  float kerb = band(away, 1.02, 1.06, soft.x) * open_ * 0.6;
  float zebra = band(abs(alongRoad), 1.34, 1.86, soft.y) * step(away, 1.05) * step(fract(across / 0.28), 0.52);
  float stop_ = band(abs(alongRoad), 1.98, 2.06, soft.y) * step(0.05, across * sign(alongRoad)) * step(away, 1.05);
  return max(max(dashes, kerb), max(zebra, stop_));
}

void main() {
  vec2 at = vGround.xz;
  vec2 soft = fwidth(at);
  vec2 fromRoad = at - BLOCK * floor(at / BLOCK + 0.5);
  float marks = 0.0;
  if (abs(fromRoad.x) < ROAD / 2.0) marks = max(marks, street(fromRoad.x, at.y, fromRoad.y, soft));
  if (abs(fromRoad.y) < ROAD / 2.0) marks = max(marks, street(fromRoad.y, at.x, fromRoad.x, soft));
  float shade = 1.0 - (1.0 - getShadowMask()) * uShade;
  float tone = mix(uRoad, 0.95, marks) * mix(0.62, 1.0, shade);
  gl_FragColor = vec4(veiled(mix(uInk, uPaper, tone), at), 1.0);
}
`,v=`
attribute float aAlong;
attribute float aAcross;
varying float vAlong;
varying float vAcross;
varying vec2 vAt;
void main() {
  vAlong = aAlong;
  vAcross = aAcross;
  vAt = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,m=`
varying float vAlong;
varying float vAcross;
varying vec2 vAt;
uniform float uDrawn;
uniform float uLength;
uniform float uWidth;
${n}

void main() {
  float reach = uDrawn * uLength;
  if (uDrawn <= 0.0 || vAlong > reach) discard;
  float soft = fwidth(vAcross) / uWidth;
  float cell = uWidth * 1.9;
  float run = fract((vAlong - uTime * 3.4) / cell);
  float packet = band(run, 0.0, 0.5, fwidth(vAlong) / cell) * band(vAcross / uWidth, 0.2, 0.8, soft);
  float edge = 1.0 - band(vAcross / uWidth, 0.09, 0.91, soft);
  vec3 colour = mix(uGreen, uInk, packet * 0.86);
  colour = mix(colour, uInk, edge * 0.8);
  gl_FragColor = vec4(veiled(colour, vAt), 1.0);
}
`,h=new t.cE(.52,.78,.4).normalize(),p=Math.PI/4,x=2*Math.PI,w=(e,o,a)=>t.rA.smoothstep(a,e,o);function g(e,o){let a=getComputedStyle(e).getPropertyValue(o).trim(),{r:s,g:n,b:i}=new t.Es(a).getRGB({r:0,g:0,b:0},t.nj);return new t.cE(s,n,i)}function y(e){let{pool:o,pods:a}=s.u;return[0,.25,.5,.75,1].some(s=>{let n=e.x-t.rA.lerp(o.x,a.x,s),i=e.z-t.rA.lerp(o.z,a.z,s),r=(n+i)*Math.SQRT1_2,l=(n-i)*Math.SQRT1_2*.5810351605373051+.8138784566625339*e.y,c=e.w/2;return r>-37-c&&r<22+c&&l<20+c&&l+.8138784566625339*e.h>-18-c})}let b={box:{geometry:()=>new t.kG(1,1,1),defines:{}},lattice:{geometry:()=>new t.kG(1,1,1),defines:{IS_LATTICE:""}},round:{geometry:()=>new t.o1(.5,.5,1,28),defines:{IS_ROUND:""}},thin:{geometry:()=>new t.o1(.5,.5,1,9),defines:{IS_ROUND:""}},blob:{geometry:function(){let e=new t.Pg(.5,1);return e.deleteAttribute("uv"),(0,a.$)(e)},defines:{IS_BLOB:""}}},z=new t.FS,A=new t.as,k=new t.cE,S=new t.cE;function M(e,t){let[o,a,s]=e.turn??[0,0,0];return A.setFromEuler(z.set(o,a,s)),k.set(e.x,e.y+e.h/2,e.z),t.compose(k,A,S.set(e.w,e.h,e.d))}let _=new t.nd;function F(e,t,o,a,s=0){e.makeTranslation(t,o,a),s&&e.multiply(_.makeRotationY(s))}let P=(e,t)=>((e+t)%(2*t)+2*t)%(2*t)-t,T=new t.nd,I=e=>Math.sin(.24*e),R=e=>Math.PI/2+.52*I(e);function E(e,t){let o=e,a=0;return{get:()=>o,set:e=>{o=e,a=0},step:(e,s)=>{let n=2/t,i=n*s,r=1/(1+i+.48*i*i+.235*i*i*i),l=o-e,c=(a+n*l)*s;return a=(a-n*c)*r,o=e+(l+c)*r}}}e.s(["mountHomeComputeCity",0,function(e,{labels:a,isStill:n,onOpen:i}){let z,A,k,S,_,L,G,B,O,D,C,U=new o.T({antialias:!0,powerPreference:"high-performance"}),X=Math.min(window.devicePixelRatio,1.5);U.setPixelRatio(X),U.shadowMap.enabled=!0,U.shadowMap.type=t.i8,U.shadowMap.autoUpdate=!1;let W=U.domElement;W.style.width="100%",W.style.height="100%",W.style.display="block";let $=new t.P6,H=new t.Sc(-1,1,1,-1,1,260),j=new t.ya("white",1);j.position.copy(h).multiplyScalar(80),j.castShadow=!0,j.shadow.mapSize.set(4096,4096),j.shadow.camera.left=-47,j.shadow.camera.right=47,j.shadow.camera.top=47,j.shadow.camera.bottom=-47,j.shadow.camera.near=1,j.shadow.camera.far=180,j.shadow.normalBias=.03,j.shadow.bias=-4e-4,j.shadow.radius=1.4,$.add(j,j.target);let V=g(e,"--rw-neutral-5"),N={uInk:{value:g(e,"--rw-neutral-100")},uPaper:{value:V},uGreen:{value:g(e,"--rw-green-base")},uGreenDeep:{value:g(e,"--rw-green-deep")},uTime:{value:0},uLine:{value:.35+.35*X},uShade:{value:1},uVeil:{value:0},uFocus:{value:new t.wq(s.v.x,s.v.z)},uRise:{value:+!!n},uPool:{value:0},uPods:{value:0},uSun:{value:h},uSight:{value:new t.cE(0,0,1)},uRoad:{value:.3}},Y=()=>({...t.SP.clone(o.O.lights),...N}),Z={};["box","lattice","round","thin","blob"].forEach(e=>{Z[e]=new t.Zg({defines:b[e].defines,uniforms:Y(),vertexShader:r,fragmentShader:f,lights:!0})});let K=new t.Zg({uniforms:{uRise:N.uRise},vertexShader:l,fragmentShader:c}),q=new t.nd,J=[],Q=(e,o,a)=>{let n=b[e].geometry(),i=(e,a,s)=>n.setAttribute(e,new t.VZ(new Float32Array(o.flatMap(s)),a));i("aSize",3,({w:e,h:t,d:o})=>[e,t,o]),i("aLook",4,({tone:e,side:t=0,top:o=0,seed:a=0})=>[e,t,o,a]),i("aMore",3,({group:e=s.L.none,a:t=0,b:o=0})=>[e,t,o]),i("aHome",2,({home:e=[5,0]})=>[...e]);let r=new t.YJ(n,Z[e],o.length);return o.forEach((e,t)=>r.setMatrixAt(t,M(e,q))),r.frustumCulled=!1,r.castShadow=a,r.receiveShadow=!0,r.customDepthMaterial=K,$.add(r),J.push(r),r},ee=(0,s.I)(),et=e=>[...e].sort((e,t)=>t.z-t.x-(e.z-e.x)),eo=e=>e.side===s.B.lattice,ea=[],es=(e,t)=>{Q(e,t.filter(y),!0),ea.push(Q(e,t.filter(e=>!y(e)),!0))};es("box",et(ee.box.filter(e=>!eo(e)))),es("round",et(ee.round.filter(e=>e.w>=.55))),es("thin",ee.round.filter(e=>e.w<.55)),es("blob",ee.blob),es("lattice",ee.box.filter(eo));let en=new t.Zg({uniforms:Y(),vertexShader:d,fragmentShader:u,lights:!0}),ei=new t.kE(new t.CQ(400,400).rotateX(-Math.PI/2),en);ei.receiveShadow=!0,ei.renderOrder=1,$.add(ei);let er=(z=s.s.w/7,A=s.s.d/6,Array.from({length:42},(e,t)=>{let o=t%7,a=Math.floor(t/7),n=(o+a)%2==0;return{x:s.s.x-s.s.w/2+(o+.5)*z,y:s.p+s.s.h,z:s.s.z-s.s.d/2+(a+.5)*A,w:z-.05,h:n?.36:.16,d:A-.05,tone:n?.96:.8,side:s.B.louvre,top:n?s.O.fans:s.O.roof,a:1,b:1,seed:0,home:[s.s.x,s.s.z]}})),el=[{...k={y:s.p+.42,tone:1,side:s.B.ribs,seed:0,home:[s.s.x,s.s.z]},x:s.s.x,z:s.s.z+s.s.d/2,w:s.s.w+.16,h:s.s.h-.42,d:.16},{...k,x:s.s.x-s.s.w/2,z:s.s.z,w:.16,h:s.s.h-.42,d:s.s.d+.16}],ec=Q("box",[...er,...el],!0),ef=new t.nd,ed=e=>{er.forEach((t,o)=>{let a=w(0,1,(1.7*e-(o%7+(5-Math.floor(o/7)))/13)/.7);M({...t,y:t.y+a*a*4.6},q);let s=Math.max(1e-4,1-w(.35,1,a));ec.setMatrixAt(o,q.multiply(ef.makeScale(s,s,s)))}),el.forEach((t,o)=>{let a=Math.max(1e-4,t.h*(1-w(0,.6,e)));ec.setMatrixAt(er.length+o,M({...t,h:a},q))}),ec.instanceMatrix.needsUpdate=!0,U.shadowMap.needsUpdate=!0},eu=[...(S=(0,s.J)(9),_=5*s.r,L=[],G=(e,t,o)=>{let a=o*(1.3+1.1*S()),n=o>0?0:Math.PI,i=e?n:-(Math.PI/2*o),r=t*s.r+(e?o:-o)*.6;for(let t=0;t<6;t++){if(.2>S())continue;let o=(t+.5*S())/6*2*_;L.push({parts:function(e){let t=e(),o={x:0,y:.05,z:0};if(t<.66){let t=[1,.9,.62,.36][Math.floor(4*e())]??1;return[{...o,w:.58,h:.14,d:.27,tone:t},{...o,x:-.04,y:.19,w:.34,h:.11,d:.23,tone:.12}]}return t<.8?[{...o,w:1.3,h:.42,d:.32,tone:.96,side:s.B.ribbon,top:s.O.roof}]:[{...o,x:.62,w:.3,h:.34,d:.32,tone:.4},{...o,x:-.14,w:1.18,h:.08,d:.3,tone:.2},{...o,x:-.14,y:.13,w:1.12,h:.38,d:.36,tone:e()>.4?1:.7,side:s.B.ribs}]}(S),place:(t,s)=>{let n=P(o+a*t,_);F(s,e?n:r,0,e?r:n,i)}})}},[-4,-3,-1,0,1,2].forEach(e=>{G(!0,e,1),G(!0,e,-1)}),[-3,-2,-1,0,1,2,3].forEach(e=>{G(!1,e,1),G(!1,e,-1)}),L),{parts:Array.from({length:6},(e,t)=>[{x:-t*(2.7+.12),y:.08,z:0,w:2.7,h:.72,d:.74,tone:t?1:.94,side:s.B.ribbon,top:s.O.roof},{x:-t*(2.7+.12),y:.8,z:0,w:1.35,h:.1,d:.4,tone:.5,side:s.B.louvre}]).flat(),place:(e,t)=>F(t,P(4.4*e-20,62),s.t.y,s.t.z)},...[{off:-1,speed:.55,start:4},{off:1,speed:-.42,start:-18},{off:-1,speed:.55,start:-34}].map(({off:e,speed:t,start:o})=>({parts:[{x:0,y:0,z:0,w:2.6,h:.17,d:.8,tone:.16},{x:.25,y:.17,z:0,w:1.5,h:.2,d:.6,tone:1,side:s.B.ribs},{x:-.95,y:.17,z:0,w:.42,h:.34,d:.5,tone:.86}],place:(a,n)=>F(n,s.D.x+1.05*e,.03,P(o+t*a,48),t>0?-Math.PI/2:Math.PI/2)})),...s.n.map(({x:e,z:t,h:o},a)=>({parts:[...[0,1,2].map(e=>{let t=e/3*x;return{x:-(1.35*Math.sin(t)),y:1.35*Math.cos(t)-1.35,z:0,w:.13,h:2.7,d:.04,turn:[0,0,t],tone:1}}),{x:0,y:-.11,z:.02,w:.22,h:.22,d:.12,tone:.4}],place:(n,i)=>{F(i,e-.24,s.p+o,t+.24,-Math.PI/4),i.multiply(T.makeRotationZ(-n*(.9+.12*a)-a))}})),...(B=s._.h+s.p,O=e=>{let t=R(e);return{x:s._.x+3.82*Math.cos(t),y:s.p+.08+3.3*w(.12,.62,Math.abs(I(e))),z:s._.z-3.82*Math.sin(t)}},D=s.g.container+s.g.deck+.16,[{parts:[{x:1.6,y:0,z:0,w:7.4,h:.32,d:.3,tone:.2,side:s.B.lattice},{x:-1.8,y:-.5,z:0,w:.7,h:.6,d:.5,tone:.3},{x:.34,y:-.52,z:.1,w:.4,h:.5,d:.4,tone:.95},{x:0,y:.32,z:0,w:.14,h:.9,d:.14,tone:.2},{x:3.82,y:-.12,z:0,w:.3,h:.12,d:.3,tone:.1}],place:(e,t)=>F(t,s._.x,B,s._.z,R(e))},{parts:(0,s.o)(0,0,0,!1),place:(e,t)=>{let o=O(e);F(t,o.x,o.y,o.z)}},{parts:[{x:0,y:-1,z:0,w:.035,h:1,d:.035,tone:.1},{x:0,y:-1,z:0,w:.9,h:.012,d:.05,tone:.1}],place:(e,t)=>{let o=O(e);F(t,o.x,B,o.z),t.multiply(T.makeScale(1,B-o.y-D,1))}}]),...(C=(0,s.J)(5),[...[1.75,4.85,8.4,11.8].map(e=>({x:6.4,z:e,reach:3.6})),...[-2.8,-1.55].map(e=>({x:6.6,z:e,reach:4})),...[7.9,8.1].map(e=>({x:-7,z:e,reach:4.8})),{x:1.62,z:7,reach:4}].flatMap(({x:e,z:t,reach:o})=>Array.from({length:3},()=>{let a=.22+.16*C(),n=C()*o*4,i=C()>.5?.16:.9,r=(C()-.5)*.4;return{parts:[{x:0,y:0,z:0,w:.11,h:.25,d:.11,tone:i},{x:0,y:.26,z:0,w:.09,h:.09,d:.09,tone:.6}],place:(i,l)=>{F(l,e+(Math.abs(P(n+i*a,2*o))-o),s.p+.01,t+r)}}})))],ev=Q("lattice",eu.flatMap(e=>e.parts),!1);ev.instanceMatrix.setUsage(t.DT);let em=eu.map(e=>e.parts.map(e=>M(e,new t.nd))),eh=new t.nd,ep=s.X.map((e,o)=>{let{geometry:a,length:n}=function({points:e,width:o}){let a=[],s=[],n=[],i=0;e.slice(1).forEach(([t,r],l)=>{let[c,f]=e[l],d=Math.hypot(t-c,r-f),[u,v]=[(t-c)/d,(r-f)/d],m=o/2;[[-m,0],[d+m,0],[d+m,o],[-m,0],[d+m,o],[-m,o]].forEach(([e,t])=>{let r=t-o/2;a.push(c+u*e-v*r,0,f+v*e+u*r),s.push(i+e),n.push(t)}),i+=d});let r=new t.ld;return r.setAttribute("position",new t.ki(a,3)),r.setAttribute("aAlong",new t.ki(s,1)),r.setAttribute("aAcross",new t.ki(n,1)),{geometry:r,length:i}}(e),i={value:0},r=new t.Zg({uniforms:{...N,uDrawn:i,uLength:{value:n},uWidth:{value:e.width}},vertexShader:v,fragmentShader:m,side:t.Vs}),l=new t.kE(a,r);return l.position.y=s.p+.075+.002*o,l.frustumCulled=!1,$.add(l),{route:e,geometry:a,material:r,drawn:i}}),ex={x:E(s.v.x,.85),z:E(s.v.z,.85),zoom:E(s.v.zoom,.85),veil:E(0,.7),leanX:E(0,.5),leanY:E(0,.5)},ew={x:0,y:0},eg=matchMedia("(min-width: 1024px)"),ey={width:1,height:1},eb=new t.cE,ez=null,eA=12,ek=+!!n,eS=0,eM=0,e_=!1,eF=!0,eP={zoom:1,speed:1},eT=0,eI=0,eR=!1,eE=e=>{eA+=e*eP.speed,N.uTime.value=eA,ez&&ek<1&&(ek=Math.min(1,ek+e/2),N.uRise.value=ek,U.shadowMap.needsUpdate=!0);let o=ez?s.u[ez]:s.v,{x:a,z:n}=!eg.matches&&o.narrow||o;ex.x.step(a,e),ex.z.step(n,e),ex.zoom.step(o.zoom*eP.zoom,e),ex.veil.step(.62*!!ez,e),ex.leanX.step(ew.x+.35*Math.sin(.17*eA),e),ex.leanY.step(ew.y,e);let r=ek<1||1.25>ex.zoom.get()||ey.width>2600;r!==eF&&(eF=r,ea.forEach(e=>{e.visible=eF}),U.shadowMap.needsUpdate=!0);let l=ek>.7;ez&&l&&(eM+=e);let c="pool"===ez&&eM>.5,f=t.rA.clamp(eS+(c?1:-1)*e/1.5,0,1);f!==eS&&ed(eS=f),N.uPool.value=w(.55,1,eS);let d=+("pods"===ez&&eM>.9);N.uPods.value=t.rA.damp(N.uPods.value,d,d?2.6:5,e);let u="pool"===ez?eS>.7:d>0;ez&&u&&!e_&&(e_=!0,i(ez));let v=Math.min(1,eM/2.2);ep.forEach(({route:t,drawn:o})=>{t.district?o.value=t.district===ez?w(t.from,1,v):0:l&&(o.value=Math.min(1,o.value+e/1.3))})},eL=()=>{var e;let o,n,i,r,l,c,f;e=eA,o=0,eu.forEach((t,a)=>{t.place(e,eh),em[a]?.forEach(e=>{ev.setMatrixAt(o,q.multiplyMatrices(eh,e)),o+=1})}),ev.instanceMatrix.needsUpdate=!0,n=t.rA.clamp(ey.width/58,12.5,40)*ex.zoom.get(),i=eg.matches?.655:.5,r=eg.matches?.55:.52,H.left=-i*ey.width/n,H.right=(1-i)*ey.width/n,H.top=r*ey.height/n,H.bottom=-(1-r)*ey.height/n,H.updateProjectionMatrix(),l=p+.06*ex.leanX.get(),c=.62+.06*ex.leanY.get()*.5,N.uSight.value.set(-Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)),f={x:ex.x.get(),z:ex.z.get()},H.position.copy(N.uSight.value).multiplyScalar(90).add(eb.set(f.x,0,f.z)),H.lookAt(f.x,0,f.z),H.updateMatrixWorld(),N.uFocus.value.set(f.x,f.z),N.uVeil.value=ex.veil.get(),s.G.forEach((e,t)=>{let o=a[t];if(!o)return;eb.set(e.x,e.y,e.z).project(H);let s=(eb.x+1)/2*ey.width,n=(1-eb.y)/2*ey.height;o.style.transform=`translate3d(${s.toFixed(1)}px, ${n.toFixed(1)}px, 0)`}),U.render($,H)},eG=e=>{if(eT=requestAnimationFrame(eG),e-eI<11)return;let t=Math.min(.1,eI?(e-eI)/1e3:.016);eI=e,eE(t),eL()},eB=()=>{for(let e=0;e<160;e++)eE(.05);eA=12,N.uTime.value=eA,eL()},eO=new ResizeObserver(()=>{let{clientWidth:t,clientHeight:o}=e;t&&o&&(ey.width=t,ey.height=o,U.setSize(t,o,!1),eL())}),eD=e=>{"mouse"===e.pointerType&&(ew.x=(e.clientX/window.innerWidth-.5)*2,ew.y=(e.clientY/window.innerHeight-.5)*2)};return ed(0),e.append(W),eO.observe(e),n||window.addEventListener("pointermove",eD,{passive:!0}),{show:e=>{e!==ez&&(ez=e,eM=0,e_=!1,n&&eB())},tune:e=>{eP=e,n&&ez&&eB()},setActive:e=>{n||e===eR||(eI=0,(eR=e)?eT=requestAnimationFrame(eG):cancelAnimationFrame(eT))},dispose:()=>{cancelAnimationFrame(eT),eO.disconnect(),window.removeEventListener("pointermove",eD),J.forEach(e=>{e.geometry.dispose(),e.dispose()}),ei.geometry.dispose(),Object.values(Z).forEach(e=>e.dispose()),ep.forEach(({geometry:e,material:t})=>{e.dispose(),t.dispose()}),en.dispose(),K.dispose(),j.dispose(),U.dispose(),W.remove()}}}],78833)}]);
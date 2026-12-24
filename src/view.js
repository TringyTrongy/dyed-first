import { INKS, HALF, SIDE } from './pattern.js';
import { N, PER, WARP, WEFT } from './weave.js';
const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D cells, threads; uniform vec2 res, home, off; uniform float unit, slip; uniform int dyeA, dyeB; out vec4 o;
const float N = ${N}., PER = ${PER}., SIDE = ${SIDE}., END = 9.; const vec3 SILK = vec3(.965, .937, .878), WALL = vec3(.051, .271, .216);
vec3 ink(vec2 k) { vec2 c = mod(floor(k), SIDE); return texelFetch(cells, ivec2(c), 0).rgb; }
float grain(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }
// along: distance down the thread. Dye creeps a little past each knot, so two looks are mixed.
vec3 warpInk(float i, float y, float s) { if (y < 0. || y > N || dyeA == 0) return SILK; y -= s * slip; return .5 * (ink(vec2(i, y - .35) / PER) + ink(vec2(i, y + .35) / PER)); }
vec3 weftInk(float j, float x, float s) { if (x < 0. || x > N || dyeB == 0) return SILK; x -= s * slip; return .5 * (ink(vec2(x - .35, j) / PER) + ink(vec2(x + .35, j) / PER)); }
vec4 look(vec2 p) {
  vec2 q = p - off; float i = floor(p.x), j = floor(q.y), px = 1. / unit;
  bool A = i >= 0. && i < N && p.y > -END && p.y < N + END; vec4 tj = j >= 0. && j < N ? texelFetch(threads, ivec2(int(j), 0), 0) : vec4(0.); float along = q.x - tj.b; bool B = j >= 0. && j < N && along > -END && along < N + END;
  if (!A && !B) return vec4(0.);
  float u = fract(p.x) - .5, v = fract(q.y) - .5; bool both = A && B; float w = both ? .5 : .32;
  float ca = A ? 1. - smoothstep(w - px * .5, w + px * .5, abs(u)) : 0., cb = B ? 1. - smoothstep(w - px * .5, w + px * .5, abs(v)) : 0.; if (both) { ca = 1.; cb = 1.; }
  float over = mod(i + j, 2.);  vec3 col; float a;
  vec3 ka = A ? warpInk(i, p.y, texelFetch(threads, ivec2(int(i), 0), 0).r) : vec3(0.), kb = B ? weftInk(j, along, tj.g) : vec3(0.);
  float ra = sqrt(max(0., 1. - pow(u / (w + .06), 2.))), rb = sqrt(max(0., 1. - pow(v / (w + .06), 2.)));
  float round_ = smoothstep(1.6, 4., unit); // threads too thin to see get flat light, so they do not shimmer
  if (both) { bool up = over < .5; col = up ? ka : kb; float r = up ? ra : rb, e = up ? cos(v * 3.1416) : cos(u * 3.1416); col *= mix(.9, .56 + .5 * r * (.55 + .45 * e), round_); a = 1.; }
  else if (A) { col = ka * mix(.9, .5 + .52 * ra, round_); a = ca; } else { col = kb * mix(.9, .5 + .52 * rb, round_); a = cb; }
  col *= .95 + .1 * grain(vec2(i, j) + (over < .5 ? 0. : 500.)); return vec4(col, a);
}
void main() {
  vec2 p = (vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) - home) / unit; vec4 c = look(p); vec3 g = WALL; vec4 s = look(p - vec2(-.9, 2.)); g *= 1. - .5 * s.a; o = vec4(mix(g, c.rgb, c.a), 1.);
}`;
export function viewer(cv) {
  let gl, u, lost = false; const cellsPx = new Uint8Array(SIDE * SIDE * 4), th = new Float32Array(N * 4); let cur = '';
  function start() {
    gl = cv.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: false }); if (!gl) throw new Error('no webgl2'); const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(pr, sh); }
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    u = Object.fromEntries(['cells', 'threads', 'res', 'home', 'off', 'unit', 'slip', 'dyeA', 'dyeB'].map((k) => [k, gl.getUniformLocation(pr, k)])); [0, 1].forEach((k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, f, gl.NEAREST); for (const f of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE); });
    gl.uniform1i(u.cells, 0); gl.uniform1i(u.threads, 1); cur = '';
  }
  start(); cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; });
  const api = { back: null, draw({ cells, unit, home, dx, dy, slip, dye, shifts }) {
    if (lost) return; if (cells !== cur) { cur = cells; for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) { const c = INKS[cells[y * HALF + (x < HALF ? x : SIDE - 1 - x)]][1], o = (y * SIDE + x) * 4; for (let k = 0; k < 3; k++) cellsPx[o + k] = parseInt(c.slice(1 + k * 2, 3 + k * 2), 16); cellsPx[o + 3] = 255; } gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIDE, SIDE, 0, gl.RGBA, gl.UNSIGNED_BYTE, cellsPx); }
    for (let i = 0; i < N; i++) { th[i * 4] = WARP[i]; th[i * 4 + 1] = WEFT[i]; th[i * 4 + 2] = shifts ? shifts[i] : 0; } gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, N, 1, 0, gl.RGBA, gl.FLOAT, th);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(u.res, cv.width, cv.height); gl.uniform2f(u.home, ...home); gl.uniform2f(u.off, dx, dy); gl.uniform1f(u.unit, unit); gl.uniform1f(u.slip, slip); gl.uniform1i(u.dyeA, dye !== 'weft'); gl.uniform1i(u.dyeB, dye !== 'warp'); gl.drawArrays(gl.TRIANGLES, 0, 3);
  } };
  cv.addEventListener('webglcontextrestored', () => { lost = false; start(); api.back?.(); }); return api;
}

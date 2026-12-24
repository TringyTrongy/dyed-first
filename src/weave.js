import { knot } from './pattern.js';
/** Two square sheets of thread. PER threads share one knot. */
export const PER = 3, REPEAT = 2, N = 24 * PER * REPEAT;
const noise = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647 * 2 - 1; }; };
/** How far each thread has slipped along its own length, from -1 to 1. Neighbours that were tied together slip together, mostly. */
export function slips(seed) { const r = noise(seed), out = new Float32Array(N); let drift = 0; for (let i = 0; i < N; i++) { if (i % PER === 0) drift = drift * 0.55 + r() * 0.6; out[i] = Math.max(-1, Math.min(1, drift + r() * 0.35)); } return out; }
export const WARP = slips(41), WEFT = slips(977);

/** What each thread shows where thread i of the warp meets thread j of the weft. (dx, dy) is how far the weft sheet sits from home, in threads. */
export function crossing(cells, i, j, { dx = 0, dy = 0, slip = 0, dye = 'both' } = {}) {
  const y = j + dy, warp = dye === 'weft' ? 'w' : knot(cells, Math.floor(i / PER), Math.floor((y + 0.5 - WARP[i] * slip) / PER)), weft = dye === 'warp' ? 'w' : knot(cells, Math.floor((i + 0.5 - dx - WEFT[j] * slip) / PER), Math.floor(j / PER)); return [warp, weft];
}
/** Of all the crossings on screen, how many have the same colour on both threads? */
export function match(cells, o = {}) {
  const { dx = 0, dy = 0 } = o; let all = 0, same = 0;
  for (let j = 0; j < N; j++) { const y = j + dy; if (y < 0 || y > N - 1) continue; for (let i = Math.max(0, Math.ceil(dx)); i < Math.min(N, N + dx); i++) { all++; const [a, b] = crossing(cells, i, j, o); if (a === b) same++; } }
  return { all, same, share: all ? same / all : 0 };
}

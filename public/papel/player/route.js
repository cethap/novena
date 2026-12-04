// How far the story has risen at each second of a song. A song file writes its route as keys [seconds, place]:
// "a2.4" is a moment of the first act counted in chapters (0..4: Nazareth, the dream, the road, the inn) and "n0.62" a
// fraction of the night in Bethlehem (0..1: the town, the shepherds, the kings, the stable, peace on earth).
import { act1, later } from '../world/map.js';

const RATE = 0.06;                // how fast the story follows the song after a jump (per frame at 60 fps)
const SNAP = 1e-4;

/** "a2.4" | "n0.62" | a plain story fraction -> the story fraction (0..1). */
export function place(code) {
  if (typeof code === 'number') return code;
  const value = Number(code.slice(1));
  return code[0] === 'a' ? act1(value) : later(value);
}

/** Piecewise-linear value through [[t, v], ...] at t (clamped to the first and the last key). */
export function through(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i], [t1, v1] = keys[i + 1];
    if (t <= t1) return v0 + (v1 - v0) * ((t - t0) / (t1 - t0 || 1));
  }
  return keys.at(-1)[1];
}

/**
 * makeRoute(keys) -> { at(seconds, dt), reset() }. at() follows the route smoothly: a seek on the song glides the
 * story there instead of jumping (pieces fold and rise on the way). The first call after reset() starts on the route.
 */
export function makeRoute(keys) {
  const points = keys.map(([t, code]) => [t, place(code)]), st = { s: null };
  const at = (seconds, dt = 1 / 60) => {
    const want = through(points, seconds);
    st.s = st.s == null ? want : st.s + (want - st.s) * (1 - Math.pow(1 - RATE, dt * 60));
    if (Math.abs(want - st.s) < SNAP) st.s = want;
    return st.s;
  };
  return { at, reset: () => { st.s = null; } };
}

// The camera: one path through the map, authored as keys at scroll fractions and run through a glide schedule that
// holds on the opening shot and slows at each scene. pose(s) is a pure function of the scroll fraction s (0..1).
import { glideSchedule, polarCameraPos, checkContinuity } from 'papercraft/lib/paper-motion.js';
import { MANGER, later, LATE, act1 } from './map.js';

// Seconds of the fixed clock that equal the whole scroll (capture stills): 12 s a chapter in the first act (chapters
// at 0, 12, 24, 36), then the night from 48 (58.8, 72, 85.2, 99.6).
export const FILM = 108;
// s: scroll fraction, at: the lens target [x, y, z], dist, pitch (deg down), azim (rad). tall: overrides for 9:16.
// The first act, in chapters (act1): Nazareth twice, then the west road, the lens walking with the travellers, and the
// inn's door.
const ACT1 = [
  { s: 0, at: [-56, 0, 8.5], dist: 62, pitch: 45, azim: 0.04, tall: { dist: 84 } },                            // Nazareth (no second, equal key: the first scroll must move the lens)
  { s: 0.42, at: [-55.5, 0.8, 11], dist: 41, pitch: 44, azim: -0.03 },                                          // Mary and the angel
  { s: 0.86, at: [-55, 0.8, 11.5], dist: 38, pitch: 44, azim: 0.02 },
  { s: 1.3, at: [-54, 0.8, 11.4], dist: 33, pitch: 45, azim: 0.04 },                                            // Joseph asleep, the angel over him
  { s: 1.84, at: [-54, 0.8, 11.6], dist: 30, pitch: 45, azim: 0.02 },
  { s: 2, at: [-52, 0.6, 19], dist: 40, pitch: 45, azim: 0.03 },                                                // where the road leaves town
  { s: 2.4, at: [-44, 0.6, 23.5], dist: 37, pitch: 45, azim: 0 },
  { s: 2.78, at: [-33.5, 0.6, 15.5], dist: 40, pitch: 45, azim: -0.03 },                                        // the edge of Bethlehem
  // the inn's door, seen from the east: the road arrives away from the reader, so the lens walks round until the
  // travellers are in profile, face to face with the keeper, all at one depth (one sharp band)
  { s: 3.3, at: [-31.2, 1, 13], dist: 31, pitch: 44, azim: 0.76 },
  { s: 3.72, at: [-31, 1, 12.8], dist: 28, pitch: 44, azim: 0.8 },
].map((k) => ({ ...k, s: act1(k.s) }));
// The night in Bethlehem, in its own 0..1 (placed after the first act with later()).
const ACT2 = [
  { s: 0, at: [0, 0, -1], dist: 98, pitch: 44, azim: 0, tall: { at: [6, 0, -2], dist: 150, pitch: 46 } },   // town and star
  { s: 0.03, at: [0, 0, -1], dist: 98, pitch: 44, azim: 0, tall: { at: [6, 0, -2], dist: 150, pitch: 46 } },
  { s: 0.1, at: [-13, 0, 9.5], dist: 52, pitch: 47, azim: 0.07 },
  { s: 0.135, at: [-15, 0, 8], dist: 49, pitch: 47, azim: 0.03 },
  // each journey ends just before the next segment starts: the reader arrives on the flat page, then it rises
  { s: 0.178, at: [-30.5, 0, -30.5], dist: 52, pitch: 46, azim: -0.09 },                                       // the shepherds
  { s: 0.335, at: [-28, 0, -31], dist: 46, pitch: 45, azim: -0.03 },
  { s: 0.358, at: [-6, 0, 12], dist: 60, pitch: 48, azim: 0.02 },                                              // the south road
  { s: 0.378, at: [32, 0, 19], dist: 60, pitch: 48, azim: 0.08 },
  { s: 0.398, at: [61, 0, 13], dist: 54, pitch: 46, azim: 0.1 },                                               // the kings
  { s: 0.555, at: [55, 0, 12], dist: 47, pitch: 45, azim: 0.05 },
  { s: 0.618, at: [22.5, 0.5, -8], dist: 48, pitch: 45, azim: 0.02, tall: { dist: 62 } },                      // the stable
  { s: 0.7, at: [22.5, 0.5, -8], dist: 46, pitch: 45, azim: 0.02, tall: { dist: 60 } },
  { s: 0.81, at: [MANGER[0], 1.3, MANGER[1]], dist: 25, pitch: 42, azim: -0.05, tall: { dist: 33 } },          // the crib
  { s: 0.85, at: [MANGER[0], 1.6, MANGER[1]], dist: 19.5, pitch: 42, azim: -0.03, tall: { dist: 26 } },        // closer: the Child
  { s: 0.955, at: [2, 0, -4], dist: 204, pitch: 52, azim: 0, tall: { at: [6, 0, -4], dist: 260, pitch: 55 } },   // the whole map
  { s: 1, at: [2, 0, -4], dist: 204, pitch: 52, azim: 0, tall: { at: [6, 0, -4], dist: 260, pitch: 55 } },
];
const KEYS = [...ACT1, ...ACT2.map((k) => ({ ...k, s: later(k.s) }))];
const TALL_DIST = 1.22;                          // a 9:16 frame is narrow: stand back so a diorama still fits across it

// No hold at the start and almost none at the end: on a live page a held camera is a stretch of scroll where nothing
// answers the hand.
const dip = (at, amount) => ({ at: later(at), amount, width: 0.05 * (1 - LATE) });
const glide = glideSchedule({ duration: FILM, fps: 60, holdStart: 0, easeIn: 0.4, easeOut: 1.6, holdEnd: 0.5,
  dips: [...[[0.6, 0.5], [1.55, 0.5], [2.4, 0.35], [3.5, 0.5]].map(([at, amount]) => ({ at: act1(at), amount, width: 0.027 })), dip(0.1, 0.5), dip(0.26, 0.55), dip(0.48, 0.55), dip(0.8, 0.6)] });

/** Monotone cubic through (xs, ys): no overshoot, and a flat stretch between two equal keys (a hold). */
function monotone(xs, ys) {
  const n = xs.length, d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  m[0] = d[0];                                   // leave the first key already moving: the first notch of the wheel shows
  return (x) => {
    let i = 0; while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = Math.min(1, Math.max(0, (x - xs[i]) / h)), t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}
const flat = (k, tall) => {
  const o = tall ? { ...k, dist: k.dist * TALL_DIST, ...(k.tall || {}) } : k;
  return [o.at[0], o.at[1], o.at[2], o.dist, o.pitch, o.azim];
};

/** makePath(tall): { pose(s), check() }. pose returns { at: [x, y, z], dist, pitch, azim }. */
export function makePath(tall = false) {
  const ps = KEYS.map((k) => glide(k.s * FILM)), rows = KEYS.map((k) => flat(k, tall));
  for (let i = 1; i < ps.length; i++) if (ps[i] <= ps[i - 1]) ps[i] = ps[i - 1] + 1e-5;
  const ch = [0, 1, 2, 3, 4, 5].map((c) => monotone(ps, rows.map((r) => r[c])));
  const pose = (s) => {
    const p = glide(Math.min(1, Math.max(0, s)) * FILM), v = ch.map((f) => f(p));
    return { at: [v[0], v[1], v[2]], dist: v[3], pitch: v[4], azim: v[5] };
  };
  const place = (c, time = 0) => polarCameraPos({ target: c.at, azim: c.azim, pitchDeg: c.pitch, dist: c.dist, time, drift: 0.1 });
  /** No teleports: the evaluator over the whole film, in this world's scale (a map ~190 units wide). */
  const check = () => checkContinuity((t) => { const c = pose(t / FILM); return { pos: place(c), dist: c.dist, pitchDeg: c.pitch, azim: c.azim }; },
    { duration: FILM, fps: 60, maxPosStep: 1.1, maxDistStep: 1.1 });
  return { pose, place, check };
}

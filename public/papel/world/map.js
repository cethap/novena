// The map: four dioramas on one printed ground, joined by a winding sand path. x runs right, z toward the camera.
import * as P2 from 'papercraft/lib/paperkit-2d.js';

export const BOUNDS = { x0: -128, x1: 104, z0: -92, z1: 52 };

// The story has nine chapters, one for each day of the novena, in two acts: the four on the way (the Annunciation,
// Joseph's dream, the road to Bethlehem, no room at the inn: the first 4/9 of the scroll, a ninth each, written with
// act1()), then the five scenes of the night in Bethlehem, whose timings are written in their own 0..1 and placed
// with later().
export const LATE = 4 / 9;
export const act1 = (chapters) => (chapters / 4) * LATE;   // a moment of the first act, counted in chapters (0..4)
export const later = (s) => LATE + (1 - LATE) * s;
export const early = (s) => (s - LATE) / (1 - LATE);       // a scroll fraction, in the second act's own 0..1

/** The scroll segments: `from` is the scroll fraction where the scene's pieces rise (r: 0 = no disc of its own). */
export const SCENES = [
  { id: 'nazaret', at: [-58, 10], r: 11, from: 0 },
  { id: 'sueno', at: [-58, 10], r: 0, from: act1(1) },        // Joseph's dream: Nazareth again, other actors
  { id: 'camino', at: [-41, 22], r: 0, from: act1(2) },
  { id: 'posada', at: [-28, 10], r: 0, from: act1(3) },       // the inn at the edge of Bethlehem: it rises before the town
  { id: 'belen', at: [-14, 12], r: 15, from: later(0) },
  { id: 'pastores', at: [-30, -30], r: 16, from: later(0.18) },
  { id: 'reyes', at: [60, 14], r: 16, from: later(0.4) },
  { id: 'pesebre', at: [22, -8], r: 12, from: later(0.62) },
  { id: 'paz', at: [14, -8], r: 0, from: later(0.86) },
];
export const SCENE = Object.fromEntries(SCENES.map((s) => [s.id, s]));
export const STAR = [27.5, -15.5];              // behind the stable, in the opening frame's upper right
export const MANGER = [22, -5.6];               // the crib: where the lens rests in scene 4

// the sand path: the shepherds' lane into town and on to the stable, the caravan road from the east, the south road
export const PATHS = {
  main: P2.pathLine([[-40, -44], [-33, -34], [-30, -24], [-35, -13], [-27, -2], [-18, 5], [-8, 8], [2, 5], [10, -1], [17, -3], [22, -3.5]]),
  east: P2.pathLine([[92, 22], [76, 17], [64, 12.5], [52, 12], [42, 6], [33, 1.5], [26, -2.5], [22, -3.5]]),
  south: P2.pathLine([[-12, 13], [-7, 21], [6, 25], [22, 21], [38, 22], [50, 17], [58, 13.5]]),
  west: P2.pathLine([[-56.5, 14.5], [-51, 20], [-45, 24.5], [-39, 24], [-35, 19], [-33, 14.5], [-30.5, 12]]),   // Nazareth to Bethlehem
};
export const pathDist = (x, z) => Math.min(...Object.values(PATHS).map((p) => p.dist(x, z)));

/** The scene a point belongs to: the nearest diorama (its pieces rise with that scene). */
export function sceneAt(x, z) {
  let best = SCENES[0], d = Infinity;
  for (const s of SCENES.filter((sc) => sc.r > 0)) { const k = Math.hypot(x - s.at[0], z - s.at[1]) - s.r; if (k < d) { d = k; best = s; } }
  return best.id;
}
export const inScene = (id, x, z, pad = 0) => Math.hypot(x - SCENE[id].at[0], z - SCENE[id].at[1]) < SCENE[id].r + pad;

/** A wobbly closed outline round { x, z } with radii { rx, rz }: the torn edge of a printed region, never straight. */
export function blob({ x, z, rx, rz }, seed = 1, n = 44) {
  const r = P2.rng(seed), a0 = r() * 6.28, b0 = r() * 6.28;
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, w = 1 + 0.09 * Math.sin(a * 3 + a0) + 0.06 * Math.sin(a * 5 + b0) + 0.03 * Math.sin(a * 9);
    return [x + Math.cos(a) * rx * w, z + Math.sin(a) * rz * w];
  });
}
export const OASIS = { x: 66, z: 8.5, rx: 5.2, rz: 3.1 };

/** A point and a heading along a path polyline at fraction u (0..1) of its length. */
export function alongPath(line, u) {
  const pts = line.pts, f = Math.min(0.9999, Math.max(0, u)) * (pts.length - 1), i = Math.floor(f), k = f - i;
  const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
  return { x: ax + (bx - ax) * k, z: az + (bz - az) * k, yaw: Math.atan2(bx - ax, bz - az) };
}

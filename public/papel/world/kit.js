// Placement helpers on top of the harness: every piece is registered with the scene it rises with. The camera of this
// page always looks roughly along -z, so cards get a small seeded turn and slotted crosses ~40 deg (crossTurn),
// instead of the harness's turn toward its fixed overview camera.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { sceneAt } from './map.js';

export const D = P2.draw2;
/** One drawing, cut and printed: every fill is its own glued layer (drawnPiece). */
// The drawing box gets a margin (a fifth wider, a seventh taller): a brush that swells past the nominal w x h is not cut.
export const piece = (draw, w, h, name = '') => P2.drawnPiece(draw, { w: w * 1.2, h: h * 1.15, name });
export const arc = (c, r, a, n = 12) => Array.from({ length: n + 1 }, (_, i) => {
  const t = a[0] + (a[1] - a[0]) * i / n; return [c[0] + Math.cos(t) * r[0], c[1] + Math.sin(t) * r[1]];
});

export function makeKit(H) {
  const r = P2.rng(77), groups = { nazaret: [], sueno: [], camino: [], posada: [], belen: [], pastores: [], reyes: [], pesebre: [], paz: [], extra: [] };   // extra: pieces the story folds on its own (cast.transient)
  const crossYaw = () => (r() < 0.5 ? -1 : 1) * (0.6 + r() * 0.2);
  const yawOf = (o) => o.yaw ?? (o.cross ? crossYaw() : (r() - 0.5) * 0.44);
  const reg = (h, o) => {
    h.wz = o.wz ?? o.z ?? 0; h.late = o.parent ? 1 : 0;
    groups[o.scene || sceneAt(o.x ?? 0, o.z ?? 0)].push(h);
    if (o.glow) H.glowing(h.group);
    return h;
  };
  /** A printed card (or a cross) on its hinge. o: popup options + scene (default: the nearest diorama). */
  const put = ([pts, paint], o = {}) => reg(H.popup(pts, paint, { ...o, yaw: yawOf(o) }), o);
  /** A construction or a paper model on a hinge. */
  const node = (n, o = {}) => reg(H.popup(null, null, { yaw: 0, ...o, node: n }), o);
  /** Print once, stamp many: returns place(o). */
  const stamp = (p, opts = {}) => {
    const m = H.printed(p[0], p[1], opts);
    return (o = {}) => put([p[0], null], { ...o, materials: m, cross: opts.cross || false });
  };
  /** Nested parallel sails (hills, dunes), each on its own hinge. */
  const stack = (at, layers, o = {}) => H.stack(at[0], at[1], layers, { yaw: (r() - 0.5) * 0.3, ...o })
    .map((h, i) => reg(h, { x: at[0], z: at[1] + i * 0.4, ...o }));
  /** A loose card for a paper model (no hinge of its own): thin stock, printed on both faces. */
  const card = (p, seed, o = {}) => makeCard(p[0], { paint: p[1], paper: H.paper, thickness: 0.05, edgeWidth: 0.04,
    pxPerUnit: 64, seed, back: 'mirror', folds: [], ...o });
  const between = (a, b) => a + r() * (b - a);
  /** A warm practical light that belongs to a scene: it comes on as that scene rises. at: [x, y, z]. */
  const lamps = [], lamp = (at, k = 1, dist = 10, scene = null) => {
    const i = H.lamp(at[0], at[1], at[2], k, dist) - 1;
    lamps.push({ i, at, scene: scene || sceneAt(at[0], at[2]) });
    return i;
  };
  return { H, r, groups, cast: { transient: [] }, lamps, lamp, put, node, stamp, stack, card, between };
}

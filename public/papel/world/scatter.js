// Dressing: prints made once and stamped many times, laid in tight groups of different pieces (never an even
// sprinkle), kept off the path and off the footprints each scene reserves.
import { C } from './palette.js';
import { SCENE, SCENES, BOUNDS, pathDist, inScene } from './map.js';
import * as F from './flora.js';
import * as Pr from './props.js';

/** The stamps every scene shares: each entry is a list of place(o) functions, one per printed variant. */
export function makeStamps(K) {
  const r = K.r, many = (n, fn, opts) => Array.from({ length: n }, (_, i) => K.stamp(fn(i), opts));
  return {
    tuft: many(3, () => F.tuft(r)), tuftDry: many(3, () => F.tuft(r, C.strawDeep)), tuftBlue: many(2, () => F.tuft(r, C.slateLight)),
    shrub: many(3, () => F.shrub(r)), shrubDry: many(2, () => F.shrub(r, '#9a8a5a', C.gold)), shrubBlue: many(2, () => F.shrub(r, '#5f7488', C.cream)),
    rock: many(3, () => F.rock(r)), rockSand: many(3, () => F.rock(r, '#c9a878')), rockDark: many(2, () => F.rock(r, C.stoneDeep)),
    olive: many(4, (i) => F.olive(60 + i, ['#b4c2a4', '#a4bcae', '#c2c8a6', '#9fb090'][i]), { cross: true }),
    palm: many(3, (i) => F.palm(70 + i, [0.5, -0.6, 0.9][i]), { cross: true }),
    cypress: many(2, (i) => F.cypress(80 + i, 7 + i * 1.6), { cross: true }),
    agave: many(2, (i) => F.agave(90 + i)), jars: many(2, () => Pr.jars()), basket: many(2, (i) => Pr.basket(i ? C.date : '#d8a03a')),
    hay: many(2, () => Pr.hayBale()), wall: many(3, (i) => Pr.wall(r, 4.6 + i * 1.2, 1.3 + (i % 2) * 0.3)),
  };
}
const pick = (K, list) => list[Math.floor(K.r() * list.length)];

/** True when (x, z) is free: off the path and outside every reserved circle [x, z, radius]. */
export const freeAt = (keep, pathGap = 1.9) => (x, z) => pathDist(x, z) > pathGap && keep.every(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) > kr);

/**
 * Lay `groups` tight groups of 4-7 DIFFERENT pieces in a region. o: { at: (K) => [x, z] (a group's centre), kinds:
 * [stampList, ...] (cycled, so neighbours differ), free(x, z), scale: [min, max], spread, scene }.
 */
export function groupsOf(K, groups, o) {
  let placed = 0;
  for (let gi = 0; gi < groups; gi++) {
    const [cx, cz] = o.at(K), size = 4 + Math.floor(K.r() * 4), k0 = Math.floor(K.r() * o.kinds.length);
    for (let j = 0; j < size; j++) {
      const a = K.r() * 6.283, d = 0.5 + K.r() * (o.spread || 2.4), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d * 0.8;
      if (!o.free(x, z)) continue;
      pick(K, o.kinds[(k0 + j) % o.kinds.length])({ x, z, scale: K.between(...(o.scale || [0.8, 1.2])), sway: 0.25, scene: o.scene }).loose = true;
      placed++;
    }
  }
  return placed;
}
/**
 * Take the loose dressing off spots the story needs (discs: [[x, z, r], ...]), AFTER the world was laid out. Every
 * scene draws from one random sequence, so a new `free` rule in one scene would move the dressing of all the scenes
 * built after it; removing pieces afterwards changes nothing else.
 */
export function clearSpots(K, discs) {
  const inside = (h) => h.loose && discs.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r);
  for (const id of Object.keys(K.groups)) {
    K.groups[id].filter(inside).forEach((h) => h.group.removeFromParent());
    K.groups[id] = K.groups[id].filter((h) => !inside(h));
  }
}
/** A group centre inside a scene's disc, between k0 and k1 of its radius. */
export const inDisc = (id, k0 = 0.2, k1 = 1.2) => (K) => {
  const [cx, cz] = SCENE[id].at, a = K.r() * 6.283, d = SCENE[id].r * (k0 + Math.sqrt(K.r()) * (k1 - k0));
  return [cx + Math.cos(a) * d, cz + Math.sin(a) * d * 0.84];
};
/** A group centre on the open night ground between the dioramas. */
const openGround = (K) => {
  for (let i = 0; i < 40; i++) {
    const x = K.between(BOUNDS.x0 + 14, BOUNDS.x1 - 12), z = K.between(BOUNDS.z0 + 16, BOUNDS.z1 - 4);
    if (!['nazaret', 'belen', 'pastores', 'reyes', 'pesebre'].some((id) => inScene(id, x, z, 2)) && !inScene('camino', x, z, 12)) return [x, z];
  }
  return [0, 30];
};
/** The country between the dioramas: sparse groups of night-blue rocks, shrubs and tufts, a few olives and cypresses. */
export function between(K, S) {
  const free = freeAt([], 2.2);
  // it all stands from the first scene on: the dioramas rise one by one out of a night country that is already there
  groupsOf(K, 46, { at: openGround, kinds: [S.rockDark, S.tuftBlue, S.shrubBlue, S.rock, S.tuftBlue, S.agave], free, scale: [0.8, 1.35], scene: SCENES[0].id });
  for (let i = 0; i < 26; i++) {
    const [x, z] = openGround(K);
    if (free(x, z)) pick(K, i % 3 ? S.olive : S.cypress)({ x, z, scale: K.between(0.85, 1.25), sway: 0.3, scene: SCENES[0].id });
  }
}
/** Big pieces at the near edge of a diorama: they cross the bottom of the frame, blurred, and sell the scale. */
export function nearEdge(K, id, list, zOff = 1.05) {
  const [cx, cz] = SCENE[id].at, R = SCENE[id].r;
  list.forEach(([place, dx, scale], i) => place({ x: cx + dx, z: cz + R * zOff + (i % 2) * 1.6, scale, sway: 0.3, scene: id }));
}

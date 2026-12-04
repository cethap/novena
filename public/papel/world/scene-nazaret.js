// Chapters 1 and 2, "La Anunciación" and "El sueño de José": Mary's house in Nazareth, a yard with a well, jars and a
// pot of lilies, and the angel Gabriel on his cloud stand. Mary, the angel and Joseph asleep are the story's own
// pieces (cast.transient): they fold down when their chapter ends, so there is one Mary and one Joseph in the world
// at a time.
import { C } from './palette.js';
import { SCENE, act1 } from './map.js';
import { piece, D } from './kit.js';
import { adobeHouse } from './buildings.js';
import * as Pr from './props.js';
import { mary, sleeper } from './cast.js';
import { bird } from './animals.js';
import { angel } from './star.js';
import { groupsOf, inDisc, freeAt, nearEdge } from './scatter.js';

const ID = 'nazaret', [X, Z] = SCENE[ID].at;
const HOUSES = [
  [X - 2.5, Z - 3.4, { w: 6.4, d: 4.4, h: 4.6, door: 1.6, windows: [[3.9, 2.5], [5.2, 2.5]], sideWindow: true, awning: C.royal, rug: C.emerald }],
  [X + 6.4, Z - 5.6, { w: 4.2, d: 3.6, h: 3.4, door: 2.9, windows: [[1.0, 2.0]], awning: C.terracotta }],
];

/** A pot of white lilies (the flower of the Annunciation): terracotta, three stems, six-pointed blooms with gold hearts. */
const lilies = () => piece((g, ink) => {
  g.fillStyle = ink(C.emerald);
  for (const [x, h, lean] of [[-0.3, 1.5, -0.3], [0, 1.9, 0], [0.3, 1.4, 0.32]]) D.poly(g, [[x - 0.05, 0.5], [x + 0.05, 0.5], [x + lean + 0.05, h], [x + lean - 0.05, h]]);
  D.poly(g, [[-0.1, 0.6], [-0.62, 1.05], [-0.16, 0.9]]); D.poly(g, [[0.1, 0.6], [0.64, 1.0], [0.16, 0.9]]);
  g.fillStyle = ink(C.terracotta); D.poly(g, [[-0.46, 0.62], [0.46, 0.62], [0.34, 0], [-0.34, 0]]);
  g.fillStyle = ink(C.cream);
  for (const [x, y] of [[-0.6, 1.6], [0, 2.02], [0.62, 1.5]]) for (let i = 0; i < 6; i++) { const a = i * 1.047; D.ell(g, x + Math.cos(a) * 0.17, y + Math.sin(a) * 0.17, 0.15, 0.15); }
  g.fillStyle = ink(C.gold, 'print'); for (const [x, y] of [[-0.6, 1.6], [0, 2.02], [0.62, 1.5]]) D.ell(g, x, y, 0.08, 0.08);
}, 1.9, 2.4, 'lilies');

function houses(K) {
  HOUSES.forEach(([x, z, spec], i) => {
    const node = adobeHouse(K.H, [x, z], { ...spec, seed: 90 + i });
    K.node(node, { x, z, yaw: i ? -0.22 : 0.08, height: spec.h, scene: ID, glow: true });
    if (!i) K.put(bird(true), { parent: node.userData.top, x: 1.6, z: 0.4, order: 9, scene: ID, wz: z });
    K.lamp([x + (i ? 0 : -1.4), 2.4, z + 1.9], 0.7, 8, ID);
  });
}
function yard(K, S) {
  K.put(Pr.well(), { x: X - 6.6, z: Z + 2.6, cross: 'half', scene: ID });
  // the lilies and the lantern leave the middle of the yard free: Joseph's bed rises there in chapter 2
  K.put(lilies(), { x: X + 1.2, z: Z + 1.3, scale: 1.1, scene: ID });
  K.put(lilies(), { x: X - 3.6, z: Z + 0.3, scale: 0.85, scene: ID });
  K.put(Pr.lantern(3.4), { x: X + 7.9, z: Z - 0.2, yaw: 0.1, scene: ID, glow: true }); K.lamp([X + 8.6, 2.8, Z + 0.3], 0.9, 9, ID);
  for (const [dx, dz, i] of [[-1.2, 0.6, 0], [5.4, -2.6, 1], [-7.6, -1.4, 1]]) S.jars[i]({ x: X + dx, z: Z + dz, scale: K.between(0.8, 1.05), scene: ID });
  for (const [dx, dz, i] of [[1.0, -0.4, 0], [7.2, -2.2, 1]]) S.basket[i]({ x: X + dx, z: Z + dz, scale: 0.9, scene: ID });
  for (const [dx, dz, yaw, i] of [[-8.4, 5.6, 0.25, 0], [7.4, 5.0, -0.2, 1], [-10, -4.4, 0.6, 2]]) S.wall[i]({ x: X + dx, z: Z + dz, yaw, scene: ID });
  for (const [dx, dz, kind, i] of [[-8.6, -6.4, 'olive', 0], [0.6, -8.2, 'cypress', 0], [10.4, -1.6, 'olive', 2], [-11.2, 1.6, 'palm', 1], [4.4, -8.6, 'cypress', 1], [10.6, 5.4, 'palm', 0]]) {
    S[kind][i]({ x: X + dx, z: Z + dz, scale: K.between(0.9, 1.15), sway: 0.3, scene: ID });
  }
}
const BED = [X + 3.7, Z + 3.6];                         // the foot of Joseph's bed (its hinge): the bed runs back from here, beside the angel's stand
export const DREAM_KEEP = [[BED[0], BED[1] - 2.4, 3.3]];   // no loose dressing on the bed (main.js: clearSpots)
/**
 * Chapter 1, Mary at prayer in the yard and Gabriel beside her (he arrives a moment after the house has risen), and
 * chapter 2, Joseph's dream: Mary folds down, Joseph asleep rises and the same angel turns to him.
 */
function annunciation(K) {
  const dream = SCENE.sueno.from, until = SCENE.camino.from;
  const m = K.node(mary(K, 700), { x: X + 0.4, z: Z + 3.0, yaw: 0.55, height: 2.9, scale: 1.35, scene: 'extra' });
  const model = angel(K), gabriel = K.node(model, { x: X + 5.6, z: Z + 1.4, yaw: -0.5, height: 9.4, scale: 1.0, scene: 'extra' });
  const asleep = K.node(sleeper(K, 720), { x: BED[0], z: BED[1], yaw: 0, height: 2.4, scale: 1.1, scene: 'extra' });
  K.lamp([X + 4.4, 5.2, Z + 3], 1.4, 14, 'gabriel');           // his glow comes and goes with him
  K.lamp([BED[0], 4.2, BED[1] - 1.6], 1.2, 10, 'dream');       // the light of the dream, over the bed
  K.cast.gabriel = { wings: model.userData.wings, h: gabriel, turn: [dream, -0.5, -0.62] };   // [when, yaw to Mary, yaw to Joseph]
  K.cast.transient.push({ h: m, from: 0, until: dream }, { h: gabriel, id: 'gabriel', from: act1(0.14), until }, { h: asleep, id: 'dream', from: dream + 0.012, until });
}

export function buildNazaret(K, S) {
  houses(K); yard(K, S); annunciation(K);
  const keep = [...HOUSES.map(([x, z, s]) => [x, z - s.d / 2, s.w * 0.62]), [X + 0.4, Z + 3, 2.4], [X + 5.6, Z + 1.4, 2.4], [X - 6.6, Z + 2.6, 2]];
  groupsOf(K, 13, { at: inDisc(ID, 0.3, 1.25), kinds: [S.shrub, S.tuftBlue, S.rock, S.tuft, S.agave, S.shrubBlue], free: freeAt(keep, 2.2), scale: [0.7, 1.1], scene: ID });
  nearEdge(K, ID, [[S.palm[0], -14, 1.3], [S.olive[1], -9, 1.4], [S.rockDark[0], -4, 1.8]], 1.3);   // on the left only: the road leaves by the right
}

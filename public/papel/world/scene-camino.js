// Chapter 3, "El camino a Belén": the west road over the night hills. Nested hill cards, a signpost, a wayside lantern,
// dry-stone walls, olives and cypresses, and the travellers: Mary on the donkey, Joseph on foot with his staff. The
// travellers are the story's own pieces (cast.transient): they rise where the road leaves Nazareth, walk it (actors.js)
// to the inn's door (chapter 4, scene-belen.js) and fold down when the stable rises, where Mary and Joseph are found
// again.
import { C } from './palette.js';
import { SCENE, PATHS, alongPath } from './map.js';
import { piece, D } from './kit.js';
import * as F from './flora.js';
import * as Pr from './props.js';
import { mary, joseph } from './cast.js';
import { mount } from './animals.js';
import { groupsOf, freeAt } from './scatter.js';

const ID = 'camino';

/** A wooden signpost whose board points down the road (to Bethlehem). */
const signpost = () => piece((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.rect(g, -0.09, 0, 0.18, 2.5, 0.04);
  g.fillStyle = ink(C.wood); D.poly(g, [[-0.7, 1.7], [0.62, 1.7], [0.98, 2.0], [0.62, 2.3], [-0.7, 2.3]]);
  g.fillStyle = ink(C.woodDeep, 'print'); D.rect(g, -0.5, 1.94, 0.9, 0.06); D.rect(g, -0.5, 2.08, 0.6, 0.05);
}, 2.1, 2.6, 'signpost');

function hills(K) {
  const o = { marks: 'tick', crest: C.slateLight };
  K.stack([-47, 14.5], F.sails(K.r, { w: 13, h: 4.2, n: 4, col: '#5a6a96', ...o }), { scene: ID });
  K.stack([-36.5, 30.5], F.sails(K.r, { w: 12, h: 3.2, n: 3, col: '#4f6088', ...o }), { scene: ID });
  K.stack([-51.5, 29], F.sails(K.r, { w: 9, h: 2.6, n: 3, col: '#5a6a96', ...o }), { scene: ID });
}
function wayside(K, S) {
  K.put(signpost(), { x: -41.6, z: 21.6, yaw: -0.25, scene: ID });
  K.put(Pr.lantern(3.4), { x: -47.8, z: 21.2, yaw: 0.1, scene: ID, glow: true }); K.lamp([-47.1, 2.8, 21.7], 0.9, 10, ID);
  K.put(Pr.lantern(3.2), { x: -36.6, z: 16.4, yaw: Math.PI - 0.1, scene: ID, glow: true }); K.lamp([-37.3, 2.7, 16.9], 0.8, 9, ID);
  for (const [x, z, yaw, i] of [[-43.6, 28.2, 0.12, 0], [-49.6, 25.4, 0.7, 1], [-37.4, 21.2, -0.9, 2]]) S.wall[i]({ x, z, yaw, scene: ID });
  for (const [x, z, kind, i] of [[-44.2, 18.6, 'olive', 1], [-54.6, 24.4, 'cypress', 0], [-40.6, 15.4, 'olive', 3], [-31.4, 24.6, 'cypress', 1], [-49.4, 33.4, 'olive', 0]]) {   // none stands between the lens and the road
    S[kind][i]({ x, z, scale: K.between(0.9, 1.15), sway: 0.3, scene: ID });
  }
  for (const [x, z, kind, i] of [[-46.2, 27.2, 'rock', 0], [-39.6, 20.2, 'shrubBlue', 0], [-50.8, 17.8, 'tuftBlue', 1], [-35.6, 26.4, 'rockDark', 0], [-42.6, 17.4, 'shrub', 1],
    [-52.4, 26.6, 'agave', 0], [-38.4, 31.4, 'tuftBlue', 0], [-32.6, 19.6, 'rock', 1]]) S[kind][i]({ x, z, scale: K.between(0.75, 1.1), scene: ID });
}
/** Mary seated on the donkey (it faces local -x) and Joseph walking ahead: both on their own hinges. */
function travellers(K) {
  const from = SCENE[ID].from, until = SCENE.pesebre.from, a = alongPath(PATHS.west, 0.06), b = alongPath(PATHS.west, 0.15);
  const beast = mount(K, 'donkey', { blanket: C.maryWhite, blanketTrim: C.goldPale, seed: 820 }), rider = mary(K, 840), [sx, sy] = beast.userData.seat;
  rider.position.set(sx, sy - 0.25, 0.02); rider.rotation.y = -0.85; beast.add(rider);
  const donkey = K.node(beast, { x: a.x, z: a.z, yaw: Math.PI, height: beast.userData.height, scale: 1.2, scene: 'extra' });
  const man = K.node(joseph(K, 860), { x: b.x, z: b.z, yaw: 1.2, height: 3.6, scale: 1.25, scene: 'extra' });
  Object.assign(donkey, { legs: beast.userData.legs, neck: beast.userData.neck });
  const lamp = K.lamp([b.x, 2.4, b.z + 1.2], 1.5, 12, 'viaje');           // the lantern they travel by: it walks with them
  K.cast.travellers = { donkey, joseph: man, lamp, span: [from + 0.014, SCENE.posada.from - 0.012] };   // they reach the inn as its chapter begins
  K.cast.transient.push({ h: donkey, id: 'viaje', from, until }, { h: man, from, until });
}

/** A group centre on either verge of the road. */
const verge = (K) => {
  const p = alongPath(PATHS.west, K.r()), side = K.r() < 0.5 ? -1 : 1;
  return [p.x + side * K.between(3.4, 7), p.z + side * K.between(2.6, 6)];
};

export function buildCamino(K, S) {
  hills(K); wayside(K, S); travellers(K);
  groupsOf(K, 16, { at: verge, kinds: [S.shrubBlue, S.rock, S.tuftBlue, S.shrub, S.rockDark, S.tuft, S.agave], free: freeAt([], 2.3), scale: [0.7, 1.15], scene: ID });
}

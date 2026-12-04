// Scene 3, "Los Reyes Magos": dusk-violet ground fading to ochre dunes. Nested sail dunes with printed wind ripples,
// a small oasis (palms round printed water), a striped tent, and the caravan: Melchor and Gaspar on camels, Baltasar
// on a horse, each a paper model seated on a layered mount, carrying gold, incense and myrrh.
import { C } from './palette.js';
import { OASIS, PATHS } from './map.js';
import * as F from './flora.js';
import * as Pr from './props.js';
import { king } from './cast.js';
import { mount } from './animals.js';
import { groupsOf, inDisc, freeAt, nearEdge } from './scatter.js';

const ID = 'reyes';
const RIDERS = [
  { name: 'melchor', kind: 'camel', blanket: C.crimson, blanketTrim: C.gold },
  { name: 'gaspar', kind: 'camel', blanket: C.emerald, blanketTrim: C.goldPale },
  { name: 'baltasar', kind: 'horse', blanket: C.royal, blanketTrim: C.gold },
];

function dunes(K) {
  const o = { marks: 'wave', crest: C.goldPale };
  K.stack([52, 1], F.sails(K.r, { w: 19, h: 5.2, n: 4, col: C.ochre, ...o }), { scene: ID });
  K.stack([73, 0.5], F.sails(K.r, { w: 15, h: 4.2, n: 4, col: '#c8955a', ...o }), { scene: ID });
  K.stack([78, 17], F.sails(K.r, { w: 11, h: 3.2, n: 3, col: C.ochre, ...o }), { scene: ID });
  K.stack([44, 21.5], F.sails(K.r, { w: 12, h: 2.8, n: 3, col: '#b98a58', ...o }), { scene: ID });
}
function oasis(K, S) {
  const { x, z } = OASIS;       // every palm stands behind or beside the pond: the road in front stays clear for the caravan
  for (const [dx, dz, i, sc] of [[-5.6, -1.6, 0, 1.15], [-2.4, -4.2, 1, 1.0], [3.4, -3.8, 2, 1.2], [7.4, -1.6, 0, 0.95], [8.2, -4.4, 1, 1.05], [-7.4, -3.4, 2, 0.9]]) S.palm[i]({ x: x + dx, z: z + dz, scale: sc * 0.8, sway: 0.35, scene: ID });
  for (const [dx, dz, i] of [[-3.6, 3.4, 0], [1.6, 3.9, 1], [-0.6, -4.4, 0], [4.2, -2.2, 1]]) S.agave[i]({ x: x + dx, z: z + dz, scale: K.between(0.7, 1), scene: ID });
  for (const [dx, dz, i] of [[-6.4, 0.6, 0], [2.6, -4.6, 1], [6.6, 1.6, 2]]) S.rockSand[i]({ x: x + dx, z: z + dz, scale: K.between(0.7, 1), scene: ID });
}
function camp(K, S) {
  K.put(Pr.tent(6.2, 4.6, [C.cream, C.crimson, C.gold]), { x: 50.5, z: 6.4, cross: 'half', scene: ID });
  K.put(Pr.tent(4.2, 3.2, [C.goldPale, C.royal, C.crimson]), { x: 56.2, z: 4.4, cross: 'half', scene: ID });
  K.put(Pr.lantern(3.2), { x: 53.6, z: 8.2, yaw: 0.1, scene: ID, glow: true }); K.lamp([54.2, 2.6, 8.8], 1.0, 11, ID);
  K.put(Pr.logs(), { x: 58.4, z: 8.4, yaw: 0, scene: ID });
  const flames = [[-0.2, 1.2, 0.15], [0.25, 1.5, -0.1]].map(([dx, h, bend], i) => K.put(Pr.flame(h, bend), { x: 58.4 + dx, z: 8.3 + i * 0.12, yaw: (i - 0.5) * 0.6, scene: ID, glow: true }));
  K.cast.campLamp = K.lamp([58.4, 1.5, 9], 1.1, 12, ID);
  for (const [x, z, i] of [[48.2, 8.8, 0], [52.8, 9.6, 1], [56.6, 6.8, 0]]) S.jars[i]({ x, z, scale: K.between(0.8, 1.05), scene: ID });
  for (const [x, z, i] of [[49.6, 10.2, 1], [55, 9.4, 0]]) S.basket[i]({ x, z, scene: ID });
  return flames;
}
/** One rider on his mount, on a hinge. The mount faces local -x; the king sits turned three-quarters to the reader. */
function rider(K, spec, i) {
  const m = mount(K, spec.kind, { blanket: spec.blanket, blanketTrim: spec.blanketTrim, seed: 600 + i * 80 });
  const k = king(K, spec.name, 640 + i * 80), [sx, sy] = m.userData.seat;
  k.position.set(sx, sy, 0.02); k.rotation.y = -0.85; m.add(k);
  const h = K.node(m, { x: 66 - i * 5, z: 13 + i * 0.4, yaw: 0, height: m.userData.height, scale: 1.15, scene: ID });
  Object.assign(h, { legs: m.userData.legs, neck: m.userData.neck, king: k, lag: i * 0.055 });
  return h;
}

export function buildReyes(K, S) {
  dunes(K); oasis(K, S);
  const flames = camp(K, S), caravan = RIDERS.map((spec, i) => rider(K, spec, i));
  const keep = [[OASIS.x, OASIS.z, 6.4], [50.5, 6.4, 4], [56.2, 4.4, 3], [58.4, 8.4, 2], ...PATHS.east.pts.filter((_, i) => i % 6 === 0).map(([x, z]) => [x, z, 3.2])];
  groupsOf(K, 26, { at: inDisc(ID, 0.2, 1.3), kinds: [S.rockSand, S.tuftDry, S.shrubDry, S.agave, S.rockSand, S.tuftDry], free: freeAt(keep, 3), scale: [0.65, 1.05], scene: ID });
  nearEdge(K, ID, [[S.palm[1], -12, 1.5], [S.agave[0], 2, 2.3], [S.shrubDry[1], 12, 2.0], [S.palm[2], 19, 1.3]], 1.3);
  Object.assign(K.cast, { caravan, campFlames: flames });
}

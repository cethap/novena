// Scene 2, "Los pastores": night olive fields. Nested hills, dry-stone walls, a campfire with flame cards and a warm
// light, three shepherds, a boy with a lamb, a sheepdog, a flock in five variants, a tent, and the angel on its stand.
import { C } from './palette.js';
import { STAR } from './map.js';
import * as F from './flora.js';
import * as Pr from './props.js';
import { shepherd, boy } from './cast.js';
import { sheep, dog } from './animals.js';
import { angel } from './star.js';
import { groupsOf, inDisc, freeAt, nearEdge } from './scatter.js';

const ID = 'pastores', FIRE = [-27, -29];
const toStar = (x, z) => [STAR[0] - x, STAR[1] - z];
/** Yaw of a figure (it faces +z) turned most of the way to the star, kept three-quarter to the reader. */
const facing = (x, z, k = 0.46) => { const [dx, dz] = toStar(x, z); return Math.atan2(dx, dz) * k; };
/** Yaw of an animal (it faces local -x) looking toward the star. */
const heading = (x, z, off = 0) => { const [dx, dz] = toStar(x, z); return Math.atan2(dz, -dx) + off; };

function hills(K) {
  const col = '#5f7458';
  K.stack([-39, -43], F.sails(K.r, { w: 17, h: 5.4, n: 4, col, marks: 'tick', crest: C.leafPale }), { scene: ID });
  K.stack([-21, -44.5], F.sails(K.r, { w: 14, h: 4.6, n: 4, col: '#66785a', marks: 'tick', crest: C.leafPale }), { scene: ID });
  K.stack([-46, -30], F.sails(K.r, { w: 10, h: 3.4, n: 3, col, marks: 'tick', crest: C.leafPale }), { scene: ID });
}
function campfire(K) {
  const [x, z] = FIRE;
  K.put(Pr.logs(), { x, z: z + 0.2, yaw: 0, scene: ID });
  const flames = [[-0.35, 1.5, 0.2], [0.3, 1.9, -0.15], [0, 1.3, 0.1]].map(([dx, h, bend], i) =>
    K.put(Pr.flame(h, bend), { x: x + dx, z: z - 0.1 + i * 0.12, yaw: (i - 1) * 0.5, scene: ID, glow: true }));
  K.cast.fireLamp = K.lamp([x, 1.7, z + 0.6], 1.7, 17, ID);
  return flames;
}
function people(K) {
  const spots = [[-31.2, -28.2], [-23.6, -29.4], [-27.6, -33]];
  const shepherds = spots.map(([x, z], i) => K.node(shepherd(K, i, 200 + i * 50), { x, z, yaw: facing(x, z), height: 3.6, scale: 1.25, scene: ID }));
  const kid = K.node(boy(K, 360), { x: -33.6, z: -25.6, yaw: facing(-33.6, -25.6), height: 2.6, scale: 1.05, scene: ID });
  const hound = K.node(dog(K, 380), { x: -22.2, z: -26.6, yaw: heading(-22.2, -26.6, 0.2), height: 1.4, scale: 1.2, scene: ID });
  return { shepherds, kid, hound };
}
const FLOCK = [[-36.5, -30.5], [-38.6, -27.6], [-35, -22.6], [-40.4, -33.4], [-30.4, -22.2], [-25.4, -22.8], [-16.8, -32.4], [-18.8, -27.8],
  [-23.4, -35.4], [-31.6, -36.6], [-42.6, -24.6], [-27.6, -19.6], [-37.2, -36.4]];
function flock(K) {
  return FLOCK.map(([x, z], i) => {
    const h = K.node(sheep(K, i, 400 + i * 10), { x, z, yaw: heading(x, z, (K.r() - 0.5) * 0.7), height: 1.6, scale: 1.25, scene: ID });
    h.grazes = i % 3 !== 0; h.phase = K.r() * 6.28; return h;
  });
}
function camp(K, S) {
  K.put(Pr.tent(4.4, 3.4, [C.cream, C.terracotta, C.gold]), { x: -38.4, z: -34.6, cross: 'half', scene: ID });
  for (const [x, z, yaw, i] of [[-17.6, -23.4, 0.3, 0], [-22.4, -21.2, 0.1, 1], [-41.4, -21.4, -0.3, 2], [-45, -26.2, -0.6, 0], [-16.4, -34.6, 0.5, 1], [-33.2, -40.2, 0.05, 2]]) S.wall[i]({ x, z, yaw, scene: ID });
  S.hay[0]({ x: -40.6, z: -31.8, scene: ID }); S.jars[1]({ x: -36.2, z: -33.2, scale: 0.9, scene: ID }); S.basket[0]({ x: -29.6, z: -31.4, scale: 0.9, scene: ID });
  for (const [x, z, i] of [[-44.5, -37.5, 0], [-15.5, -39.5, 1], [-13.6, -29.4, 2], [-46.6, -19.6, 3], [-27.4, -41.6, 0], [-33.5, -16.5, 1]]) S.olive[i]({ x, z, scale: K.between(0.95, 1.2), sway: 0.3, scene: ID });
}

export function buildPastores(K, S) {
  hills(K);
  const flames = campfire(K), folk = people(K), sheepList = flock(K);
  camp(K, S);
  const wings = angel(K), messenger = K.node(wings, { x: -20.2, z: -32.2, yaw: -0.22, height: 9.4, scale: 1.15, scene: ID });
  K.lamp([-20.2, 6.6, -30.8], 0.9, 13, ID);
  const keep = [[...FIRE, 3.4], [-38.4, -34.6, 3], [-20.2, -32.2, 2.6], ...FLOCK.map(([x, z]) => [x, z, 1.5]), [-31.2, -28.2, 1.6], [-23.6, -29.4, 1.6], [-27.6, -33, 1.6], [-33.6, -25.6, 1.4]];
  groupsOf(K, 24, { at: inDisc(ID, 0.2, 1.25), kinds: [S.tuft, S.shrub, S.rock, S.tuftDry, S.shrubDry, S.tuft], free: freeAt(keep), scale: [0.65, 1.05], scene: ID });
  nearEdge(K, ID, [[S.olive[2], -11, 1.5], [S.rock[1], 4, 2.0], [S.shrub[0], 13, 1.9], [S.cypress[0], -19, 1.2]], 1.25);
  Object.assign(K.cast, { ...folk, sheep: sheepList, flames, angel: messenger, wings: wings.userData.wings });
}

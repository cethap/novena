// Scene 4, "El pesebre": the open wooden stable as a folded structure, the Holy Family at its mouth, the ox and the
// donkey lying behind, the Star on its wire stand above the roof. Scene 5, "Paz en la tierra", adds a ring of small
// paper stars and doves on stands round it.
import { MANGER, STAR } from './map.js';
import * as Pr from './props.js';
import { stable, backWall, hangingLamp, STABLE } from './buildings.js';
import { mary, joseph, crib } from './cast.js';
import { lying, bird } from './animals.js';
import { star, smallStar } from './star.js';
import { groupsOf, inDisc, freeAt, nearEdge } from './scatter.js';

const ID = 'pesebre', AT = [22, -8];           // the stable's front wall stands on z = -8

function building(K) {
  const node = stable(K.H, AT), ridge = node.userData.ridge;
  const lamp = K.card(hangingLamp(), 480, { name: 'stable lamp' }); lamp.position.set(-2.2, STABLE.wallH - 2.5, 0.14); node.add(lamp);
  const perch = [[bird(), -2.6, 0.9], [bird(true), 1.4, -0.75], [bird(true), 2.5, 0.7]].map(([p, x, s], i) => {
    const c = K.card(p, 484 + i, { name: i ? 'dove' : 'rooster' }); c.position.set(x, 0, 0.05); c.scale.setScalar(Math.abs(s)); c.rotation.y = s < 0 ? Math.PI : 0; ridge.add(c); return c;
  });
  K.put(backWall(), { x: AT[0], z: AT[1] - STABLE.d + 0.2, yaw: 0, scene: ID });
  K.node(node, { x: AT[0], z: AT[1], yaw: 0, height: STABLE.wallH + STABLE.roofH, scene: ID, glow: true });
  K.lamp([AT[0] - 2.2, 2.4, AT[1] + 0.9], 1.2, 12, ID);
  return perch;
}
function family(K) {
  const [mx, mz] = MANGER;
  K.node(lying(K, 'ox', 500), { x: mx - 2.5, z: AT[1] - 1.1, yaw: Math.PI + 0.25, height: 2.2, scale: 1.15, scene: ID });
  K.node(lying(K, 'donkey', 520), { x: mx + 2.6, z: AT[1] - 1.2, yaw: -0.2, height: 2.2, scale: 1.15, scene: ID });
  // either side of the crib, clear of it: the Child's head (on the crib's left) must not hide Mary
  const m = K.node(mary(K, 540), { x: mx - 3.1, z: mz - 0.7, yaw: 0.34, height: 3.2, scale: 1.3, scene: ID });
  const j = K.node(joseph(K, 560), { x: mx + 2.9, z: mz - 0.9, yaw: -0.3, height: 3.9, scale: 1.3, scene: ID });
  const c = K.node(crib(K, 580), { x: mx, z: mz, yaw: 0.04, height: 2.6, scale: 1.35, scene: ID });
  return { mary: m, joseph: j, crib: c };
}
function yard(K, S) {
  const [x, z] = AT;
  for (const [dx, dz, i] of [[-6.4, 1.6, 0], [-5.2, 3.0, 1], [6.3, 2.2, 0], [7.6, 0.6, 1]]) S.hay[i]({ x: x + dx, z: z + dz, scale: K.between(0.9, 1.1), scene: ID });
  K.put(Pr.trough(), { x: x + 5.4, z: z + 4.4, yaw: -0.2, scene: ID });
  const [lp, lpaint, holes] = Pr.ladder();
  K.put([lp, lpaint], { x: x + 5.9, z: z - 0.5, yaw: -0.3, holes, scene: ID });
  K.put(Pr.lantern(3.2), { x: x - 6.6, z: z + 4.6, yaw: 0.12, scene: ID, glow: true }); K.lamp([x - 6, 2.6, z + 5.2], 0.9, 10, ID);
  for (const [dx, dz, yaw, i] of [[-9.4, -1.2, 0.5, 0], [9.8, -2.2, -0.5, 1], [-8.6, 6.6, 0.2, 2], [9.6, 5.6, -0.15, 0]]) S.wall[i]({ x: x + dx, z: z + dz, yaw, scene: ID });
  for (const [dx, dz, i] of [[-4.2, 5.4, 0], [3.4, 6.2, 1], [-7.4, -0.4, 1]]) S.jars[i]({ x: x + dx, z: z + dz, scale: K.between(0.8, 1), scene: ID });
  for (const [dx, dz, i] of [[-3.2, 3.6, 1], [4.4, 3.2, 0]]) S.basket[i]({ x: x + dx, z: z + dz, scale: 0.9, scene: ID });
  for (const [dx, dz, kind, i] of [[-10.6, -6.2, 'olive', 0], [-6.4, -8.6, 'cypress', 1], [11.6, 1.4, 'olive', 2], [-12.4, 3.4, 'palm', 0], [12.6, -8.4, 'palm', 1], [1.6, -9.6, 'cypress', 0]]) S[kind][i]({ x: x + dx, z: z + dz, scale: K.between(0.95, 1.2), sway: 0.3, scene: ID });
}
/** Scene 5's own pieces: small stars on wires and doves on stands, standing round the stable. */
function peace(K) {
  const [cx, cz] = AT;
  for (let i = 0; i < 12; i++) {
    const a = -0.3 + i * 0.33, R = 15.5 + (i % 3) * 2.2, x = cx + Math.cos(a) * R * 1.25, z = cz - 1 - Math.sin(a) * R * 0.62;
    K.put(smallStar(3.6 + (i % 4) * 0.9, 0.62 + (i % 3) * 0.12), { x, z, yaw: (K.r() - 0.5) * 0.5, scene: 'paz', glow: true, sway: 0.4 });
  }
}

export function buildPesebre(K, S) {
  const perch = building(K), folk = family(K);
  yard(K, S); peace(K);
  // the Star stands from the first scene on (it is what Bethlehem sleeps under), with a warm light under it
  const light = K.node(star(K), { x: STAR[0], z: STAR[1], yaw: -0.12, height: 11.2, scene: 'belen', glow: true });
  K.lamp([STAR[0], 5.6, STAR[1] + 1.4], 1.5, 22, 'belen');
  const keep = [[AT[0], AT[1] - 1.6, 6.6], [MANGER[0], MANGER[1], 4.2], [STAR[0], STAR[1], 2.4]];
  groupsOf(K, 15, { at: inDisc(ID, 0.5, 1.4), kinds: [S.tuftDry, S.shrub, S.rock, S.tuftDry, S.shrubDry, S.agave], free: freeAt(keep, 2.2), scale: [0.6, 1], scene: ID });
  nearEdge(K, ID, [[S.shrubDry[0], -12, 1.9], [S.rock[2], -3, 1.9], [S.hay[1], 8, 1.7], [S.agave[1], 14, 2.0]], 1.45);   // low pieces: lying flat they must not read as fallen trees
  Object.assign(K.cast, { ...folk, perch, star: light });
}

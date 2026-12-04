// Chapters 4 and 5, "No hay posada" and "Una noche en Belén": a quiet town of flat-roofed adobe box folds with lit
// arched windows, one dome, outside stairs, a well in the square, a gate in a low wall, hanging lanterns, pots and
// baskets, olives and palms; and the inn at its west edge, which stands first.
import { C } from './palette.js';
import { SCENE } from './map.js';
import { piece, D } from './kit.js';
import { adobeHouse, dome, domeTier, chimney } from './buildings.js';
import { innkeeper } from './cast.js';
import * as Pr from './props.js';
import { groupsOf, inDisc, freeAt, nearEdge } from './scatter.js';

const ID = 'belen';
// [x, z, { w, d, h, door, windows, sideWindow, awning, rug }]: the door's x and each window's [x, y] in the front wall
const HOUSES = [
  [-21.5, 9.5, { w: 5.6, d: 4, h: 4.4, door: 1.5, windows: [[3.6, 2.3], [4.8, 2.3]], sideWindow: true, awning: C.crimson, rug: C.crimson }],
  [-14, 1.5, { w: 6.2, d: 4.6, h: 5.2, door: 3.1, windows: [[1.1, 3.2], [5.1, 3.2]], sideWindow: true, awning: C.royal }],
  [-6.5, 2.5, { w: 4.6, d: 4, h: 4, door: 3.2, windows: [[1.2, 2.2]], awning: C.emerald, rug: C.royal }],
  [-15.5, 12.5, { w: 4.6, d: 3.8, h: 3.6, door: 1.3, windows: [[3.3, 2.0]], sideWindow: true, awning: C.gold }],
  [-4, 13.5, { w: 5.2, d: 4, h: 4.6, door: 3.7, windows: [[1.2, 2.8], [2.4, 2.8]], awning: C.terracotta, rug: C.emerald }],
  [-23, 17.5, { w: 4.4, d: 3.6, h: 3.4, door: 2.2, windows: [[0.9, 1.9]], awning: C.royal }],
  [-27, 4, { w: 4.2, d: 3.6, h: 3.8, door: 1.2, windows: [[3.0, 2.2]], sideWindow: true, awning: C.crimson }],
  [1.5, 11, { w: 4.2, d: 3.6, h: 3.6, door: 2.9, windows: [[1.0, 2.0]], awning: C.gold, rug: C.terracotta }],
];
const GATE = { x: -8.25, z: 19, yaw: 0.56 };
// The inn where the west road arrives: the first house the travellers reach ("No hay posada"). It rises a chapter
// before the rest of the town, with its keeper at the lit door; he folds away when the town stands.
export const INN = { x: -28.4, z: 10.6, spec: { w: 5.2, d: 3.8, h: 4.2, door: 1.4, windows: [[3.4, 2.4], [4.4, 2.4]], awning: C.emerald } };
const EDGE = [INN.x - 1, INN.z + 1, 9.5];              // [x, z, r]: what stands with the inn (edgeOfTown)
const SIGN = [INN.x - 3.6, INN.z - 0.4];               // the inn's sign: by its west wall, seen over the heads at the door
// the house, the doorstep and the sign: no loose dressing there (main.js: clearSpots)
export const INN_KEEP = [[INN.x, INN.z - INN.spec.d / 2, 3.3], [INN.x - 1, INN.z + 1.4, 2.4], [...SIGN, 1.4]];

/** The inn's sign: a tall post with an arm and a hanging board, a bed painted on it (no words: the story has none). */
const innSign = () => piece((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.rect(g, -1.2, 0, 0.22, 5.4, 0.06); D.rect(g, -1.2, 5.0, 2.5, 0.2, 0.06);       // post and arm
  D.rect(g, -0.55, 4.5, 0.07, 0.5); D.rect(g, 0.75, 4.5, 0.07, 0.5);                                              // the two hooks
  g.fillStyle = ink(C.cream); D.rect(g, -0.9, 3.0, 2.2, 1.55, 0.1);                                                // the board
  g.fillStyle = ink(C.woodDeep, 'print'); D.rect(g, -0.66, 3.25, 0.14, 0.95, 0.03); D.rect(g, 0.9, 3.25, 0.12, 0.62, 0.03);   // headboard and foot
  D.rect(g, -0.6, 3.36, 1.56, 0.1);                                                                               // the frame
  g.fillStyle = ink(C.crimson, 'print'); D.rect(g, -0.2, 3.46, 1.1, 0.3, 0.06);                                     // the blanket
  g.fillStyle = ink(C.royal, 'print'); D.ell(g, -0.36, 3.6, 0.17, 0.13);                                           // the pillow
}, 3.0, 5.6, 'inn sign');

function inn(K) {
  const { x, z, spec } = INN, node = adobeHouse(K.H, [x, z], { ...spec, seed: 140 });
  K.node(node, { x, z, yaw: 0.06, height: spec.h, scene: 'posada', glow: true });
  K.lamp([x - 1.2, 2.5, z + 1.6], 1.1, 10, 'posada');
  K.put(innSign(), { x: SIGN[0], z: SIGN[1], yaw: 0.76, scale: 1.2, scene: 'posada' });   // it faces the lens of chapter 4
  // at the door, half turned to the travellers who come from the west and half to the lens, which stands to the east
  const keeper = K.node(innkeeper(K, 880), { x: x - 1.1, z: z + 1.1, yaw: -0.3, height: 3.6, scale: 1.2, scene: 'extra' });
  K.cast.keeper = keeper;
  K.cast.transient.push({ h: keeper, from: SCENE.posada.from + 0.012, until: SCENE.belen.from });
}

function houses(K) {
  return HOUSES.map(([x, z, spec], i) => {
    const node = adobeHouse(K.H, [x, z], { ...spec, seed: 100 + i });
    const h = K.node(node, { x, z, yaw: (K.r() - 0.5) * 0.3, height: spec.h, scene: ID, glow: true });
    h.top = node.userData.top; return h;
  });
}
/** The dome rides the lid of the tall house (a composition: a cross on a prism fold); stairs lean on another. */
function rooftops(K, hs) {
  const onRoof = { cross: true }, stack = K.stamp(chimney(), onRoof);       // printed on both faces: a roof piece is seen from every side
  // the dome is seen from above: two crossed ribs carry a stepped stack of flat die-cut discs (the finial is the ribs' tip)
  const ribs = new K.H.THREE.Group();
  for (let i = 0; i < 2; i++) { const c = K.card(dome(1.5), 130 + i, { name: 'dome rib' }); c.rotation.y = (i * Math.PI) / 2 + 0.4; ribs.add(c); }
  [[0.5, 1.56], [0.95, 1.42], [1.35, 1.16], [1.7, 0.72]].forEach(([y, r], i) => {
    const c = K.card(domeTier(r), 134 + i, { name: 'dome tier' }); c.rotation.x = -Math.PI / 2; c.position.set(0, y, r); ribs.add(c);
  });
  K.node(ribs, { parent: hs[1].top, x: -0.4, z: 0.2, height: 3.4, order: 9, scene: ID, wz: 1.4 });
  K.cast.chimneys = [0, 4].map((i) => {
    const { w, d, h } = HOUSES[i][2];
    stack({ parent: hs[i].top, x: w * 0.26, z: -0.5, order: 9, scene: ID, wz: HOUSES[i][1] });
    return Object.assign(hs[i], { chimney: [w * 0.26, h + 1.2, -d / 2 - 0.5] });
  });
  K.put(Pr.stairs(6), { x: -6.9, z: 13.7, yaw: 0.08, scene: ID });
}
function lanterns(K) {
  for (const [x, z, flip] of [[-11.5, 6.6, 1], [-19, 7.5, -1], [-1.5, 7.8, 1], [-10.5, 16.4, -1], [-25, 11, 1]]) {
    K.put(Pr.lantern(3.4 + K.r() * 0.6), { x, z, yaw: flip > 0 ? 0.1 : Math.PI - 0.1, scene: ID, glow: true });
    K.lamp([x + flip * 0.7, 2.8, z + 0.5], 0.9, 9, ID);
  }
  K.lamp([-14, 2.4, 3.4], 0.7, 8, ID); K.lamp([-4, 2.4, 15], 0.7, 8, ID);     // doorways with lit windows above them
}
function gateAndWalls(K, S) {
  const [pts, paint, holes] = Pr.gate(), t = [Math.cos(GATE.yaw), -Math.sin(GATE.yaw)];
  K.put([pts, paint], { ...GATE, holes, scene: ID });
  for (const [k, i] of [[-5.6, 0], [-10.6, 1], [-15.4, 2], [5.6, 1], [10.4, 0]]) {
    S.wall[i]({ x: GATE.x + t[0] * k, z: GATE.z + t[1] * k, yaw: GATE.yaw + (K.r() - 0.5) * 0.1, scene: ID });
  }
}
function square(K, S) {
  K.put(Pr.well(), { x: -11, z: 10.2, cross: 'half', scene: ID });
  for (const [x, z, i] of [[-19.6, 10.4, 0], [-12.2, 2.6, 1], [-4.6, 3.4, 0], [-2.2, 14.6, 1], [-17.4, 13.4, 0], [-9, 11.4, 1], [-25.6, 5, 0]]) S.jars[i]({ x, z, scale: K.between(0.8, 1.1), scene: ID });
  for (const [x, z, i] of [[-16.6, 2.8, 0], [-7.6, 3.6, 1], [-13.4, 13.6, 0], [-1, 12, 1], [-21.4, 18.2, 0], [-10.2, 9.2, 1]]) S.basket[i]({ x, z, scale: K.between(0.8, 1.05), scene: ID });
}
function trees(K, S) {
  // the first olive and the first cypress stand west of the inn's door, behind the travellers as the lens sees them there
  const spots = [[-33.5, 8, 'olive', 0], [-18.5, -3.5, 'olive', 1], [-9.5, -2.5, 'palm', 0], [-1.5, 0.5, 'olive', 2], [5.5, 9.5, 'palm', 1], [-26, 22, 'olive', 3],
    [-17.5, 20.5, 'palm', 2], [4.5, 16.5, 'olive', 0], [-35.5, 11.5, 'cypress', 0], [-23, -2.5, 'cypress', 1], [-2.5, -3.5, 'cypress', 0], [7, 2.5, 'olive', 1]];
  for (const [x, z, kind, i] of spots) S[kind][i]({ x, z, scale: K.between(0.9, 1.15), sway: 0.3, scene: ID });
}

/**
 * The west edge of the town stands with the inn, a chapter before the rest: the houses, trees, lanterns and lamps
 * round its door move from the town's group to the inn's. A town still lying flat round the inn's door reads as
 * litter under the travellers' feet. Done after the layout, so nothing else changes.
 */
function edgeOfTown(K) {
  const v = new K.H.THREE.Vector3(), near = (p) => Math.hypot(p.x - EDGE[0], p.z - EDGE[1]) < EDGE[2];
  const where = (h) => { h.group.updateWorldMatrix(true, false); return h.group.getWorldPosition(v); };
  const edge = K.groups[ID].filter((h) => near(where(h)));
  K.groups[ID] = K.groups[ID].filter((h) => !edge.includes(h)); K.groups.posada.push(...edge);
  for (const L of K.lamps) if (L.scene === ID && near({ x: L.at[0], z: L.at[2] })) L.scene = 'posada';
}

export function buildBelen(K, S) {
  const hs = houses(K);
  rooftops(K, hs); lanterns(K); gateAndWalls(K, S); square(K, S); trees(K, S); inn(K);
  const keep = [...HOUSES.map(([x, z, s]) => [x, z - s.d / 2, s.w * 0.62]), [-11, 10.2, 2.2], [GATE.x, GATE.z, 3]];
  groupsOf(K, 16, { at: inDisc(ID, 0.25, 1.25), kinds: [S.shrub, S.tuftBlue, S.rock, S.tuft, S.agave, S.shrubBlue], free: freeAt(keep), scale: [0.7, 1.1], scene: ID });
  nearEdge(K, ID, [[S.olive[1], -13, 1.5], [S.palm[0], 6, 1.4], [S.rockDark[0], -3, 1.9], [S.shrubBlue[0], -22, 1.8]], 1.3);
  edgeOfTown(K);
}

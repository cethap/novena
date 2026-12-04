// The small stage every portrait stands on: a torn round of warm earth on the night sheet, paper hills and trees
// behind, little stars on wires, and the helpers that stand a doll or a prop on it.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from '../world/palette.js';
import { blob } from '../world/map.js';
import * as F from '../world/flora.js';
import { smallStar } from '../world/star.js';

const ID = 'pesebre';

/** Print the ground: the night sheet, a torn disc in the scene's floor colour, a paler heart where the dolls stand. */
export function printStage(H, { floor = C.earth, heart = C.straw } = {}) {
  H.printGround((t) => {
    t.washes([C.slate, C.slate, C.slateDeep, C.slateLight, C.slateDeep]);
    t.torn(blob({ x: 0, z: 0.5, rx: 14, rz: 8.6 }, 41), floor, 'rgba(236,228,214,0.5)');
    t.torn(blob({ x: 0, z: 1.6, rx: 8.4, rz: 4.6 }, 42), P2.rgba(heart, 0.36), 'rgba(0,0,0,0)');
  });
}

/** stand(K)(node, { x, z, yaw, scale, glow }): a doll or a model on its own hinge. */
export const stand = (K) => (node, o = {}) => K.node(node, { scene: ID, height: node.userData.height || 3, ...o });
/** put(K)(piece, { x, z, yaw, scale, glow }): one printed card on its hinge. */
export const put = (K) => (piece, o = {}) => K.put(piece, { scene: ID, yaw: 0, ...o });

/** Hills behind the stage: nested sails, darkest at the back. */
export function hills(K, col = '#5a6a96') {
  const o = { marks: 'tick', crest: C.slateLight };
  K.stack([-6.5, -8.5], F.sails(K.r, { w: 15, h: 5.6, n: 4, col, ...o }), { scene: ID });
  K.stack([7.5, -9.5], F.sails(K.r, { w: 14, h: 4.6, n: 4, col: P2.shade(col, -0.08), ...o }), { scene: ID });
  K.stack([0.5, -13], F.sails(K.r, { w: 19, h: 7.2, n: 3, col: P2.shade(col, -0.16), ...o }), { scene: ID });
}
/** Trees at the wings of the stage and low plants at its front edge. */
export function garden(K, S, { trees = ['olive', 'cypress', 'palm', 'olive'] } = {}) {
  const spots = [[-7.6, -4.6], [-10.4, -1.6], [8.2, -4.2], [10.8, -1.2]];
  trees.forEach((kind, i) => S[kind][i % S[kind].length]({ x: spots[i][0], z: spots[i][1], scale: 1.1 + (i % 2) * 0.15, sway: 0.3, scene: ID }));
  for (const [x, z, kind, i] of [[-5.6, 2.6, 'shrub', 0], [5.9, 2.9, 'shrub', 1], [-8.2, 1.2, 'tuftDry', 0], [7.9, 0.6, 'agave', 0], [-3.2, 4.2, 'tuftDry', 1], [3.6, 4.4, 'rockSand', 0], [-7, 4, 'rock', 1]]) {
    S[kind][i]({ x, z, scale: 0.9, scene: ID });
  }
}
/** Small stars on wires behind the dolls: [[x, z, height, radius], ...]. */
export function stars(K, list) {
  for (const [x, z, h, r] of list) K.put(smallStar(h, r), { x, z, yaw: (K.r() - 0.5) * 0.4, scene: ID, glow: true, sway: 0.4 });
}

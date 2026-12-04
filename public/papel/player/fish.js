// The fish of the oasis pond ("Pero mira cómo beben los peces en el río"): paper fish that swim from side to side of
// the water, their bellies under it, and now and then leap in an arc. Pure functions of the harness clock, so a
// `time=` still always shows the same pose.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from '../world/palette.js';
import { OASIS } from '../world/map.js';

const D = P2.draw2;
// [body, fin and tail, its lane across the pond (-1 back .. 1 front), seconds per lap (negative: the other way), size]
// Each fish swims from side to side along its lane, so the lens always sees it in profile, never edge on.
const SHOAL = [
  ['#e8863a', '#f6dc8a', 0.5, 19, 2.3],
  [C.cream, '#e8863a', -0.45, -15, 1.9],
  [C.gold, C.crimson, 0.05, -24, 2.1],
  ['#d95f4a', C.goldPale, -0.7, 13, 1.6],
  ['#f2b24c', C.cream, 0.78, -18, 1.7],
];
const INSIDE = 0.78;                             // how much of the pond's width a lane uses: the fish stay off the shore
const LEAP = 1.25;                               // seconds a fish is in the air

/** One fish card, nose to the left like every animal of the world, its belly on the card's base. */
const fishPiece = (body, fin) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(fin);
  D.poly(g, [[0.3, 0.3], [0.62, 0.56], [0.56, 0.3], [0.62, 0.04]]);            // tail
  D.poly(g, [[-0.12, 0.44], [0.08, 0.64], [0.2, 0.44]]);                       // back fin
  g.fillStyle = ink(body);
  D.ell(g, -0.04, 0.3, 0.42, 0.21);
  g.fillStyle = ink(fin, 'print');
  D.ell(g, 0.02, 0.24, 0.1, 0.05);
  g.fillStyle = ink(C.ink, 'print');
  D.ell(g, -0.28, 0.34, 0.035, 0.04);
}, { w: 1.4, h: 0.8, res: 120, simplify: 0.7, name: 'fish' });

/** Where a fish is at clock t: along its lane and back (a flat loop), and every so often up in an arc. */
function pose(fish, t) {
  const [, , lane, lap] = fish.kind, angle = fish.phase + (t / lap) * Math.PI * 2;
  const reach = OASIS.rx * INSIDE * Math.sqrt(1 - lane * lane), depth = 0.22;
  const x = Math.cos(angle) * reach, z = lane * OASIS.rz * INSIDE + Math.sin(angle) * depth;
  const dx = -Math.sin(angle) * reach * Math.sign(lap), dz = Math.cos(angle) * depth * Math.sign(lap);
  const since = (t + fish.phase * 3) % fish.every, air = since < LEAP ? since / LEAP : -1;
  return { x: OASIS.x + x, z: OASIS.z + z, yaw: Math.atan2(dz, -dx), air };
}

/** makeFish(H, K): put the shoal in the pond; it rises with the desert scene and swims on the harness clock. */
export function makeFish(H, K) {
  const shoal = SHOAL.map((kind, i) => {
    const model = new H.THREE.Group(), card = K.card(fishPiece(kind[0], kind[1]), 900 + i, { name: 'fish' });
    model.add(card);
    const h = K.node(model, { x: OASIS.x, z: OASIS.z, yaw: 0, scale: kind[4], scene: 'reyes', height: 0.8 });
    return { h, model, kind, phase: i * 1.37, every: 7 + i * 2.3 };
  });
  H.onStep((t) => shoal.forEach((fish, i) => {
    const p = pose(fish, t), up = p.air >= 0 ? Math.sin(p.air * Math.PI) : 0;
    const size = fish.kind[4];                   // the belly stays under the water while it swims
    fish.h.group.position.set(p.x, (up * 1.1 - 0.13 + Math.sin(t * 2.1 + i) * 0.04 * (1 - up)) * size, p.z);
    fish.h.group.rotation.y = p.yaw + Math.sin(t * 6.5 + i * 1.9) * 0.14;
    fish.model.rotation.z = p.air >= 0 ? -Math.cos(p.air * Math.PI) * 0.75 : 0;   // nose up on the way up, down on the way back
  }));
}

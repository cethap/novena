// Props of the town, the fields, the desert camp and the stable. Each returns [outline, print] unless it says otherwise.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';
import { D, piece, arc } from './kit.js';

/** Adds lit panes to a drawn piece: glow(g) draws them in shape units (white = lit). */
export const lit = ([pts, paint], glow) => [pts, (P) => { paint(P); P.glow(glow); }];

/** A clay jar with a painted band; fat = its belly's half-width. */
function jarAt(g, ink, [x, fat, h], col) {
  g.fillStyle = ink(col); D.ell(g, x, h * 0.42, fat, h * 0.42); D.rect(g, x - fat * 0.45, h * 0.7, fat * 0.9, h * 0.3, 0.05);
  g.fillStyle = ink(P2.shade(col, -0.25)); D.rect(g, x - fat * 0.62, h * 0.94, fat * 1.24, h * 0.1, 0.04);
  g.fillStyle = ink(C.cream, 'print'); D.rect(g, x - fat * 0.9, h * 0.36, fat * 1.8, h * 0.07);
  g.fillStyle = ink(C.ink, 'print'); for (let k = -2; k <= 2; k++) D.ell(g, x + k * fat * 0.34, h * 0.24, 0.045, 0.045);
}
export const jars = () => piece((g, ink) => {
  jarAt(g, ink, [-0.75, 0.55, 1.5], C.terracotta); jarAt(g, ink, [0.6, 0.7, 1.9], C.terracottaDeep); jarAt(g, ink, [0, 0.42, 1.05], '#c98a52');
}, 3.2, 2.2, 'jars');
export const basket = (fruit = C.date) => piece((g, ink) => {
  g.fillStyle = ink('#b58a4a'); D.poly(g, [[-0.8, 0.9], [0.8, 0.9], [0.62, 0], [-0.62, 0]]);
  g.fillStyle = ink('#8a6230', 'print'); for (let k = 0; k < 4; k++) D.rect(g, -0.8, 0.12 + k * 0.2, 1.6, 0.06);
  g.fillStyle = ink(fruit); for (const [x, y] of [[-0.45, 0.95], [0, 1.08], [0.42, 0.96], [-0.2, 1.15], [0.22, 1.18]]) D.ell(g, x, y, 0.24, 0.22);
  g.fillStyle = ink('#9a7238'); D.rect(g, -0.86, 0.82, 1.72, 0.16, 0.06);
}, 2, 1.6, 'basket');

/** The town well: a stone ring, two posts, a beam with a rope and a bucket. */
export const well = () => piece((g, ink) => {
  g.fillStyle = ink(C.wood); D.rect(g, -1.15, 1.0, 0.26, 2.3); D.rect(g, 0.89, 1.0, 0.26, 2.3);
  g.fillStyle = ink(C.woodDeep); D.rect(g, -1.45, 3.1, 2.9, 0.34, 0.08);
  g.fillStyle = ink(C.cream); D.rect(g, -0.05, 1.9, 0.1, 1.25);
  g.fillStyle = ink(C.woodLight); D.poly(g, [[-0.3, 2.0], [0.3, 2.0], [0.24, 1.5], [-0.24, 1.5]]);
  g.fillStyle = ink(C.stone); D.rect(g, -1.5, 0, 3, 1.3, 0.2);
  g.fillStyle = ink(C.stoneDeep, 'print');
  for (let row = 0; row < 3; row++) for (let k = 0; k < 5; k++) D.rect(g, -1.42 + k * 0.58 + (row % 2) * 0.28, 0.08 + row * 0.4, 0.5, 0.3, 0.08);
  g.fillStyle = ink(P2.shade(C.stone, 0.25)); D.rect(g, -1.6, 1.2, 3.2, 0.24, 0.1);
}, 3.6, 3.6, 'well');

/** A run of low wall: block courses in three tones under a pale coping. */
export function wall(r, w = 6, h = 1.5, col = '#b4b8c6') {
  const seed = Math.floor(r() * 1e6), tones = [0.12, -0.04, -0.16].map((k) => P2.shade(col, k)), rows = 3, rh = (h * 0.92) / rows;
  return piece((g, ink) => {
    const rr = P2.rng(seed);                                   // the drawing runs twice: the same stones both times
    g.fillStyle = ink(P2.shade(col, -0.42)); D.rect(g, -w / 2, 0, w, h * 0.86, 0.18);
    for (let j = 0; j < rows; j++) {
      for (let x = -w / 2 + (j % 2) * 0.34; x < w / 2 - 0.36;) {
        const sw = Math.min(0.62 + rr() * 0.7, w / 2 - x);
        g.fillStyle = ink(tones[Math.floor(rr() * 3)]); D.rect(g, x + 0.05, j * rh + 0.06, sw - 0.1, rh - 0.08 + (j === rows - 1 ? rr() * 0.22 : 0), 0.15);
        x += sw;
      }
    }
  }, w + 0.3, h + 0.5, 'dry-stone wall');
}
/** The town gate: two adobe piers and an arch (cut through), a terracotta coping. Returns [pts, paint, holes]. */
export function gate() {
  const w = 5.2, h = 4.4, hole = [[-1.25, 0.18], [1.25, 0.18], ...arc([0, 2.1], [1.25, 1.25], [0, Math.PI], 14)];
  const paint = (P) => {
    P.gradient(C.adobeLight, C.adobeDeep, 0.5); P.felt(0.5);
    P.marks('brick', { color: P2.shade(C.adobe, -0.4), alpha: 0.35, size: 0.42, units: true });
    P.layer((g) => { g.fillStyle = C.terracotta; g.fillRect(-w / 2 - 0.1, h - 0.55, w + 0.2, 0.7); }, C.terracotta, { rim: 0.5 });
    P.layer(arc([0, 2.1], [1.62, 1.62], [0, Math.PI], 16).concat(arc([0, 2.1], [1.3, 1.3], [Math.PI, 0], 16)), C.plaster, { shadow: 0.7 });
  };
  return [P2.shape.rect(w, h), paint, [hole]];
}

/** A lantern on a post: an arm, a hanging lamp with a lit pane. */
export const lantern = (h = 3.6) => lit(piece((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.rect(g, -0.11, 0, 0.22, h); D.rect(g, -0.32, 0, 0.64, 0.16, 0.05); D.rect(g, -0.1, h - 0.2, 1.0, 0.18, 0.06);
  g.fillStyle = ink(C.ink); D.rect(g, 0.44, h - 1.15, 0.56, 0.95, 0.1); D.poly(g, [[0.36, h - 0.26], [0.72, h - 0.02], [1.08, h - 0.26]]);
  g.fillStyle = ink(C.window); D.rect(g, 0.52, h - 1.05, 0.4, 0.66, 0.06);
}, 2.6, h + 0.3, 'lantern'), (g) => g.fillRect(0.52, h - 1.05, 0.4, 0.66));

/** Outside stairs up a façade: a stepped card with a rail. */
export const stairs = (n = 5) => piece((g, ink) => {
  g.fillStyle = ink(C.adobeDeep);
  D.poly(g, [[0, 0], ...Array.from({ length: n }, (_, k) => [[k * 0.62, (k + 1) * 0.5], [(k + 1) * 0.62, (k + 1) * 0.5]]).flat(), [n * 0.62, 0]]);
  g.fillStyle = ink(C.adobeLight); for (let k = 0; k < n; k++) D.rect(g, k * 0.62, (k + 1) * 0.5 - 0.13, 0.64, 0.13);
}, n * 1.24 + 0.2, n * 0.5 + 0.2, 'stairs');

/** The campfire's base: crossed logs in a ring of stones. Flames are separate cards (flames()). */
export const logs = () => piece((g, ink) => {
  g.fillStyle = ink(C.stone); for (const x of [-1.1, -0.55, 0.55, 1.1]) D.ell(g, x, 0.22, 0.36, 0.24);
  g.fillStyle = ink(C.woodDeep); D.poly(g, [[-1.0, 0.2], [-0.8, 0.02], [0.9, 0.62], [0.74, 0.82]]);
  g.fillStyle = ink(C.wood); D.poly(g, [[1.0, 0.2], [0.8, 0.02], [-0.9, 0.62], [-0.74, 0.82]]);
  g.fillStyle = ink(C.ember); D.ell(g, 0, 0.42, 0.42, 0.2);
}, 3, 1, 'logs');
/** One flame card: an outer tongue, a hot core; lit. */
export const flame = (h = 1.6, bend = 0.2) => lit(piece((g, ink) => {
  g.fillStyle = ink(C.fire); P2.fillLeaf(g, 0, 0, h, Math.PI / 2 - bend, 0.3);
  g.fillStyle = ink(C.fireHot); P2.fillLeaf(g, 0.02, 0.06, h * 0.62, Math.PI / 2 - bend * 0.5, 0.26);
}, h * 0.9, h + 0.1, 'flame'), (g) => P2.fillLeaf(g, 0, 0, h * 0.9, Math.PI / 2 - bend, 0.26));

/** A tent: striped cloth panels, a dark door flap, a pole with a pennant. */
export const tent = (w, h, cols) => piece((g, ink) => {
  g.fillStyle = ink(cols[0]); D.poly(g, [[-w / 2, 0], [w / 2, 0], [0.1, h], [-0.1, h]]);
  g.fillStyle = ink(cols[1]);
  for (const k of [-0.34, -0.12, 0.12, 0.34]) D.poly(g, [[k * w - w * 0.045, 0], [k * w + w * 0.045, 0], [k * 0.12, h * 0.94]]);
  g.fillStyle = ink(C.ink); D.poly(g, [[-w * 0.13, 0], [w * 0.13, 0], [0, h * 0.5]]);
  g.fillStyle = ink(C.woodDeep); D.rect(g, -0.07, h - 0.1, 0.14, 0.8);
  g.fillStyle = ink(cols[2] || C.gold); D.poly(g, [[0, h + 0.7], [0.7, h + 0.5], [0, h + 0.3]]);
}, w + 0.2, h + 0.9, 'tent');

export const hayBale = () => piece((g, ink) => {
  g.fillStyle = ink(C.straw); D.rect(g, -1.1, 0, 2.2, 1.3, 0.22);
  g.fillStyle = ink(C.strawDeep, 'print'); for (let k = 0; k < 9; k++) D.rect(g, -1.0 + k * 0.23, 0.1 + (k % 3) * 0.1, 0.07, 0.9);
  g.fillStyle = ink(C.woodDeep); D.rect(g, -0.62, 0, 0.1, 1.3); D.rect(g, 0.52, 0, 0.1, 1.3);
  g.fillStyle = ink(C.goldPale); for (const [x, a] of [[-0.9, 2.2], [-0.2, 1.7], [0.7, 1.2]]) P2.fillLeaf(g, x, 1.2, 0.55, a, 0.1);
}, 2.6, 1.9, 'hay');
export const trough = () => piece((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.rect(g, -1.3, 0, 0.28, 0.7); D.rect(g, 1.02, 0, 0.28, 0.7);
  g.fillStyle = ink(C.wood); D.poly(g, [[-1.6, 1.15], [1.6, 1.15], [1.35, 0.4], [-1.35, 0.4]]);
  g.fillStyle = ink(C.water); D.rect(g, -1.48, 1.0, 2.96, 0.16, 0.05);
  g.fillStyle = ink(C.woodDeep, 'print'); D.rect(g, -1.42, 0.72, 2.84, 0.05);
}, 3.4, 1.3, 'trough');
/** A ladder: two rails and rungs, the gaps cut through. Returns [pts, paint, holes]. */
export function ladder(h = 4.6, n = 6) {
  const gap = (h - 0.3) / n, holes = Array.from({ length: n }, (_, k) => {
    const y0 = 0.22 + k * gap, y1 = y0 + gap - 0.2; return [[-0.34, y0], [0.34, y0], [0.34, y1], [-0.34, y1]];
  });
  const paint = (P) => { P.gradient(C.woodLight, C.wood, 0.5); P.marks('hatch', { color: C.woodDeep, alpha: 0.4, size: 0.08, angle: 1.5 }); };
  return [P2.shape.rect(1.1, h), paint, holes];
}
/** A cloud card: cream, two tones, no pattern (the angel's seat, the star's foot). */
export const cloud = (w = 4.4) => piece((g, ink) => {
  const puffs = [[-0.3, 0.17, 0.17], [-0.1, 0.27, 0.24], [0.14, 0.23, 0.2], [0.33, 0.15, 0.14]];
  g.fillStyle = ink(P2.shade(C.cloud, -0.16)); D.rect(g, -w * 0.46, 0, w * 0.92, w * 0.2, w * 0.1);
  for (const [x, y, rr] of puffs) D.ell(g, x * w, y * w, rr * w, rr * w * 0.86);
  g.fillStyle = ink(C.cloud); for (const [x, y, rr] of puffs) D.ell(g, x * w - 0.08, y * w + 0.1, rr * w * 0.8, rr * w * 0.66);
  g.fillStyle = ink(P2.shade(C.cloud, -0.3), 'print'); for (const x of [-0.24, 0.02, 0.26]) D.rect(g, x * w, w * 0.07, w * 0.12, 0.06, 0.03);
}, w + 0.3, w * 0.6, 'cloud');

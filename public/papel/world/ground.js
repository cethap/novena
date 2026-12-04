// The printed ground: one continuous night-slate sheet, four torn round regions (one per diorama, each in its own
// palette) and the winding sand path that joins them. Printed with the harness's ground tools; nothing here stands up.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';
import { SCENE, PATHS, OASIS, blob } from './map.js';

const FRINGE = 'rgba(236,228,214,0.5)';
const disc = (id, k, seed, shift = [0, 0]) => {
  const [x, z] = SCENE[id].at, r = SCENE[id].r * k;
  return blob({ x: x + shift[0], z: z + shift[1], rx: r, rz: r * 0.84 }, seed);
};
/** n seeded points inside a scene's disc (radius k x the scene's). */
function scatter(t, id, k, n) {
  const [cx, cz] = SCENE[id].at, R = SCENE[id].r * k, out = [];
  for (let i = 0; i < n; i++) { const a = t.rnd() * 6.283, r = Math.sqrt(t.rnd()) * R; out.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r * 0.84]); }
  return out;
}
/** A short stroke at (x, z): furrows, wind ripples, straw. `bow` bends it. */
function stroke(t, [x, z], { len, angle = 0, bow = 0, color, width = 0.1 }) {
  const { g, X, Z, ppu } = t, dx = Math.cos(angle) * len / 2, dz = Math.sin(angle) * len / 2;
  g.strokeStyle = color; g.lineWidth = width * ppu; g.lineCap = 'round';
  g.beginPath(); g.moveTo(X(x - dx), Z(z - dz)); g.quadraticCurveTo(X(x), Z(z - bow), X(x + dx), Z(z + dz)); g.stroke();
}
function dot(t, [x, z], r, color) {
  const { g, X, Z, ppu } = t;
  g.fillStyle = color; g.beginPath(); g.ellipse(X(x), Z(z), r * ppu * 1.25, r * ppu, t.rnd() * 3, 0, 7); g.fill();
}

/** Nazareth: a small hill of beaten earth under the night, with a paler yard in front of the house. */
function homeGround(t) {
  t.torn(disc('nazaret', 1.36, 51), C.hill, FRINGE);
  t.torn(disc('nazaret', 0.9, 52, [0, 1]), P2.rgba(C.violet, 0.3), 'rgba(0,0,0,0)');
  t.torn(disc('nazaret', 0.5, 53, [1, 3]), P2.rgba(C.hillLight, 0.6), 'rgba(0,0,0,0)');
  for (const p of scatter(t, 'nazaret', 1.1, 200)) dot(t, p, 0.14 + t.rnd() * 0.14, P2.rgba(t.rnd() < 0.5 ? C.slateLight : C.stone, 0.5));
}
function townGround(t) {
  t.torn(disc('belen', 1.3, 11), C.hill, FRINGE);
  t.torn(disc('belen', 0.86, 12, [1, -1]), P2.rgba(C.hillLight, 0.55), 'rgba(0,0,0,0)');
  for (const p of scatter(t, 'belen', 1.1, 260)) dot(t, p, 0.16 + t.rnd() * 0.14, P2.rgba(t.rnd() < 0.5 ? C.slateLight : C.slateDeep, 0.5));   // worn cobbles
}
function fieldGround(t) {
  t.torn(disc('pastores', 1.36, 21), C.olive, FRINGE);
  t.torn(disc('pastores', 0.7, 22, [-5, 3]), P2.rgba(C.oliveLight, 0.5), 'rgba(0,0,0,0)');
  t.torn(disc('pastores', 0.55, 23, [7, -4]), P2.rgba(C.oliveDeep, 0.5), 'rgba(0,0,0,0)');
  for (const p of scatter(t, 'pastores', 1.2, 420)) stroke(t, p, { len: 0.5 + t.rnd() * 0.5, angle: -1.3 + t.rnd() * 0.5, color: P2.rgba(t.rnd() < 0.6 ? C.oliveDeep : C.leafPale, 0.6), width: 0.09 });   // grass ticks
  for (const p of scatter(t, 'pastores', 1.15, 70)) dot(t, p, 0.14 + t.rnd() * 0.16, P2.rgba(C.stone, 0.7));
}
function desertGround(t) {
  t.torn(disc('reyes', 1.5, 31), C.violet, FRINGE);
  t.torn(disc('reyes', 1.16, 32, [2, 1]), C.ochre, 'rgba(246,226,180,0.45)');
  t.torn(disc('reyes', 0.72, 33, [-4, -2]), P2.rgba(C.ochreLight, 0.62), 'rgba(0,0,0,0)');
  for (const p of scatter(t, 'reyes', 1.1, 300)) stroke(t, p, { len: 1.2 + t.rnd() * 1.6, bow: 0.18, color: P2.rgba(t.rnd() < 0.7 ? C.ochreDeep : C.goldPale, 0.5), width: 0.08 });   // wind ripples
  const pond = blob({ ...OASIS }, 34, 36);
  t.water(pond, { colors: [C.water, C.waterDeep], rim: C.ochreLight, markColor: 'rgba(214,236,232,0.7)', density: 1.6 });
}
function stableGround(t) {
  t.torn(disc('pesebre', 1.42, 41), C.earth, FRINGE);
  t.torn(disc('pesebre', 0.8, 42, [0, 2]), P2.rgba(C.straw, 0.34), 'rgba(0,0,0,0)');
  for (const p of scatter(t, 'pesebre', 1.05, 380)) stroke(t, p, { len: 0.5 + t.rnd() * 0.6, angle: t.rnd() * 3.1, color: P2.rgba(t.rnd() < 0.6 ? C.straw : C.strawDeep, 0.7), width: 0.07 });   // trodden straw
}
/** The sand path: a torn pale strip, a worn centre, a darker fringe outside it and fine grit inside. */
function sandPath(t, line, half) {
  const wob = (u) => half * (1 + 0.14 * Math.sin(u * 40) + 0.08 * Math.sin(u * 91));
  t.torn(t.bandOf(line.pts, (u) => wob(u) + 0.34), P2.rgba(C.pathDeep, 0.45), 'rgba(0,0,0,0)');
  t.torn(t.bandOf(line.pts, wob), C.path, 'rgba(246,238,216,0.75)');
  t.line(line.pts, half * 0.7, P2.rgba(C.grit, 0.4));
  for (let i = 0; i < line.pts.length; i += 1) for (let k = 0; k < 5; k++) {
    const [x, z] = line.pts[i], p = [x + (t.rnd() - 0.5) * half * 1.7, z + (t.rnd() - 0.5) * half * 1.7];
    if (line.dist(p[0], p[1]) < half * 0.9) dot(t, p, 0.05 + t.rnd() * 0.06, P2.rgba(t.rnd() < 0.6 ? C.pathDeep : C.grit, 0.7));
  }
}
function nightMarks(t) {
  const { g } = t;
  t.drifts((x, y) => {                       // sparse ticks and pebbles gathered in drifts: the ground between dioramas
    g.strokeStyle = P2.rgba(t.rnd() < 0.5 ? C.slateDeep : C.slateLight, 0.7); g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (t.rnd() - 0.5) * 4, y - 4 - t.rnd() * 5); g.stroke();
  }, { n: 14000 });
}

export function printGround(H) {
  H.printGround((t) => {
    t.washes([C.slate, C.slate, C.slateDeep, C.slateLight, C.slateDeep]);
    nightMarks(t);
    homeGround(t); townGround(t); fieldGround(t); desertGround(t); stableGround(t);
    sandPath(t, PATHS.south, 1.15); sandPath(t, PATHS.east, 1.3); sandPath(t, PATHS.west, 1.2); sandPath(t, PATHS.main, 1.3);
  });
}

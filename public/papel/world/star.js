// The Star of Bethlehem and the angel: tall landmarks built as layered cards on thin wire stands (the craft of the
// reference: a paper moon on a stand), never a light in a sky. Both return a THREE.Group for one hinge.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';
import { D, piece } from './kit.js';
import { cloud } from './props.js';
import { makeFigure } from './figure.js';

/** An n-point star outline round (0, cy): long and short rays alternate. */
function starPts(cy, R, r, n = 8) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const a = Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? r : (i % 4 ? R * 0.62 : R);
    return [Math.cos(a) * k, cy + Math.sin(a) * k];
  });
}
const flat = (col, glow = false) => (P) => {
  P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.1), 0.5); P.felt(0.4);
  if (glow) P.glow((g) => { g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(P.box.x0, P.box.y0, P.box.w, P.box.h); });
};
/** The printed tail: a tapering sweep of three gold bands with punched dots, falling toward the stable. */
const tail = (cy, len) => piece((g, ink) => {
  for (const [w, col, dx] of [[1.5, C.goldDeep, 0], [1.0, C.gold, 0.1], [0.5, C.goldPale, 0.2]]) {
    g.fillStyle = ink(col); P2.fillLimb(g, dx, cy, -0.9 + dx, cy - len * 0.5, -1.7, cy - len, w, 0.12);
  }
  g.fillStyle = ink(C.cream, 'print'); for (let i = 1; i < 7; i++) { const [x, y] = P2.limbPoint(0.1, cy, -0.8, cy - len * 0.5, -1.7, cy - len, i / 7.5); D.ell(g, x, y, 0.07, 0.07); }
}, 4.4, cy + 1, 'star tail');

export const STAR_H = 8.6;     // the star's centre above the ground
/** The Star: a wire stand, a printed tail, three stacked 8-point layers (deep gold, gold, a pale lit core). */
export function star(K, seed = 900) {
  const g = new K.H.THREE.Group(), cy = STAR_H;
  const add = (p, z, name, o = {}) => { const c = K.card(p, seed + g.children.length, { name, ...o }); c.position.z = z; g.add(c); return c; };
  add(piece((gg, ink) => { gg.fillStyle = ink(C.wire); D.rect(gg, -0.07, 0, 0.14, cy - 1); D.ell(gg, 0, 0.1, 0.7, 0.12); }, 1.6, cy, 'wire'), -0.12, 'wire stand');
  add(tail(cy, 4.6), -0.06, 'tail');
  add([starPts(cy, 2.5, 0.95), flat(C.goldDeep)], 0, 'star back');
  add([starPts(cy, 1.9, 0.72), flat(C.gold, true)], 0.09, 'star mid');
  add([starPts(cy, 1.15, 0.5), flat(C.goldPale, true)], 0.18, 'star core');
  g.userData.height = cy + 2.6;
  return g;
}
/** A small star on a wire (the last scene's ring of stars): one layered card. */
export const smallStar = (h = 4, r = 0.7) => piece((g, ink) => {
  g.fillStyle = ink(C.wire); D.rect(g, -0.04, 0, 0.08, h - r * 0.4);
  g.fillStyle = ink(C.gold); D.poly(g, starPts(h, r, r * 0.42, 5)); g.fillStyle = ink(C.goldPale); D.poly(g, starPts(h, r * 0.56, r * 0.26, 5));
}, r * 2.4, h + r + 0.1, 'small star');

const wing = (side) => piece((g, ink) => {
  g.fillStyle = ink(C.cream); for (let i = 0; i < 5; i++) P2.fillLeaf(g, 0, 0.3 + i * 0.16, 1.9 - i * 0.2, (side > 0 ? 0.2 : Math.PI - 0.2) + side * i * 0.26, 0.2);
  g.fillStyle = ink(C.goldPale, 'print'); for (let i = 0; i < 4; i++) P2.fillLeaf(g, side * 0.2, 0.4 + i * 0.16, 1.1 - i * 0.14, (side > 0 ? 0.25 : Math.PI - 0.25) + side * i * 0.26, 0.07);
}, 4.2, 2.6, 'wing');
/** The angel: a wire stand, a cloud card, a robed figure with a halo, two wing cards on hinges (userData.wings). */
export function angel(K, seed = 950) {
  const g = new K.H.THREE.Group(), THREE = K.H.THREE, y0 = 4.4;
  const wire = K.card(piece((gg, ink) => { gg.fillStyle = ink(C.wire); D.rect(gg, -0.06, 0, 0.12, y0); D.ell(gg, 0, 0.1, 0.6, 0.11); }, 1.4, y0 + 0.2, 'wire'), seed, { name: 'wire stand' });
  wire.position.z = -0.2; g.add(wire);
  const cl = K.card(cloud(4.6), seed + 1, { name: 'cloud' }); cl.position.set(0, y0 - 0.5, 0.12); g.add(cl);
  const cl2 = K.card(cloud(3.2), seed + 2, { name: 'cloud back' }); cl2.position.set(0.6, y0 + 0.1, -0.3); g.add(cl2);
  const body = makeFigure(K, { robe: '#f1ead8', trim: C.gold, sash: C.gold, hem: C.goldPale, pattern: C.goldPale, skin: C.skin, hair: C.gold, hat: 'cap', hatCol: C.gold, hatTrim: C.goldPale,
    pose: 'open', robeH: 2.0, base: 1.5, feet: false, halo: 0.62, seed: seed + 5 });
  body.position.set(0, y0 + 0.5, -0.06); g.add(body);
  const wings = [-1, 1].map((sd, i) => {
    const hinge = new THREE.Group(); hinge.position.set(sd * 0.2, y0 + 1.7, -0.34); g.add(hinge);
    hinge.add(K.card(wing(sd), seed + 3 + i, { name: `wing ${i}` })); hinge.userData.side = sd;
    return hinge;
  });
  g.userData = { wings, height: y0 + 4.2 };
  return g;
}

// Plants and landforms of this world: olive trees, date palms, cypresses, thorn shrubs, grass tufts, agaves, rocks,
// and the nested sails that give hills and dunes their height. Each returns [outline, print].
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';
import { D, piece } from './kit.js';

/** A gnarled olive: a fat twisted trunk, a crown of overlapping grey-green lobes, pale leaves and dark olives. */
export const olive = (seed, tone = C.leaf) => piece((g, ink) => {
  const r = P2.rng(seed);
  g.fillStyle = ink(C.trunk);
  P2.fillLimb(g, 0, 0, 0.5, 1.6, -0.15, 3.3, 1.0, 0.55);
  P2.fillLimb(g, -0.1, 2.4, -1.0, 3.2, -1.5, 4.2, 0.45, 0.25);
  P2.fillLimb(g, 0, 2.6, 0.9, 3.3, 1.4, 4.4, 0.45, 0.25);
  for (const [x, y, rx, ry, k] of [[-1.5, 4.5, 1.5, 1.2, -0.14], [1.5, 4.6, 1.5, 1.25, -0.06], [0, 5.5, 1.9, 1.4, 0.04], [-0.7, 4.0, 1.2, 0.9, 0.1], [0.9, 3.9, 1.1, 0.85, 0.12]]) {
    g.fillStyle = ink(P2.shade(tone, k)); D.ell(g, x, y, rx, ry);
  }
  for (let i = 0; i < 22; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()), x = Math.cos(a) * 2.5 * d, y = 4.8 + Math.sin(a) * 1.6 * d;
    g.fillStyle = ink(i % 5 === 0 ? C.ink : i % 2 ? C.leafPale : C.oliveDeep, 'print');
    if (i % 5 === 0) D.ell(g, x, y, 0.1, 0.13); else P2.fillLeaf(g, x, y, 0.62, a, 0.3);
  }
}, 7.6, 7.9, 'olive');

/** A date palm: a leaning banded trunk, seven fat fronds in two greens and a straw accent, a cluster of dates. */
export const palm = (seed, lean = 0.5) => piece((g, ink) => {
  const r = P2.rng(seed), top = [lean, 6.6];
  g.fillStyle = ink(C.palmTrunk); P2.fillLimb(g, 0, 0, lean * 1.4, 3.2, top[0], top[1], 0.85, 0.55);
  g.fillStyle = ink(P2.shade(C.palmTrunk, -0.3), 'print');
  for (let k = 1; k < 9; k++) { const [x, y] = P2.limbPoint(0, 0, lean * 1.4, 3.2, top[0], top[1], k / 9); D.rect(g, x - 0.34, y, 0.68, 0.13, 0.05); }
  const fronds = [-0.5, 0.05, 0.6, 1.15, 1.9, 2.45, 3.05, 3.6].map((a, i) => [a + (r() - 0.5) * 0.2, 3.0 + r() * 0.7, i]);
  for (const [a, L, i] of fronds) { g.fillStyle = ink([C.palm, C.palmDeep, '#a9a65e'][i % 3]); P2.fillLeaf(g, top[0], top[1], L, a, 0.2); }
  g.fillStyle = ink(C.leafPale, 'print');
  for (const [a, L] of fronds) P2.fillLeaf(g, top[0], top[1], L * 0.86, a, 0.035);
  g.fillStyle = ink(C.date); for (const [dx, dy] of [[-0.25, -0.2], [0.2, -0.3], [0, -0.55], [0.35, 0.05]]) D.ell(g, top[0] + dx, top[1] + dy, 0.2, 0.22);
}, 10.4, 11, 'palm');

/** A cypress: a dark spindle on a short stub, pale needle dashes. */
export const cypress = (seed, h = 8) => piece((g, ink) => {
  const r = P2.rng(seed);
  g.fillStyle = ink(C.trunk); D.rect(g, -0.2, 0, 0.4, 1.1, 0.06);
  for (let k = 0; k < 4; k++) { g.fillStyle = ink(P2.shade(C.cypress, -0.1 + k * 0.07)); D.ell(g, (k % 2 ? 0.12 : -0.12), 0.9 + (h - 1.4) * (0.34 + k * 0.14), 1.05 - k * 0.2, (h - 1) * (0.34 - k * 0.05)); }
  g.fillStyle = ink(C.leafPale, 'print');
  for (let i = 0; i < 16; i++) P2.fillLeaf(g, (r() - 0.5) * 1.1, 1.4 + r() * (h - 3), 0.5, 1.2 + r() * 0.7, 0.2);
}, 2.6, h + 0.4, 'cypress');

/** An agave: a fan of fat tapered blades with pale edges. */
export const agave = (seed) => piece((g, ink) => {
  const r = P2.rng(seed);
  for (let i = 0; i < 7; i++) {
    const a = 0.35 + i * 0.4 + (r() - 0.5) * 0.15;
    g.fillStyle = ink(i % 2 ? '#5f8a7c' : '#7fa08a'); P2.fillLeaf(g, 0, 0.05, 1.9 + r() * 0.5, a, 0.2);
    g.fillStyle = ink(C.leafPale, 'print'); P2.fillLeaf(g, 0, 0.05, 1.5, a, 0.04);
  }
  g.fillStyle = ink('#5f8a7c'); D.ell(g, 0, 0.2, 0.75, 0.3);
}, 5.8, 3.1, 'agave');

const mound = (r, w, h, lobes) => P2.roughen(P2.shape.mound(r, { w, h, lobes, depth: lobes > 5 ? 0.2 : 0.1 }), r);

/** A thorn shrub: a two-tone body, an inner paler band, sprigs fanned from the foot with berries at their tips. */
export function shrub(r, col = C.oliveDeep, berry = C.terracotta) {
  const w = 3.6 + r() * 1.6, h = w * 0.5;
  const paint = (P) => {
    P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.16), 0.5); P.felt(0.5);
    P.layer(P2.shape.mound(P.r, { w: w * 0.7, h: h * 0.62, lobes: 5 }), P2.mix(col, C.leafPale, 0.4), { rim: 0.6 });
    P.layer((g) => { g.fillStyle = P2.shade(col, -0.3); for (let i = 0; i < 7; i++) P2.fillLeaf(g, (i - 3) * w * 0.05, 0.05, h * 0.8, 0.5 + i * 0.36, 0.1); }, P2.shade(col, -0.3));
    P.layer((g) => { g.fillStyle = berry; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc((i - 3) * w * 0.05 + Math.cos(0.5 + i * 0.36) * h * 0.8, 0.05 + Math.sin(0.5 + i * 0.36) * h * 0.8, 0.14, 0, 7); g.fill(); } }, berry, { shadow: 0.6 });
    P.innerShade(C.ink, { alpha: 0.3, blurPx: 8 });
  };
  return [mound(r, w, h, 7), paint];
}
/** A grass tuft: rounded blades in two greens. */
export function tuft(r, col = C.oliveLight) {
  const w = 2.4 + r() * 1.2, pts = P2.shape.mound(r, { w, h: w * 0.62, lobes: 7, depth: 0.42 });
  return [pts, (P) => { P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.2), 0.5); P.marks('tick', { color: P2.shade(col, -0.45), alpha: 0.6, size: 0.1, angle: 1.3 }); P.marks('tick', { color: C.leafPale, alpha: 0.5, size: 0.08, angle: 1.7, density: 0.5 }); }];
}
/** A rock: a lit face, a darker facet turned from the moon, speckle, a pale cap. */
export function rock(r, col = C.stone) {
  const w = 2.6 + r() * 2, h = w * (0.5 + r() * 0.2);
  const paint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, 0.14), P2.shade(col, -0.1), 0.5); P.felt(0.5);
    P.layer([[box.x0 + box.w * 0.5, box.y1 + 0.1], [box.x1 + 0.1, box.y0 - 0.1], [box.x0 + box.w * 0.36, box.y0 - 0.1]], P2.shade(col, -0.24), { lip: 0.7 });
    P.layer(P2.shape.mound(P.r, { w: w * 0.5, h: h * 0.3, lobes: 3 }).map(([x, y]) => [x - w * 0.12, y + h * 0.62]), P2.shade(col, 0.3), { shadow: 0.5 });
    P.marks('dot', { color: P2.shade(col, -0.5), alpha: 0.4, size: 0.04, density: 0.5 });
  };
  return [mound(r, w, h, 4), paint];
}

/** A sail: one of 3-5 nested parallel cards that make a hill or a dune (never a raised block of terrain). */
export function sail(r, { w, h, lean = 0.15 }) {
  const p = [[w / 2, 0]];
  for (let i = 1; i < 30; i++) {
    const t = i / 30, x = w / 2 - t * w, k = Math.min(1, Math.abs(x / (w / 2) - lean));
    p.push([x, h * (1 - Math.pow(k, 1.8)) * (0.94 + 0.06 * Math.sin(t * 11 + lean * 9))]);
  }
  p.push([-w / 2, 0]);
  return P2.roughen(p, r);
}
/** A sail's print: two tones, a pale crest band along the top, a darker foot, sparse marks of the place. */
export const paintSail = (col, { crest = C.cream, marks = 'wave', markCol = null } = {}) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.14), 0.45); P.felt(0.5);
  P.layer((g) => { g.fillStyle = P2.mix(col, crest, 0.42); g.beginPath(); g.ellipse(box.x0 + box.w * 0.5, box.y1 + box.h * 0.22, box.w * 0.6, box.h * 0.5, 0, 0, 7); g.fill(); }, P2.mix(col, crest, 0.42), { shadow: 0.5 });
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.2); g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h * 0.2 + 1); }, P2.shade(col, -0.2), { lip: 0.5 });
  P.marks(marks, { color: markCol || P2.shade(col, -0.4), alpha: 0.4, size: 0.5, units: true, density: 0.5 });
};
/** The layers of a nested landform at one spot: the back sail tallest and darkest, each nearer one lower and lighter. */
export function sails(r, { w, h, n = 4, col, ...o }) {
  return Array.from({ length: n }, (_, k) => ({
    pts: sail(r, { w: w * (1 - k * 0.1), h: h * (1 - k * 0.2), lean: (k % 2 ? 0.22 : -0.1) + (r() - 0.5) * 0.2 }),
    paint: paintSail(P2.shade(col, -0.2 + k * 0.13), o), d: k * 0.7, dx: (k - (n - 1) / 2) * w * 0.14,
  }));
}

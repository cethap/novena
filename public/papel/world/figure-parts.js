// The printed cards of a paper-model person: every part is a frontal print and a profile print (a T, never a cross),
// chunky toy proportions, a big round head (figure.js scales it) with a face a step lighter than the robe so it reads
// at night.
// A spec `s` describes one character: { robe, trim, sleeve, skin, hair, beard, hat, hatCol, hatTrim, cloak, ... }.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';
import { D, piece, arc } from './kit.js';

/** The robe's outline at height y: narrow at the chest, widening to the hem (arms hang beside the chest). */
const robePts = (s, k = 1) => { const b = s.base / 2 * k, h = s.robeH; return [[-b, 0.06], [b, 0.06], [0.46 * k, h * 0.5], [0.42 * k, h], [-0.42 * k, h], [-0.46 * k, h * 0.5]]; };

function robeOrnament(g, ink, s) {
  const h = s.robeH, b = s.base / 2;
  if (s.stripes) { g.fillStyle = ink(s.trim, 'print'); for (const k of [-0.6, -0.2, 0.2, 0.6]) D.poly(g, [[k * b - 0.06, 0.1], [k * b + 0.06, 0.1], [k * 0.42 + 0.05, h], [k * 0.42 - 0.05, h]]); }
  if (s.pattern) { g.fillStyle = ink(s.pattern, 'print'); for (let i = 0; i < 9; i++) D.ell(g, ((i % 3) - 1) * 0.3 * (1 + (2 - Math.floor(i / 3)) * 0.2), 0.42 + Math.floor(i / 3) * h * 0.2, 0.07, 0.07); }
  g.fillStyle = ink(s.hem || s.trim, 'print'); D.rect(g, -b, 0.08, 2 * b, 0.16);
}
export const robeFront = (s) => piece((g, ink) => {
  const h = s.robeH;
  if (s.feet !== false) { g.fillStyle = ink(C.woodDeep); D.ell(g, -0.24, 0.09, 0.2, 0.09); D.ell(g, 0.24, 0.09, 0.2, 0.09); }
  g.fillStyle = ink(s.robe); D.poly(g, robePts(s)); D.ell(g, 0, h - 0.04, 0.42, 0.16);
  robeOrnament(g, ink, s);
  g.fillStyle = ink(s.sash || s.trim); D.rect(g, -0.5, h * 0.5, 1.0, 0.16, 0.05);
  g.fillStyle = ink(s.collar || C.cream); D.poly(g, [[-0.26, h + 0.1], [0.26, h + 0.1], [0.08, h - 0.22], [-0.08, h - 0.22]]);
}, s.base + 0.3, s.robeH + 0.3, 'robe');
export const robeSide = (s) => piece((g, ink) => {
  g.fillStyle = ink(P2.shade(s.robe, -0.1)); D.poly(g, robePts(s, 0.62)); D.ell(g, 0, s.robeH - 0.04, 0.26, 0.14);
  g.fillStyle = ink(P2.shade(s.robe, -0.3), 'print'); D.rect(g, -0.03, 0.2, 0.06, s.robeH - 0.5);
  g.fillStyle = ink(s.sash || s.trim, 'print'); D.rect(g, -0.32, s.robeH * 0.5, 0.64, 0.16);
}, s.base * 0.62 + 0.2, s.robeH + 0.3, 'robe side');
/** The cloak: a wider card behind the body, its border and lining showing round the robe. */
export const cloak = (s) => piece((g, ink) => {
  const b = s.base / 2 + 0.26, h = s.robeH;
  g.fillStyle = ink(s.cloak); D.poly(g, [[-b, 0], [b, 0], [0.66, h + 0.08], [-0.66, h + 0.08]]);
  g.fillStyle = ink(s.cloakTrim || C.gold, 'print'); D.rect(g, -b, 0.02, 2 * b, 0.14);
  for (let i = 0; i < 12; i++) D.ell(g, ((i % 4) - 1.5) * b * 0.42, 0.5 + Math.floor(i / 4) * h * 0.28, 0.06, 0.06);
}, s.base + 0.9, s.robeH + 0.3, 'cloak');
export const arm = (s, tone = 0) => piece((g, ink) => {
  g.fillStyle = ink(P2.shade(s.sleeve || s.robe, tone - 0.05)); D.rect(g, -0.11, 0.15, 0.22, 0.78, 0.1);
  g.fillStyle = ink(s.trim); D.rect(g, -0.11, 0.14, 0.22, 0.1, 0.04);
  g.fillStyle = ink(s.skin); D.ell(g, 0, 0.09, 0.1, 0.09);
}, 0.4, 1.0, 'arm');

/** A curved stroke along an ellipse's arc, w thick (a smile, a shut eye). c: centre, r: radii, a: [from, to] in radians. */
export const stroke = (g, c, r, a, w = 0.036) => D.poly(g, [...arc(c, r, a, 8), ...arc(c, [r[0] - w, r[1] - w], [a[1], a[0]], 8)]);
const ARCH = [0.3, Math.PI - 0.3], BOWL = [Math.PI + 0.3, 2 * Math.PI - 0.3];
// The eyes sit low on the face, clear of every hat's brow: open (round), happy (two arches), asleep (two bowls).
const EYES = {
  open: (g, x) => D.ell(g, x, 0.4, 0.056, 0.068),
  happy: (g, x) => stroke(g, [x, 0.36], [0.09, 0.08], ARCH),
  asleep: (g, x) => stroke(g, [x, 0.44], [0.09, 0.075], BOWL),
};
// The beard's upper edge, right to left: up the cheeks as sideburns, a moustache dip under each cheek.
const BEARD_TOP = [[0.36, 0.46], [0.34, 0.3], [0.22, 0.24], [0.08, 0.275], [0, 0.26], [-0.08, 0.275], [-0.22, 0.24], [-0.34, 0.3], [-0.36, 0.46]];
/** A full beard round the jaw with the mouth showing in it; a long one hangs to a point. */
function beard(g, ink, s) {
  g.fillStyle = ink(s.beard); D.poly(g, [...arc([0, 0.42], [0.42, 0.42], [Math.PI, 2 * Math.PI], 12), ...BEARD_TOP]);
  if (s.beardLong) D.poly(g, [[-0.26, 0.12], [0.26, 0.12], [0, -0.1 - s.beardLong]]);
  g.fillStyle = ink(s.skin, 'print'); D.ell(g, 0, 0.185, 0.14, 0.075);
}
/** A face that reads from far: a round head, two eyes, rosy cheeks and a smile (a curl of hair for the Child). */
export const face = (s) => piece((g, ink) => {
  g.fillStyle = ink(s.skin); D.ell(g, 0, 0.42, 0.41, 0.4);
  if (s.beard) beard(g, ink, s);
  g.fillStyle = ink(s.hair || C.beard, 'print');
  if (s.curl) stroke(g, [0.03, 0.72], [0.09, 0.09], [-0.4, Math.PI + 0.5], 0.04); else if (!s.hat) D.rect(g, -0.32, 0.62, 0.64, 0.16, 0.08);
  g.fillStyle = ink(P2.mix(s.skin, C.crimson, 0.36), 'print'); D.ell(g, -0.26, 0.32, 0.08, 0.052); D.ell(g, 0.26, 0.32, 0.08, 0.052);
  const eye = EYES[s.eyes || (s.asleep ? 'asleep' : 'open')];
  g.fillStyle = ink(C.ink, 'print'); eye(g, -0.16); eye(g, 0.16);
  g.fillStyle = ink(P2.mix(C.crimson, C.ink, 0.35), 'print');                       // the smile: lower, in the beard's opening, on a bearded face
  stroke(g, [0, s.beard ? 0.225 : 0.31], s.beard ? [0.085, 0.075] : [0.1, 0.09], BOWL);
}, 0.9, 1.1 + (s.beardLong || 0) * 2, 'face');
export const headSide = (s) => piece((g, ink) => {
  g.fillStyle = ink(s.hatCol || s.hair || C.beard); D.ell(g, -0.1, 0.46, 0.3, 0.36);
  g.fillStyle = ink(P2.shade(s.skin, -0.06)); D.ell(g, 0.06, 0.42, 0.3, 0.36);
  if (s.beard) { g.fillStyle = ink(P2.shade(s.beard, -0.08)); D.poly(g, [[0.0, 0.34], [0.36, 0.3], [0.3, 0.02], [0.08, 0.06]]); }
  g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.24, 0.46, 0.035, 0.05);
}, 0.9, 0.9, 'head side');

// ---- headwear: one drawing per kind, used for the frontal card (k = 1) and the profile card (k < 1) --------------
const HATS = {
  /** A shepherd's headcloth: a cap, drapes to the shoulders, a cord. */
  scarf(g, ink, s, k) {
    g.fillStyle = ink(s.hatCol); D.poly(g, [[-0.46 * k, -0.52], [-0.44 * k, 0.3], ...arc([0, 0.3], [0.44 * k, 0.38], [Math.PI, 0], 10), [0.46 * k, -0.52], [0.3 * k, -0.4], [0.3 * k, 0.2], [-0.3 * k, 0.2], [-0.3 * k, -0.4]]);
    g.fillStyle = ink(s.hatTrim || C.ink); D.rect(g, -0.45 * k, 0.26, 0.9 * k, 0.1, 0.04);
  },
  /** A wound turban with a jewel and a plume. */
  turban(g, ink, s, k) {
    g.fillStyle = ink(s.hatCol); D.ell(g, 0, 0.36, 0.5 * k, 0.3); D.ell(g, 0, 0.56, 0.4 * k, 0.24);
    g.fillStyle = ink(P2.shade(s.hatCol, -0.25), 'print'); for (const y of [0.3, 0.46, 0.6]) D.rect(g, -0.4 * k, y, 0.8 * k, 0.045);
    g.fillStyle = ink(s.hatTrim || C.gold); D.ell(g, 0, 0.42, 0.11, 0.13); P2.fillLeaf(g, 0, 0.6, 0.5, 1.3, 0.2);
  },
  /** A crown: a gold band with five points and jewels, over a cloth cap. */
  crown(g, ink, s, k) {
    g.fillStyle = ink(s.hatCol); D.ell(g, 0, 0.3, 0.44 * k, 0.2);
    g.fillStyle = ink(C.gold); D.poly(g, [[-0.42 * k, 0.24], [0.42 * k, 0.24], [0.46 * k, 0.82], [0.24 * k, 0.56], [0, 0.9], [-0.24 * k, 0.56], [-0.46 * k, 0.82]]);
    g.fillStyle = ink(s.hatTrim || C.crimson, 'print'); for (const x of [-0.24, 0, 0.24]) D.ell(g, x * k, 0.38, 0.06, 0.07);
  },
  /** Mary's veil: a blue drape round the face with a white inner band. */
  veil(g, ink, s, k) {
    g.fillStyle = ink(s.hatCol); D.poly(g, [[-0.6 * k, -0.9], [-0.5 * k, 0.3], ...arc([0, 0.3], [0.5 * k, 0.42], [Math.PI, 0], 10), [0.6 * k, -0.9], [0.32 * k, -0.6], [0.32 * k, 0.24], [-0.32 * k, 0.24], [-0.32 * k, -0.6]]);
    g.fillStyle = ink(s.hatTrim || C.maryWhite); D.poly(g, [[-0.36 * k, 0.2], ...arc([0, 0.24], [0.36 * k, 0.3], [Math.PI, 0], 10), [0.36 * k, 0.2], [0.3 * k, 0.3], [-0.3 * k, 0.3]]);
  },
  /** A plain cap of hair with a headband (Joseph, the boy). */
  cap(g, ink, s, k) {
    g.fillStyle = ink(s.hatCol); D.poly(g, [[-0.42 * k, 0.16], [0.42 * k, 0.16], ...arc([0, 0.2], [0.42 * k, 0.4], [0, Math.PI], 10)]);
    g.fillStyle = ink(s.hatTrim || C.cream, 'print'); D.rect(g, -0.42 * k, 0.22, 0.84 * k, 0.08);
  },
};
/** Headwear card: base on y = 0 at the brow; drapes hang below it (the drawing is shifted up by 1 unit). */
export const hat = (s, k = 1) => piece((g, ink) => { g.translate(0, 1); HATS[s.hat](g, ink, s, k); }, 1.5, 2.1, s.hat);
/** A halo with a scalloped rim (sixteen scallops), a pale disc inside and a thin gold ring. */
export const halo = (r = 0.62) => piece((g, ink) => {
  const rim = Array.from({ length: 97 }, (_, i) => { const a = i * Math.PI / 48, k = r * (0.9 + 0.1 * Math.abs(Math.sin(a * 8))); return [Math.cos(a) * k, r + Math.sin(a) * k]; });
  g.fillStyle = ink(C.gold); D.poly(g, rim);
  g.fillStyle = ink(C.goldPale); D.ell(g, 0, r, r * 0.76, r * 0.76);
  g.fillStyle = ink(C.gold, 'print'); stroke(g, [0, r], [r * 0.66, r * 0.66], [0, 2 * Math.PI], r * 0.07);
}, r * 2.2, r * 2.2, 'halo');

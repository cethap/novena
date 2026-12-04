// The cast: who each paper model is. Shepherds in striped robes with crooks, a boy carrying a lamb, the three kings
// with their gifts, Mary kneeling, Joseph with his staff, the Child in the crib.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';
import { D, piece } from './kit.js';
import { makeFigure, FINE } from './figure.js';
import { halo, face } from './figure-parts.js';

const crook = (h = 3.3) => piece((g, ink) => {
  g.fillStyle = ink(C.woodLight); D.rect(g, -0.06, 0, 0.12, h - 0.3, 0.05);
  P2.fillLimb(g, 0, h - 0.4, 0.05, h + 0.1, 0.34, h - 0.06, 0.12, 0.1); P2.fillLimb(g, 0.34, h - 0.06, 0.5, h - 0.3, 0.36, h - 0.44, 0.1, 0.08);
}, 1.2, h + 0.3, 'crook');
const staff = (h = 3.1) => piece((g, ink) => { g.fillStyle = ink(C.woodDeep); D.rect(g, -0.07, 0, 0.14, h, 0.06); g.fillStyle = ink(C.woodLight); D.ell(g, 0, h, 0.12, 0.12); }, 0.4, h + 0.2, 'staff');
const lamb = () => piece((g, ink) => {
  g.fillStyle = ink(C.cream); D.ell(g, 0, 0.3, 0.44, 0.27); D.ell(g, -0.34, 0.5, 0.2, 0.18);
  g.fillStyle = ink(C.sheepShade); D.ell(g, -0.46, 0.46, 0.13, 0.11); D.rect(g, 0.1, 0, 0.1, 0.2, 0.04); D.rect(g, 0.26, 0, 0.1, 0.2, 0.04);
  g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.42, 0.52, 0.03, 0.035);
}, 1.1, 0.8, 'lamb');
/** The gifts. Each sits in the king's hands (hung from an arm pivot). */
const GIFTS = {
  gold: () => piece((g, ink) => {
    g.fillStyle = ink(C.goldDeep); D.rect(g, -0.3, 0, 0.6, 0.34, 0.05);
    g.fillStyle = ink(C.gold); D.poly(g, [[-0.32, 0.3], [0.32, 0.3], [0.24, 0.52], [-0.24, 0.52]]);
    g.fillStyle = ink(C.goldPale, 'print'); D.rect(g, -0.05, 0.1, 0.1, 0.3); D.rect(g, -0.3, 0.26, 0.6, 0.06);
  }, 0.8, 0.6, 'gold chest'),
  incense: () => piece((g, ink) => {
    g.fillStyle = ink(C.cream); P2.fillLimb(g, 0, 0.5, 0.26, 0.8, -0.04, 1.1, 0.12, 0.09); P2.fillLimb(g, -0.04, 1.1, -0.26, 1.34, 0.06, 1.56, 0.09, 0.05);
    g.fillStyle = ink(C.goldDeep); D.rect(g, -0.1, 0, 0.2, 0.2); D.ell(g, 0, 0.36, 0.24, 0.2);
    g.fillStyle = ink(C.gold); D.poly(g, [[-0.2, 0.46], [0.2, 0.46], [0, 0.7]]);
    g.fillStyle = ink(C.ink, 'print'); for (const x of [-0.1, 0, 0.1]) D.ell(g, x, 0.36, 0.03, 0.04);
  }, 0.8, 1.7, 'incense burner'),
  myrrh: () => piece((g, ink) => {
    g.fillStyle = ink(C.royal); D.ell(g, 0, 0.26, 0.24, 0.26); D.rect(g, -0.1, 0.44, 0.2, 0.2, 0.03);
    g.fillStyle = ink(C.gold); D.rect(g, -0.14, 0.6, 0.28, 0.08, 0.03); D.ell(g, 0, 0.74, 0.08, 0.08);
    g.fillStyle = ink(C.goldPale, 'print'); D.rect(g, -0.22, 0.22, 0.44, 0.06);
  }, 0.6, 0.9, 'myrrh jar'),
};
const inHands = (p, name) => ({ piece: p, name, at: [0.32, -0.98, 0.14], hand: 0 });

const SHEPHERDS = [
  { robe: '#b9583a', trim: C.cream, stripes: true, sash: C.woodDeep, hat: 'scarf', hatCol: C.cream, hatTrim: C.crimson, skin: C.skin, beard: C.beard, pose: 'point' },
  { robe: '#4f6f8a', trim: C.goldPale, stripes: true, sash: C.terracotta, hat: 'scarf', hatCol: '#d8a05a', hatTrim: C.ink, skin: C.skinDark, beard: C.beardGrey, beardLong: 0.12, pose: 'staff' },
  { robe: '#7a8a52', trim: C.cream, stripes: true, sash: C.crimson, hat: 'scarf', hatCol: '#c9d2d8', hatTrim: C.royal, skin: C.skin, pose: 'open' },
];
/** Shepherd i (0..2): a striped robe, a headcloth, a crook beside him. */
export function shepherd(K, i, seed) {
  const s = SHEPHERDS[i], props = [{ piece: crook(3.2 + i * 0.15), name: 'crook', at: [0.86, 0, 0.1] }];
  return makeFigure(K, { ...s, seed, props });
}
/** The boy: smaller, a short tunic, a lamb in his arms. */
export function boy(K, seed) {
  const m = makeFigure(K, { robe: '#d8a05a', trim: C.crimson, stripes: true, sash: C.woodDeep, hat: 'cap', hatCol: C.beard, hatTrim: C.cream, skin: C.skin, pose: 'hold',
    robeH: 1.7, base: 1.05, seed, props: [inHands(lamb(), 'lamb')] });
  m.scale.setScalar(0.82); return m;
}

const KINGS = {
  melchor: { robe: C.crimson, trim: C.gold, pattern: C.goldPale, cloak: '#f1ead8', cloakTrim: C.gold, hat: 'crown', hatCol: C.crimson, hatTrim: C.emerald, skin: C.skin, beard: C.beardGrey, beardLong: 0.3, gift: 'gold' },
  gaspar: { robe: C.emerald, trim: C.goldPale, pattern: C.gold, cloak: '#d8a03a', cloakTrim: C.crimson, hat: 'turban', hatCol: '#f1ead8', hatTrim: C.crimson, skin: C.skinDark, beard: C.beard, gift: 'incense' },
  baltasar: { robe: C.royal, trim: C.gold, pattern: C.goldPale, cloak: '#8a3a8a', cloakTrim: C.gold, hat: 'crown', hatCol: C.royal, hatTrim: C.crimson, skin: C.skinDeep, beard: C.ink, gift: 'myrrh' },
};
/** A king seated on his mount (a short robe, no feet), the gift in his hands. */
export function king(K, name, seed) {
  const s = KINGS[name];
  return makeFigure(K, { ...s, seed, pose: 'hold', robeH: 1.7, base: 1.5, feet: false, props: [inHands(GIFTS[s.gift](), s.gift)] });
}
export const mary = (K, seed) => makeFigure(K, { robe: C.maryBlue, trim: C.maryWhite, sash: C.maryWhite, hem: C.goldPale, collar: C.maryWhite, hat: 'veil', hatCol: C.maryBlue, hatTrim: C.maryWhite,
  skin: C.skin, eyes: 'happy', pose: 'pray', robeH: 1.6, base: 1.9, feet: false, halo: 0.6, seed });
const JOSEPH = { robe: C.joseph, trim: C.cream, stripes: true, sash: C.josephBrown, cloak: C.josephBrown, cloakTrim: C.goldPale, hat: 'cap', hatCol: C.beard, hatTrim: C.josephBrown,
  skin: C.skin, beard: C.beard, halo: 0.6 };
export const joseph = (K, seed) => makeFigure(K, { ...JOSEPH, pose: 'staff', seed, props: [{ piece: staff(), name: 'staff', at: [0.84, 0, 0.12] }] });

/** The innkeeper of Bethlehem: at his door, a hand raised to the travellers, no room left (he shakes his head: actors.js). */
export const innkeeper = (K, seed) => makeFigure(K, { robe: '#6b4f7a', trim: C.goldPale, stripes: true, sash: C.terracotta, hat: 'cap', hatCol: C.crimson, hatTrim: C.goldPale,
  skin: C.skinDark, beard: C.beardGrey, pose: 'refuse', seed });
// The bed of Joseph's dream, seen from above: a wooden frame with a linen sheet and a pillow, a blanket, a headboard.
const BED_LONG = 4.6, BED_SLOPE = 0.3;           // its length, and how far its head is raised (rad)
const bedSheet = () => piece((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.rect(g, -1.5, 0, 3.0, BED_LONG, 0.12);
  g.fillStyle = ink(C.cream); D.rect(g, -1.32, 0.16, 2.64, BED_LONG - 0.32, 0.1);
  g.fillStyle = ink(C.maryWhite); D.ell(g, 0, 3.55, 1.08, 0.62);                 // the pillow
}, 3.0, BED_LONG, 'bed');
const blanket = () => piece((g, ink) => {
  g.fillStyle = ink(C.crimson); D.rect(g, -1.4, 0, 2.8, 2.3, 0.12);
  g.fillStyle = ink(C.goldPale, 'print'); for (const y of [0.4, 0.92, 1.44]) D.rect(g, -1.4, y, 2.8, 0.12);
  g.fillStyle = ink(C.cream); D.rect(g, -1.4, 1.94, 2.8, 0.36, 0.1);             // the sheet turned over its edge
}, 2.8, 2.3, 'blanket');
const headboard = () => piece((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.poly(g, [[-1.6, 0], [1.6, 0], [1.6, 1.75], [1.0, 2.2], [-1.0, 2.2], [-1.6, 1.75]]);
  g.fillStyle = ink(C.woodLight); D.poly(g, [[-1.3, 0.25], [1.3, 0.25], [1.3, 1.62], [0.85, 1.94], [-0.85, 1.94], [-1.3, 1.62]]);
}, 3.2, 2.2, 'headboard');
/**
 * Joseph asleep (his dream): the same paper Joseph as in the stable, eyes closed, hands on his chest, lying on his
 * back in a bed whose head is a little raised, so the lens, which looks down, sees him whole. The bed's foot is the
 * node's hinge line.
 */
export function sleeper(K, seed) {
  const T = K.H.THREE, bed = new T.Group(), lying = new T.Group();
  const man = makeFigure(K, { ...JOSEPH, pose: 'pray', asleep: true, seed });
  const sheet = K.card(bedSheet(), seed + 60, { name: 'bed' }), cover = K.card(blanket(), seed + 61, { name: 'blanket' });
  const board = K.card(headboard(), seed + 62, { name: 'headboard' });
  sheet.position.z = -0.4; man.position.y = 0.55; cover.position.set(0, 0.1, 0.5);
  lying.add(sheet, man, cover); lying.position.y = 0.45; lying.rotation.x = BED_SLOPE - Math.PI / 2;
  board.position.z = -BED_LONG * Math.cos(BED_SLOPE) - 0.06;
  bed.add(lying, board);
  return bed;
}

/** A side of the crib: a board on X legs. The front has straw printed on it; the back has straw standing above it. */
const cribSide = (tone, front) => piece((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.poly(g, [[-1.0, 0], [-0.74, 0], [0.95, 0.9], [0.69, 0.9]]); D.poly(g, [[1.0, 0], [0.74, 0], [-0.95, 0.9], [-0.69, 0.9]]);
  g.fillStyle = ink(P2.shade(C.wood, tone)); D.rect(g, -1.3, 0.62, 2.6, 0.64, 0.12);
  g.fillStyle = ink(C.woodDeep, 'print'); D.rect(g, -1.2, 1.12, 2.4, 0.045);
  g.fillStyle = front ? ink(C.straw, 'print') : ink(C.straw);
  for (let i = 0; i < 12; i++) P2.fillLeaf(g, -1.1 + i * 0.2, front ? 0.68 : 1.2, front ? 0.42 : 0.62, 1.57 + ((i % 3) - 1) * 0.42, front ? 0.24 : 0.16);
}, 3.0, 2.0, 'crib');
/** The Child's swaddling: a cream bundle with three gold bands. */
const swaddling = () => piece((g, ink) => {
  g.fillStyle = ink(C.maryWhite); D.ell(g, 0, 0.4, 0.86, 0.37);
  g.fillStyle = ink(C.gold, 'print');
  for (const x of [-0.3, 0.1, 0.48]) { const h = 0.37 * Math.sqrt(1 - (x / 0.86) ** 2) - 0.03; D.poly(g, [[x - 0.05, 0.4 - h], [x + 0.03, 0.4 - h], [x + 0.09, 0.4 + h], [x + 0.01, 0.4 + h]]); }
}, 1.8, 0.8, 'swaddling');
/** The Child, leaning back on the straw so he faces the lens: a scalloped halo, the bundle, a sleeping face with a curl. */
function child(K, seed) {
  const g = new K.H.THREE.Group(), glow = K.card(halo(0.62), seed, { name: 'halo', ...FINE });
  const body = K.card(swaddling(), seed + 1, { name: 'swaddling', ...FINE }), head = K.card(face({ skin: C.skin, asleep: true, curl: true }), seed + 2, { name: 'face', ...FINE });
  glow.position.set(-0.72, -0.14, -0.1); glow.scale.setScalar(1.08);
  body.position.set(0.42, 0, 0); head.position.set(-0.72, 0, 0.08); head.scale.setScalar(1.25);
  g.add(glow, body, head); g.rotation.x = -0.4;
  return g;
}
/** The crib: a wooden X-leg manger full of straw (a front card, a back card) and the Child on it. */
export function crib(K, seed) {
  const g = new K.H.THREE.Group(), back = K.card(cribSide(-0.16, false), seed, { name: 'crib back' }), front = K.card(cribSide(0.06, true), seed + 3, { name: 'crib front', ...FINE });
  const baby = child(K, seed + 4);
  back.position.z = -0.5; front.position.z = 0.34; baby.position.set(0, 1.16, 0.04);
  g.add(back, baby, front);
  g.userData.height = 2.6;
  return g;
}

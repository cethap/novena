// Animals as small layered paper models: a profile body card (they face local -x), a head card on a neck pivot a
// hair in front of it, a frontal chest card slotted across (so no view is ever a knife edge), and for the animals
// that walk, four leg cards on hip pivots.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';
import { D, piece } from './kit.js';

const PROFILE = -Math.PI / 2;

/** Assemble a model. o: { body, head: [piece, x, y], front: [piece, x], legs: [[x, y, len], ...], legCol, seed }. */
function model(K, o) {
  const g = new K.H.THREE.Group(), THREE = K.H.THREE, legs = [];
  for (const [i, [x, y, len]] of (o.legs || []).entries()) {
    const hip = new THREE.Group(); hip.position.set(x, y, i % 2 ? -0.09 : 0.09); g.add(hip);
    const c = K.card(leg(len, o.legCol, o.hoof), o.seed + 40 + i, { name: `leg ${i}` }); c.position.y = -len; hip.add(c);
    legs.push(hip);
  }
  g.add(K.card(o.body, o.seed, { name: 'body' }));
  const neck = new THREE.Group(); neck.position.set(o.head[1], o.head[2], 0.07); g.add(neck);
  neck.add(K.card(o.head[0], o.seed + 1, { name: 'head' })); neck.scale.setScalar(o.headScale || 1);
  if (o.front) { const f = K.card(o.front[0], o.seed + 2, { name: 'front' }); f.position.x = o.front[1]; f.rotation.y = PROFILE; g.add(f); }
  g.userData = { neck, legs, mounts: o.mounts || [] };
  return g;
}
const leg = (len, col, hoof = C.ink) => piece((g, ink) => {
  g.fillStyle = ink(col); D.poly(g, [[-0.22, len + 0.06], [0.22, len + 0.06], [0.13, 0.1], [-0.13, 0.1]]);
  g.fillStyle = ink(hoof); D.rect(g, -0.2, 0, 0.4, 0.2, 0.07);
}, 0.7, len + 0.2, 'leg');

/** Sheep, five variants (v 0..4): size, wool tone, a black-faced one, a lamb. */
const SHEEP = [[1, C.sheep, C.sheepShade], [0.9, '#e6dcc4', C.ink], [1.1, C.cream, C.sheepShade], [0.62, C.cream, C.sheepShade], [0.95, '#d8cdb4', '#8a7860']];
export function sheep(K, v, seed) {
  const [k, wool, face] = SHEEP[v % SHEEP.length];
  const body = piece((g, ink) => {
    g.fillStyle = ink(C.ink); for (const x of [-0.55, -0.3, 0.35, 0.6]) D.rect(g, x * k - 0.07, 0, 0.14, 0.6 * k, 0.04);
    g.fillStyle = ink(wool); for (const [x, y, r] of [[-0.5, 0.9, 0.46], [0, 1.0, 0.56], [0.5, 0.9, 0.46], [-0.25, 0.7, 0.4], [0.3, 0.7, 0.42], [0.8, 0.85, 0.2]]) D.ell(g, x * k, y * k, r * k, r * k * 0.86);
    g.fillStyle = ink(P2.shade(wool, -0.14), 'print'); for (const [x, y] of [[-0.4, 0.8], [0.1, 0.95], [0.45, 0.72], [-0.1, 0.62]]) D.ell(g, x * k, y * k, 0.13 * k, 0.07 * k);
  }, 2.2 * k, 1.7 * k, 'sheep');
  const head = piece((g, ink) => {
    g.fillStyle = ink(wool); D.ell(g, 0.1 * k, 0.12 * k, 0.26 * k, 0.24 * k);
    g.fillStyle = ink(face); D.ell(g, -0.16 * k, 0, 0.26 * k, 0.2 * k); D.ell(g, 0.08 * k, 0.16 * k, 0.16 * k, 0.07 * k, 0.5);
    g.fillStyle = ink(face === C.ink ? C.cream : C.ink, 'print'); D.ell(g, -0.2 * k, 0.05 * k, 0.04 * k, 0.045 * k);
  }, 0.9 * k, 0.7 * k, 'sheep head');
  const front = piece((g, ink) => { g.fillStyle = ink(P2.shade(wool, -0.06)); D.ell(g, 0, 0.9 * k, 0.4 * k, 0.5 * k); g.fillStyle = ink(C.ink); D.rect(g, -0.26 * k, 0, 0.12 * k, 0.6 * k); D.rect(g, 0.14 * k, 0, 0.12 * k, 0.6 * k); }, 0.9 * k, 1.5 * k, 'sheep front');
  const m = model(K, { body, head: [head, -0.86 * k, 1.05 * k], front: [front, -0.2 * k], seed });
  m.userData.height = 1.6 * k;
  return m;
}

export function dog(K, seed) {
  const col = '#c9a070', body = piece((g, ink) => {
    g.fillStyle = ink(col); D.ell(g, 0, 0.72, 0.72, 0.3); for (const x of [-0.5, -0.32, 0.36, 0.54]) D.rect(g, x - 0.07, 0, 0.14, 0.62, 0.05);
    P2.fillLimb(g, 0.66, 0.8, 1.0, 1.2, 0.86, 1.42, 0.18, 0.1);
    g.fillStyle = ink(C.cream, 'print'); D.ell(g, -0.4, 0.62, 0.22, 0.14);
  }, 2.1, 1.5, 'dog');
  const head = piece((g, ink) => {
    g.fillStyle = ink(col); D.ell(g, 0, 0.1, 0.27, 0.24); D.poly(g, [[-0.5, -0.02], [-0.1, 0.16], [-0.1, -0.12], [-0.46, -0.14]]);
    g.fillStyle = ink(C.beard); D.poly(g, [[0.04, 0.26], [0.26, 0.42], [0.2, 0.08]]);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.06, 0.14, 0.04, 0.045); D.ell(g, -0.48, -0.06, 0.05, 0.05);
  }, 0.9, 0.7, 'dog head');
  const m = model(K, { body, head: [head, -0.74, 0.98], seed }); m.userData.height = 1.4; return m;
}

/** A lying beast for the stable (ox or donkey): legs folded under, a big head turned to the crib. */
export function lying(K, kind, seed) {
  const ox = kind === 'ox', col = ox ? C.ox : C.donkey, pale = ox ? '#e8d8c0' : '#d8d2cc';
  const body = piece((g, ink) => {
    g.fillStyle = ink(col); D.ell(g, 0, 0.72, 1.5, 0.72); D.ell(g, -1.1, 0.9, 0.6, 0.6);
    g.fillStyle = ink(P2.shade(col, -0.22)); D.ell(g, -0.6, 0.2, 0.62, 0.2); D.ell(g, 0.8, 0.2, 0.62, 0.2);
    g.fillStyle = ink(pale, 'print'); D.ell(g, 0.2, 0.5, 0.7, 0.24);
    g.fillStyle = ink(P2.shade(col, -0.3)); P2.fillLimb(g, 1.4, 0.9, 1.8, 0.9, 1.72, 0.4, 0.14, 0.1);
  }, 3.8, 1.6, kind);
  const head = piece((g, ink) => {
    g.fillStyle = ink(col); D.ell(g, 0, 0.1, 0.5, 0.48); D.ell(g, -0.42, -0.14, 0.42, 0.32);
    g.fillStyle = ink(pale); D.ell(g, -0.6, -0.18, 0.26, 0.22);
    if (ox) { g.fillStyle = ink(C.cream); P2.fillLimb(g, 0.2, 0.5, 0.5, 0.9, 0.22, 1.06, 0.18, 0.06); P2.fillLimb(g, -0.18, 0.52, -0.5, 0.92, -0.2, 1.08, 0.18, 0.06); }
    else { g.fillStyle = ink(col); P2.fillLeaf(g, 0.16, 0.44, 0.9, 1.25, 0.24); P2.fillLeaf(g, -0.12, 0.46, 0.9, 1.75, 0.24); g.fillStyle = ink(C.beard, 'print'); D.rect(g, -0.1, 0.5, 0.5, 0.1, 0.04); }
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.12, 0.16, 0.06, 0.07); D.ell(g, -0.7, -0.2, 0.04, 0.05);
  }, 1.9, 1.8, `${kind} head`);
  const front = piece((g, ink) => { g.fillStyle = ink(P2.shade(col, -0.1)); D.ell(g, 0, 0.7, 0.72, 0.7); }, 1.5, 1.5, `${kind} front`);
  const m = model(K, { body, head: [head, -1.5, 1.3], front: [front, -0.3], seed }); m.userData.height = 2.2; return m;
}

/** The drawn body of a tall mount: barrel, neck, tail, a patterned saddle blanket with tassels. */
function mountBody(s) {
  return piece((g, ink) => {
    g.fillStyle = ink(s.col); D.ell(g, 0, s.back - 0.55, 1.5, 0.62);
    for (const [x, h] of s.humps) D.ell(g, x, s.back + h * 0.3, 0.5, h);
    P2.fillLimb(g, -1.2, s.back - 0.4, -1.8, s.back + 0.1, -1.7, s.neckTop, 0.9, 0.5);
    g.fillStyle = ink(P2.shade(s.col, -0.3)); P2.fillLimb(g, 1.42, s.back - 0.4, 1.9, s.back - 0.6, 1.74, s.back - 1.5, 0.2, 0.12);
    g.fillStyle = ink(s.blanket); D.poly(g, [[-0.66, s.back + 0.12], [0.66, s.back + 0.12], [0.74, s.back - 0.7], [-0.74, s.back - 0.7]]);
    g.fillStyle = ink(s.blanketTrim, 'print'); D.rect(g, -0.72, s.back - 0.64, 1.44, 0.14);
    for (let i = 0; i < 6; i++) D.ell(g, -0.4 + (i % 3) * 0.4, s.back - 0.1 - Math.floor(i / 3) * 0.26, 0.08, 0.08);
    g.fillStyle = ink(s.blanketTrim); for (let i = 0; i < 4; i++) D.rect(g, -0.62 + i * 0.38, s.back - 0.92, 0.12, 0.26, 0.04);
  }, 4.4, s.neckTop + 0.6, s.name);
}
function mountHead(s) {
  return piece((g, ink) => {
    g.fillStyle = ink(s.col); D.ell(g, 0, 0, 0.36, 0.3); D.ell(g, -0.4, -0.1, 0.36, 0.22);
    P2.fillLeaf(g, 0.16, 0.2, 0.36, 1.2, 0.3);
    if (s.mane) { g.fillStyle = ink(s.mane); P2.fillLimb(g, 0.26, 0.2, 0.5, -0.2, 0.42, -0.9, 0.3, 0.16); }
    g.fillStyle = ink(s.blanketTrim, 'print'); D.rect(g, -0.3, -0.26, 0.08, 0.46); D.rect(g, -0.3, 0.14, 0.52, 0.07);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.06, 0.06, 0.05, 0.06); D.ell(g, -0.66, -0.12, 0.035, 0.04);
  }, 1.5, 1.4, `${s.name} head`);
}
const MOUNTS = {
  camel: { name: 'camel', col: C.camel, back: 3.3, neckTop: 4.4, humps: [[0.0, 0.62]], legLen: 2.3, legCol: C.camelDeep, hoof: C.camelDeep },
  horse: { name: 'horse', col: C.horse, back: 2.7, neckTop: 3.7, humps: [], legLen: 1.9, legCol: '#d8cdb8', hoof: C.ink, mane: C.horseMane },
  donkey: { name: 'donkey', col: C.donkey, back: 2.3, neckTop: 3.1, humps: [], legLen: 1.6, legCol: '#77726e', hoof: C.ink, mane: C.ink },
};
/** A camel or a horse with a saddle blanket; userData.seat = [x, y] where the rider sits. */
export function mount(K, kind, { blanket, blanketTrim, seed }) {
  const s = { ...MOUNTS[kind], blanket, blanketTrim }, hipY = s.back - 0.8;
  const front = piece((g, ink) => { g.fillStyle = ink(P2.shade(s.col, -0.1)); D.ell(g, 0, s.back - 0.55, 0.52, 0.62); }, 1.1, s.back + 0.2, `${kind} front`);
  const m = model(K, { body: mountBody(s), head: [mountHead(s), -1.72, s.neckTop], headScale: 1.5, front: [front, -0.5], seed,
    legs: [[-1.0, hipY, s.legLen], [-0.72, hipY, s.legLen], [0.86, hipY, s.legLen], [1.14, hipY, s.legLen]], legCol: s.legCol, hoof: s.hoof });
  m.userData.seat = [0.05, s.back + (kind === 'camel' ? 0.5 : 0.06)]; m.userData.height = s.neckTop + 2.6;
  return m;
}

/** A rooster (or, with dove: true, a plain white bird) for the stable's ridge and the stands of the last scene. */
export const bird = (dove = false) => piece((g, ink) => {
  const body = dove ? C.cream : '#c8643a';
  g.fillStyle = ink(dove ? '#d8d2c6' : C.emerald); P2.fillLeaf(g, 0.2, 0.42, 0.72, 0.5, 0.4); if (!dove) P2.fillLeaf(g, 0.22, 0.4, 0.66, 1.0, 0.3);
  g.fillStyle = ink(body); D.ell(g, 0, 0.42, 0.34, 0.26); D.ell(g, -0.26, 0.72, 0.17, 0.17);
  g.fillStyle = ink(dove ? C.gold : C.crimson); if (!dove) D.ell(g, -0.26, 0.92, 0.12, 0.09); D.poly(g, [[-0.4, 0.76], [-0.6, 0.7], [-0.4, 0.64]]);
  g.fillStyle = ink(C.gold); D.rect(g, -0.08, 0, 0.06, 0.22); D.rect(g, 0.06, 0, 0.06, 0.22);
  g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.3, 0.75, 0.03, 0.035);
}, 1.6, 1.2, dove ? 'dove' : 'rooster');

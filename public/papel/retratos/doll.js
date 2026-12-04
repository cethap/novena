// A portrait doll: a real stack of cut cards, each a little in front of the last, so every layer casts its own shadow.
// Back to front: halo, wings, mantle, hair, robe, head, brow, arms, whatever it holds. The doll faces +z, base on y = 0.
import { C } from '../world/palette.js';
import * as F from './parts.js';
import { halo, wings, swaddle, strawFan, manger } from './props.js';

const Z = { halo: -0.4, wings: -0.3, mantle: -0.2, hair: -0.1, robe: 0, head: 0.14, top: 0.27, arms: 0.4 };

/** A loose card printed fine enough for a close portrait. */
export const card = (K, p, seed, name = '') => K.card(p, seed, { name, pxPerUnit: 200 });

/** Add cards to a group: place(piece, [x, y, z], { rot, scale, name }) -> the card. */
function placer(K, group, seed) {
  let n = 0;
  return (piece, [x, y, z], { rot = 0, scale = 1, name = '' } = {}) => {
    const c = card(K, piece, seed + n++, name);
    c.position.set(x, y, z); c.rotation.z = rot; c.scale.setScalar(scale); group.add(c);
    return c;
  };
}
function addHead(K, g, s) {
  const head = new K.H.THREE.Group(), place = placer(K, head, s.seed + 20);
  head.position.set(0, s.h - F.HEAD.lift, 0); head.rotation.z = s.tilt || 0; g.add(head);
  if (s.halo) place(halo(s.halo), [0, F.HEAD.y - s.halo * 1.05, Z.halo], { name: 'halo' });
  if (s.hair) place(F.hairBack(s), [0, 0, Z.hair], { name: 'hair' });
  place(F.head(s), [0, 0, Z.head], { name: 'head' });
  if (s.top) place(F.top(s), [0, 0, Z.top], { name: s.top });
  return head;
}

/**
 * makeDoll(K, spec): spec { h (robe height, ~2.5 kneeling .. 3.2 standing), w (hem width), robe, trim, hem, dots,
 * stripes, collar, sleeve, cuff, skin, hair, pigtails, beard, top ('hair' | 'veil' | 'scarf' | 'crown' | 'curl'),
 * mantle, mantleTrim, halo (radius), wings, pose ('pray' | 'hold' | 'staff' | 'open' | 'wave'), eyes ('happy' |
 * 'open' | 'sleep'), mouth ('smile' | 'sing'), tilt (head, rad), seed, props: [{ piece, at: [x, y, z], rot, scale }] }.
 * Returns a THREE.Group with userData.height.
 */
export function makeDoll(K, spec) {
  const s = { h: 2.6, w: 3, trim: C.cream, skin: C.skin, seed: 1, ...spec }, g = new K.H.THREE.Group(), place = placer(K, g, s.seed);
  if (s.wings) place(wings(), [0, s.h - 1.5, Z.wings], { name: 'wings' });
  if (s.mantle) place(F.mantle(s), [0, 0, Z.mantle], { name: 'mantle' });
  place(F.robe(s), [0, 0, Z.robe], { name: 'robe' });
  addHead(K, g, s);
  F.arms(s).forEach((p, i) => place(p, [0, 0, Z.arms + i * 0.02], { name: 'arm' }));
  for (const p of s.props || []) place(p.piece, p.at, p);
  g.userData.height = F.headY(s) + 1.6;
  return g;
}

/** The Child in the manger: straw behind, the swaddled baby with his own small halo, the trough in front. */
export function makeCrib(K, seed = 700) {
  const g = new K.H.THREE.Group(), place = placer(K, g, seed), baby = { skin: C.skin, hair: '#8a5a34', top: 'curl', eyes: 'sleep', seed };
  place(strawFan(), [0, 1.0, -0.2], { name: 'straw' });
  place(halo(0.95), [-1.14, 1.18, -0.1], { name: 'halo' });
  place(swaddle(), [0.35, 1.12, 0], { rot: 0.07, name: 'swaddle' });
  place(F.head(baby), [-0.95, 1.52, 0.12], { rot: 0.28, scale: 0.66, name: 'baby' });
  place(F.top(baby), [-0.95, 1.52, 0.22], { rot: 0.28, scale: 0.66, name: 'curl' });
  place(manger(), [0, 0, 0.34], { name: 'manger' });
  g.userData.height = 3.4;
  return g;
}

// The seven portraits of the novena, one small diorama each: who stands on the stage and what is round them.
// A scene is { size: [w, h] (the still's pixels), view (camera), build(K, S) }.
import { C } from '../world/palette.js';
import { cloud } from '../world/props.js';
import { sheep, lying, bird } from '../world/animals.js';
import { star } from '../world/star.js';
import { makeDoll, makeCrib, card } from './doll.js';
import { lilyStaff, candle, flame, book, drum, maracas, cuatro } from './props.js';
import { stand, put, hills, garden, stars } from './stage.js';

const MARY = { h: 2.5, w: 3.3, robe: '#f6e9e2', trim: C.goldPale, hem: C.gold, dots: '#ecc3b8', collar: C.maryWhite, sleeve: '#4f76c0', cuff: C.goldPale,
  hair: '#6a4630', top: 'veil', mantle: C.maryBlue, mantleTrim: C.goldPale, halo: 1.45, pose: 'pray', eyes: 'happy', tilt: -0.05, seed: 100 };
const JOSEPH = { h: 3.1, w: 2.7, robe: C.joseph, stripes: '#a8742c', hem: C.josephBrown, sleeve: C.josephBrown, skin: '#efcfa6', hair: C.beard, beard: C.beard,
  top: 'hair', halo: 1.4, pose: 'staff', eyes: 'open', tilt: 0.04, seed: 200 };
const joseph = (K) => makeDoll(K, { ...JOSEPH, props: [{ piece: lilyStaff(4.7), at: [1.3, 0, 0.33], name: 'staff' }] });

/** A model mirrored left to right, so a beast drawn facing left looks right with its head still in front. */
function flip(K, node) {
  const g = new K.H.THREE.Group(); node.scale.x = -1; g.add(node); g.userData.height = node.userData.height;
  return g;
}
/** A candle with its flame on top, as one piece. */
function litCandle(K, h = 2.2) {
  const g = new K.H.THREE.Group(), f = card(K, flame(0.9), 691, 'flame');
  g.add(card(K, candle(h), 690, 'candle')); f.position.set(0, h + 0.06, 0.08); g.add(f); g.userData.height = h + 1;
  return g;
}

const PORTRAIT = { size: [1080, 1350], view: { dist: 14, target: [0, 2.6, 0] } };
const WIDE = { size: [1600, 1000], view: { dist: 17.5, target: [0, 2.6, 0] } };
const SKY = [[-4.6, -3, 6.2, 0.55], [4.3, -3.6, 7.2, 0.6], [-2.2, -5.4, 8.6, 0.5], [2.4, -5.8, 5.6, 0.45], [6.8, -2.4, 4.8, 0.4], [-7, -2.8, 4.6, 0.42]];

function virgen(K, S) {
  hills(K); garden(K, S); stars(K, SKY);
  stand(K)(makeDoll(K, MARY), { x: 0, z: 0, glow: true });
  put(K)(bird(true), { x: 2.1, z: 2.3, scale: 1.3 }); put(K)(bird(true), { x: -1.7, z: 2.6, scale: 1.15, yaw: Math.PI });
  K.lamp([-3.2, 2.6, 2.4], 0.8, 10, 'pesebre');
}
function sanJose(K, S) {
  hills(K); garden(K, S, { trees: ['cypress', 'olive', 'olive', 'palm'] }); stars(K, SKY);
  stand(K)(joseph(K), { x: 0, z: 0, glow: true });
  stand(K)(flip(K, sheep(K, 3, 310)), { x: -1.5, z: 2.4, scale: 1.2 });
  K.lamp([3.2, 2.6, 2.4], 0.8, 10, 'pesebre');
}
function nino(K, S) {
  hills(K); garden(K, S); stars(K, SKY.slice(0, 4));
  stand(K)(star(K), { x: 0.6, z: -4.6, scale: 0.6, yaw: -0.1, glow: true });
  stand(K)(flip(K, lying(K, 'ox', 500)), { x: -6.4, z: -1.2, yaw: 0.15, scale: 1.7 });
  stand(K)(lying(K, 'donkey', 520), { x: 4.5, z: -1.8, yaw: -0.15, scale: 1.7 });
  stand(K)(makeCrib(K), { x: 0, z: 0.6, scale: 1.45, glow: true });
  S.hay[0]({ x: -5.6, z: 1.6, scene: 'pesebre' }); S.hay[1]({ x: 5.8, z: 1.2, scene: 'pesebre' });
  K.lamp([0, 3, 2.4], 1.1, 12, 'pesebre');
}
function familia(K, S) {
  hills(K); garden(K, S); stars(K, SKY);
  stand(K)(star(K), { x: 0.4, z: -5, scale: 0.8, yaw: -0.1, glow: true });
  stand(K)(makeDoll(K, MARY), { x: -3.3, z: -0.4, yaw: 0.16, glow: true });
  stand(K)(joseph(K), { x: 3.3, z: -0.6, yaw: -0.14, glow: true });
  stand(K)(makeCrib(K), { x: 0, z: 1.5, scale: 1.05, glow: true });
  stand(K)(sheep(K, 3, 330), { x: -5.9, z: 2.2, scale: 1.5 });
  K.lamp([0, 3, 3], 1.1, 12, 'pesebre');
}

const ANGEL = { h: 2.2, w: 2.5, robe: '#f4eee0', trim: C.gold, hem: C.gold, dots: C.goldPale, top: 'hair', halo: 1.25, wings: true, pose: 'hold', mouth: 'sing' };
/** A singing angel on a cloud: the doll stands behind a cloud card, a songbook at the chest. */
function angel(K, spec) {
  const g = new K.H.THREE.Group(), doll = makeDoll(K, { ...ANGEL, ...spec, props: [{ piece: book(1.4), at: [0, ANGEL.h - 1.72, 0.47], name: 'book' }] });
  doll.position.y = 1.0; g.add(doll);
  const back = card(K, cloud(5.2), spec.seed + 60, 'cloud back'); back.position.set(0.5, 0.5, -0.6); g.add(back);
  const front = card(K, cloud(4.8), spec.seed + 61, 'cloud'); front.position.set(-0.2, 0, 0.7); g.add(front);
  g.userData.height = doll.userData.height + 1;
  return g;
}
function gozos(K) {
  hills(K, '#56649a'); stars(K, [...SKY, [0, -6.5, 9.4, 0.7], [-8.6, -4, 6.6, 0.5], [8.8, -4.4, 6.2, 0.5]]);
  stand(K)(angel(K, { hair: '#d8a03a', skin: C.skin, tilt: -0.07, seed: 400 }), { x: -4.5, z: 0.3, yaw: 0.12, glow: true });
  stand(K)(angel(K, { hair: C.ink, skin: C.skinDeep, tilt: 0.03, seed: 430 }), { x: 0, z: -1.6, scale: 1.08, glow: true });
  stand(K)(angel(K, { hair: '#8a5a34', skin: C.skinDark, tilt: 0.08, seed: 460 }), { x: 4.5, z: 0.3, yaw: -0.12, glow: true });
}

const CHILD = { h: 2.1, w: 2.4, trim: C.cream, top: 'hair', eyes: 'happy' };
function villancicos(K, S) {
  hills(K); garden(K, S, { trees: ['palm', 'olive', 'cypress', 'palm'] }); stars(K, SKY);
  stand(K)(lying(K, 'donkey', 560), { x: 5.6, z: -2.4, yaw: -0.15, scale: 1.7 });
  stand(K)(makeDoll(K, { ...CHILD, robe: '#b9583a', stripes: C.cream, hem: C.woodDeep, hair: C.ink, skin: C.skinDark, pose: 'hold', mouth: 'sing', tilt: -0.06, seed: 500,
    props: [{ piece: drum(), at: [0, 0.08, 0.5], scale: 1.12, name: 'drum' }] }), { x: -4, z: 0.4, yaw: 0.12 });
  stand(K)(makeDoll(K, { ...CHILD, robe: '#3f8590', dots: C.goldPale, hem: C.gold, hair: '#6a4630', pigtails: true, skin: C.skin, pose: 'open', mouth: 'sing', tilt: 0.05, seed: 520,
    props: [{ piece: maracas(), at: [1.34, 2.0, 0.46], scale: 0.8, name: 'maracas' }] }), { x: 0, z: 1 });
  stand(K)(makeDoll(K, { ...CHILD, robe: '#7a8a52', stripes: C.goldPale, hem: C.crimson, hair: '#8a5a34', skin: C.skinDeep, pose: 'hold', tilt: 0.07, seed: 540,
    props: [{ piece: cuatro(), at: [-0.5, 0.2, 0.5], rot: 0.22, scale: 0.9, name: 'cuatro' }] }), { x: 4, z: 0.4, yaw: -0.12 });
}
function oracion(K, S) {
  hills(K); garden(K, S); stars(K, SKY);
  stand(K)(makeDoll(K, { ...CHILD, h: 2.3, robe: '#8f7a9c', dots: C.goldPale, hem: C.goldPale, hair: C.ink, pigtails: true, skin: C.skinDark, pose: 'pray', tilt: 0.06, seed: 600 }), { x: -1.8, z: 0, yaw: 0.14 });
  stand(K)(makeDoll(K, { ...CHILD, h: 2.3, robe: '#4f6f8a', stripes: C.goldPale, hem: C.terracotta, hair: '#8a5a34', skin: C.skin, pose: 'hold', eyes: 'open', tilt: -0.05, seed: 630,
    props: [{ piece: book(1.5), at: [0, 0.56, 0.47], name: 'novena' }] }), { x: 1.8, z: 0, yaw: -0.14 });
  stand(K)(litCandle(K), { x: 0, z: 1.8, glow: true });
  K.lamp([0, 3.2, 2.4], 1.3, 12, 'pesebre');
}

export const SCENES = {
  virgen: { ...PORTRAIT, build: virgen },
  'san-jose': { ...PORTRAIT, build: sanJose },
  nino: { ...WIDE, build: nino },
  familia: { ...WIDE, view: { dist: 19, target: [0, 2.7, 0] }, build: familia },
  gozos: { size: [1600, 900], view: { dist: 19, target: [0, 3.1, 0] }, build: gozos },
  villancicos: { size: [1600, 900], view: { dist: 18, target: [0, 2.4, 0] }, build: villancicos },
  oracion: { ...PORTRAIT, view: { dist: 17.5, target: [0, 2.3, 0] }, build: oracion },
};

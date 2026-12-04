// The portrait studio: one small paper diorama per picture of the novena (?r=<id>, a key of SCENES). The pictures
// shown in the app are stills of this page (docs in public/papel/README.md), so the dolls can be redrawn and reprinted.
import { createHarness } from '../harness.js';
import { C, MOODS, LIGHT, LENS } from '../world/palette.js';
import { makeKit } from '../world/kit.js';
import { makeStamps } from '../world/scatter.js';
import { printStage } from './stage.js';
import { SCENES } from './scenes.js';

const BOUNDS = { x0: -44, x1: 44, z0: -48, z1: 26 };
const VIEW = { pitch: 20, dist: 25, target: [0, 3, 0], fov: 26 };

const id = new URLSearchParams(location.search).get('r'), scene = SCENES[id] || SCENES.virgen;
const H = createHarness({ bounds: BOUNDS, ground: C.ground, stock: '#f4ecdc', light: { ...LIGHT, shadowExtent: 30 }, lens: LENS, moods: MOODS,
  mood: scene.mood || 'pesebre', view: { ...VIEW, ...scene.view } });
printStage(H, scene);
const K = makeKit(H);
scene.build(K, makeStamps(K));
H.start();

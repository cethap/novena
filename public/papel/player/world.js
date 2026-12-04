// The paper world the villancicos are sung in: the pesebre project's Bethlehem (world/), built once on the papercraft
// harness. Six dioramas on one printed ground; the song decides how far the story has risen and where the lens looks.
import { createHarness } from '../harness.js';
import { C, MOODS, LIGHT, LENS } from '../world/palette.js';
import { BOUNDS } from '../world/map.js';
import { printGround } from '../world/ground.js';
import { makeKit } from '../world/kit.js';
import { makeStamps, between, clearSpots } from '../world/scatter.js';
import { buildNazaret, DREAM_KEEP } from '../world/scene-nazaret.js';
import { buildCamino } from '../world/scene-camino.js';
import { buildBelen, INN_KEEP } from '../world/scene-belen.js';
import { buildPastores } from '../world/scene-pastores.js';
import { buildReyes } from '../world/scene-reyes.js';
import { buildPesebre } from '../world/scene-pesebre.js';
import { printScaleFor, withPrintScale } from '../world/quality.js';

const VIEW = { pitch: 46, dist: 60, target: [0, 0, 0], fov: 26 };

/**
 * buildWorld({ capture }) -> { H, K }: the harness and the kit with every piece registered to the scene it rises with.
 * A capture prints every piece in full; a phone prints them at the size its frame needs, so the world is ready sooner.
 */
export function buildWorld({ capture = false } = {}) {
  const make = () => createHarness({ bounds: BOUNDS, ground: C.ground, stock: '#f4ecdc', light: LIGHT, lens: LENS, moods: MOODS,
    mood: 'belen', view: VIEW, autoOpen: false, roam: true, crossTurn: 40 });
  const H = withPrintScale(capture ? 1 : printScaleFor(), make);
  printGround(H);
  const K = makeKit(H), S = makeStamps(K);
  for (const build of [buildNazaret, buildCamino, buildBelen, buildPastores, buildReyes, buildPesebre]) build(K, S);
  between(K, S);
  clearSpots(K, [...DREAM_KEEP, ...INN_KEEP]);
  return { H, K };
}

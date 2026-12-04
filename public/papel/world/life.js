// Life, small and slow (papercraft law 12), chosen from the brief: gold dust drifting round the Star, fireflies over
// the oasis water, smoke curling from the campfires and two chimneys. (Sheep that graze and the birds on the stable
// beam are actors: actors.js.) All of it paper cut-outs from the kit, seeded, advanced only by the harness clock.
import { createLife } from 'papercraft/lib/paper-life.js';
import { C } from './palette.js';
import { STAR, OASIS } from './map.js';
import { STAR_H } from './star.js';

/** Gold dust: a small box of glowing motes that stays on the Star (its own life system, centred there). */
function starDust(H) {
  const at = new H.THREE.Vector3(STAR[0], 0, STAR[1] + 1.2);
  const dust = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 31, wind: [-0.6, 0.3], box: { w: 3.6, d: 2.4, h: 3 } });
  dust.motes({ count: 46, colors: [C.goldPale, C.gold, C.cream], size: [0.035, 0.07], speed: [0.05, 0.14], height: [0.9, (STAR_H + 2.6) / H.heroHeight], glow: 1.05 });
  dust.setNight(1);
  return { update: (dt) => dust.update(dt, at), reset: () => dust.reset(at) };
}
/** Fireflies anchored round the oasis pond, and smoke from fires and chimneys (each only while its piece stands). */
function fieldLife(H, cast) {
  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 12, wind: [0.8, -0.3] });
  const ring = Array.from({ length: 9 }, (_, i) => [OASIS.x + Math.cos(i * 0.7) * OASIS.rx * 0.8, OASIS.z + Math.sin(i * 0.7) * OASIS.rz * 0.8]);
  life.flyers({ count: 16, colors: ['#e8f08a', '#fff2a8'], size: 0.05, roam: 0.7, height: [0.25, 0.8], anchors: ring, glow: 1.15, day: 0, night: 1 });
  const smoke = [
    { object: cast.flames[0].pivot, offset: [0, 1.8, 0] }, { object: cast.campFlames[0].pivot, offset: [0, 1.5, 0] },
    ...cast.chimneys.map((h) => ({ object: h.pivot, offset: h.chimney })),
  ];
  life.puffs({ at: smoke, perEmitter: 3, life: 6, rise: 0.3, size: [0.06, 0.2], drift: 0.1, colors: ['#e2d8c6', '#d2c8ba'], day: 1, night: 1 });
  life.setNight(1);
  return { update: (dt) => life.update(dt, H.target), reset: () => life.reset(H.target) };
}

export function makeLife(H, cast) {
  const kinds = [starDust(H), fieldLife(H, cast)];
  H.onStep((_t, dt) => kinds.forEach((k) => k.update(dt)));
  H.onRestart(() => kinds.forEach((k) => k.reset()));
  kinds.forEach((k) => k.reset());
}

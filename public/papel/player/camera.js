// The lens of a song: named spots of the map and a shot list that says where the lens is at each second. A song file
// writes its shots as keys { t, spot, dist, azim, pitch, dx, dz }: dist multiplies the spot's distance (0.9 = a slow
// push in), the others are added. Between two keys the lens glides, lifting a little on a long flight; a spot that
// follows a walker (the donkey, the caravan) is read from the piece itself at every step.
import { polarCameraPos } from 'papercraft/lib/paper-motion.js';
import { MANGER, OASIS } from '../world/map.js';

const TALL = 1.24;                // a 9:16 frame is narrow: stand back so a diorama still fits across it
const RATE = 0.1;                 // how fast the lens follows its shot list after a jump (per frame at 60 fps)
const LIFT = 0.42;                // a flight rises by this share of the ground it covers
const DRIFT = 0.1;

/** s: wide frame; tall: overrides for a narrow one. follow: (cast) => the piece to keep in the middle of the frame. */
const SPOTS = {
  nazaret: { at: [-56, 0, 8.5], dist: 62, pitch: 45, azim: 0.04, tall: { dist: 84 } },
  camino: { at: [-44, 0.6, 23.5], dist: 37, pitch: 45, azim: 0 },
  burro: { follow: (cast) => cast.travellers.donkey.group, lift: 1.1, dist: 31, pitch: 45, azim: 0.02 },
  posada: { at: [-31.2, 1, 13], dist: 31, pitch: 44, azim: 0.76 },
  ciudad: { at: [0, 0, -1], dist: 98, pitch: 44, azim: 0, tall: { at: [6, 0, -2], dist: 150, pitch: 46 } },
  belen: { at: [-13, 0, 9.5], dist: 52, pitch: 47, azim: 0.07 },
  pastores: { at: [-29.5, 0, -30.5], dist: 50, pitch: 46, azim: -0.06 },
  // the middle of the file, from high enough to see the walkers over the roofs and the trees of the lane
  caminantes: { follow: (cast) => cast.shepherds[0].group, lift: 1, dist: 34, pitch: 58, azim: 0.03 },
  reyes: { at: [58, 0, 12.5], dist: 51, pitch: 46, azim: 0.08 },
  caravana: { follow: (cast) => cast.caravan[1].group, lift: 1.4, dist: 36, pitch: 46, azim: 0.06 },
  oasis: { at: [OASIS.x - 0.8, 0.3, OASIS.z + 0.4], dist: 24, pitch: 47, azim: 0.1 },
  pesebre: { at: [22.5, 0.5, -8], dist: 47, pitch: 45, azim: 0.02, tall: { dist: 61 } },
  // close enough to read the Child's face
  cuna: { at: [MANGER[0], 1.6, MANGER[1]], dist: 20.5, pitch: 42, azim: -0.04, tall: { dist: 27 } },
  mapa: { at: [2, 0, -4], dist: 204, pitch: 52, azim: 0, tall: { at: [6, 0, -4], dist: 260, pitch: 55 } },
};

const ease = (u) => { const k = Math.min(1, Math.max(0, u)); return k * k * k * (k * (k * 6 - 15) + 10); };
const mix = (a, b, k) => a + (b - a) * k;

/** Where a key's spot is now: [x, y, z] (a followed piece moves). */
function centre(spot, cast, tall) {
  if (spot.follow) { const p = spot.follow(cast).position; return [p.x, spot.lift, p.z]; }
  return (tall && spot.tall?.at) || spot.at;
}
/** A spot's lens for this frame shape: a narrow frame stands back, unless the spot says how it wants to be seen there. */
const lensOf = (spot, tall) => (tall ? { dist: spot.dist * TALL, pitch: spot.pitch, ...spot.tall } : spot);
/** One shot key (its offsets filled in by makeCamera) as a pose { at, dist, pitch, azim } for this frame shape. */
function poseOf(key, cast, tall) {
  const spot = SPOTS[key.spot], lens = lensOf(spot, tall), [x, y, z] = centre(spot, cast, tall);
  return { at: [x + key.dx, y, z + key.dz], dist: lens.dist * key.dist, pitch: lens.pitch + key.pitch, azim: spot.azim + key.azim };
}
/** The pose between two keys, k of the way: a long flight lifts the lens, so the map passes under it calmly. */
function between(a, b, k) {
  const travel = Math.hypot(b.at[0] - a.at[0], b.at[2] - a.at[2]);
  return { at: a.at.map((v, i) => mix(v, b.at[i], k)), dist: mix(a.dist, b.dist, k) + travel * LIFT * Math.sin(Math.PI * k),
    pitch: mix(a.pitch, b.pitch, k), azim: mix(a.azim, b.azim, k) };
}
/** The shot list's pose at second t. */
function poseAt(shots, t, cast, tall) {
  let i = 0;
  while (i < shots.length - 2 && t > shots[i + 1].t) i++;
  const a = shots[i], b = shots[i + 1] || a, span = b.t - a.t || 1;
  return between(poseOf(a, cast, tall), poseOf(b, cast, tall), ease((t - a.t) / span));
}
const follow = (cur, want, k) => ({ at: cur.at.map((v, i) => mix(v, want.at[i], k)), dist: mix(cur.dist, want.dist, k),
  pitch: mix(cur.pitch, want.pitch, k), azim: mix(cur.azim, want.azim, k) });

/**
 * makeCamera(H, cast, shots, seconds): puts the lens on the song's shot list. seconds() is the song's clock. After a
 * seek the lens glides to its new place instead of jumping. Returns { reset() } (the next step starts on the list).
 */
export function makeCamera(H, cast, list, seconds) {
  const st = { pose: null }, shots = list.map((key) => ({ dist: 1, azim: 0, pitch: 0, dx: 0, dz: 0, ...key }));
  for (const key of shots) if (!SPOTS[key.spot]) throw new Error(`villancico: unknown camera spot "${key.spot}"`);
  H.setCameraController((time, dt, ctx) => {
    const want = poseAt(shots, seconds(), cast, H.frame.aspect < 1);
    st.pose = st.pose ? follow(st.pose, want, 1 - Math.pow(1 - RATE, dt * 60)) : want;
    const c = st.pose;
    ctx.target.set(...c.at);
    ctx.camera.position.set(...polarCameraPos({ target: c.at, azim: c.azim, pitchDeg: c.pitch, dist: c.dist, time, drift: DRIFT }));
    ctx.camera.lookAt(ctx.target);
    ctx.fitShadow(ctx.lights, ctx.target);
  });
  return { reset: () => { st.pose = null; } };
}

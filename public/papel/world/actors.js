// What moves, as pure functions of the scroll progress s and the clock t (so a `time=` still always shows the same
// pose): the caravan walking the east road to the stable, the shepherds and their dog coming down the lane, the
// angel's wings opening on their hinges, flames that flicker, sheep that graze and lift their heads, birds on the beam.
import { PATHS, MANGER, alongPath, early, act1 } from './map.js';

const smooth = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const mixAngle = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
/** Piecewise-linear value through [[s, v], ...], eased inside each span. */
function track(keys, s) {
  if (s <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [s0, v0] = keys[i], [s1, v1] = keys[i + 1];
    if (s <= s1) return v0 + (v1 - v0) * smooth((s - s0) / (s1 - s0));
  }
  return keys.at(-1)[1];
}
const EAST_LEN = 76, MAIN_LEN = 103, WEST_LEN = 36;

/** The caravan: slow across the desert while the lens is there, then on to the stable, a calm walk cycle on the way. */
function caravan(riders) {
  const starts = [0.34, 0.27, 0.2], mids = [0.5, 0.43, 0.36], ends = [0.93, 0.85, 0.77];
  return (s, t) => riders.forEach((h, i) => {
    const u = track([[0.44, starts[i]], [0.6, mids[i]], [0.88, ends[i]]], s), p = alongPath(PATHS.east, u), q = alongPath(PATHS.east, Math.min(1, u + 0.01));
    const moving = smooth((s - 0.44) / 0.02) * (1 - smooth((s - 0.86) / 0.02)), phase = u * EAST_LEN * 1.5 + i * 1.3;
    h.group.position.x = p.x; h.group.position.z = p.z + (i - 1) * 0.5;
    h.group.rotation.y = Math.atan2(q.z - p.z, -(q.x - p.x));
    h.legs.forEach((leg, j) => { leg.rotation.z = Math.sin(phase + j * 1.57) * 0.3 * moving; });
    h.neck.rotation.z = Math.sin(phase * 0.5) * 0.05 * moving + Math.sin(t * 0.7 + i) * 0.03;
    h.king.position.y = h.pivot.children[0].userData.seat[1] + Math.abs(Math.sin(phase)) * 0.05 * moving;
  });
}
/**
 * One walker from its home to a spot by the stable. o: { h, home: [x, z, yaw], off: [dx, dz], file: [behind, aside],
 * animal }. On the road the walkers go in file: each keeps its own place behind the first and a little to one side
 * (in units of the world), so they never walk through one another.
 */
function walker(o) {
  const yawOf = (dx, dz) => (o.animal ? Math.atan2(dz, -dx) : Math.atan2(dx, dz)), u1 = 0.9;
  return (s, t) => {
    const w = smooth((s - 0.62) / 0.26), a = smooth(w / 0.15), b = smooth((w - 0.8) / 0.2);
    const inFile = a * (1 - b), u = 0.22 + w * (u1 - 0.22) - (o.file[0] / MAIN_LEN) * inFile;
    const p = alongPath(PATHS.main, u), q = alongPath(PATHS.main, Math.min(1, u + 0.01));
    const aside = (o.file[1] * inFile) / (Math.hypot(q.x - p.x, q.z - p.z) || 1), sx = -(q.z - p.z) * aside, sz = (q.x - p.x) * aside;
    const x = o.home[0] * (1 - a) + (p.x + sx + o.off[0] * b) * a, z = o.home[1] * (1 - a) + (p.z + sz + o.off[1] * b) * a;
    const walkYaw = yawOf(q.x - p.x, q.z - p.z), endYaw = yawOf(MANGER[0] - x, MANGER[1] - z) * (o.animal ? 1 : 0.7);
    const moving = Math.sin(Math.PI * w) ** 0.4 || 0, phase = w * MAIN_LEN * 1.7 + o.home[0];
    o.h.group.position.x = x; o.h.group.position.z = z;
    o.h.group.rotation.y = mixAngle(mixAngle(o.home[2], walkYaw, smooth(w / 0.08)), endYaw, smooth((w - 0.9) / 0.1));
    o.h.group.position.y = o.y0 + Math.abs(Math.sin(phase)) * 0.07 * moving;
    o.swing?.(Math.sin(phase) * 0.4 * moving, t);
  };
}
const armSwing = (model) => (k) => model.userData.arms.forEach((arm, i) => { arm.rotation.x = arm.userData.rest[0] + (i ? -k : k) * (arm.userData.rest[0] < -0.4 ? 0.2 : 1); });
function walkers(cast) {
  const of = (h, off, file, animal = false) => {
    const model = h.pivot.children[0];
    return walker({ h, off, file, animal, y0: h.group.position.y, home: [h.group.position.x, h.group.position.z, h.group.rotation.y], swing: animal ? null : armSwing(model) });
  };
  // The file keeps the order the walkers stand in by the fire, so nobody crosses anybody on the way to the lane:
  // the two sheep go first, the child drives them, then the shepherds one behind another, the hound at their side.
  return [of(cast.shepherds[0], [1.5, 1.6], [6, 0.45]), of(cast.shepherds[1], [-1.2, 2.8], [8.8, -0.35]), of(cast.shepherds[2], [3.8, 2.7], [11.6, 0.4]),
    of(cast.kid, [5, 1], [3.6, 0.2]), of(cast.hound, [0.4, 4.2], [6.8, -0.9], true), of(cast.sheep[4], [-2.8, 4.4], [0, 0.5], true),
    of(cast.sheep[5], [2.4, 4.9], [1.7, -0.5], true)];
}
/** The angel's wings open on their hinges just after the scene has risen, then beat very slowly. */
const wings = (list, [from, span] = [0.195, 0.045]) => (s, t) => list.forEach((w) => {
  const open = smooth((s - from) / span);
  w.rotation.y = w.userData.side * ((1 - open) * 1.3 + Math.sin(t * 1.1) * 0.07 * open);
});
/** The innkeeper shakes his head, slowly: no room. */
const refusing = (keeper) => (s, t) => { keeper.pivot.children[0].userData.head.rotation.y = Math.sin(t * 2.1) * 0.32; };
/** The angel of the Annunciation turns from Mary to Joseph when the dream begins. turn: [when, yaw before, yaw after]. */
const turning = ({ h, turn: [at, a, b] }) => (s) => { h.group.rotation.y = a + (b - a) * smooth((s - at) / 0.02); };
/** Flame cards lean and twist a little, out of step; the fire's light breathes with them. */
function fire(H, flames, lampIndex) {
  return (s, t) => {
    flames.forEach((h, i) => { h.group.rotation.z = Math.sin(t * 6.3 + i * 2.1) * 0.09 + Math.sin(t * 9.7 + i) * 0.04; });
    const lamp = H.lampLights?.[lampIndex];     // the story has just set its level for this step
    if (lamp) lamp.intensity *= 1 + Math.sin(t * 7.1) * 0.1 + Math.sin(t * 11.3) * 0.06;
  };
}
/** Sheep graze: the head dips for a while, lifts, looks about. The two that follow the shepherds keep theirs up. */
const grazing = (sheep) => (s, t) => sheep.forEach((h) => {
  const down = h.grazes ? smooth((Math.sin(t * 0.42 + h.phase) - 0.1) / 0.5) : 0;
  h.pivot.children[0].userData.neck.rotation.z = down * 0.62 + Math.sin(t * 0.9 + h.phase) * 0.04;
});
const perching = (birds) => (s, t) => birds.forEach((b, i) => { b.rotation.z = Math.sin(t * 1.4 + i * 2) * 0.07; b.position.y = Math.max(0, Math.sin(t * 0.8 + i * 2.4) - 0.92) * 1.6; });

/** Mary on the donkey and Joseph on foot: the west road from Nazareth to the edge of Bethlehem, at a calm walk. */
function journey(H, { donkey, joseph, lamp, span: [a, b] }) {
  // [piece, where it starts on the road, how much of the road it walks]: Joseph ends ahead of the donkey, at the door
  const y0 = joseph.group.position.y, parts = [[donkey, 0.06, 0.8, true], [joseph, 0.15, 0.81, false]];
  const hand = joseph.pivot.children[0].userData.arms[0], down = hand.userData.rest[0];
  return (s, t) => {
    const ask = smooth((s - b) / 0.012);         // arrived: his free hand goes up, asking for a room
    hand.rotation.x = down + (-0.95 - down) * ask + Math.sin(t * 1.4) * 0.07 * ask;
    const light = H.lampLights?.[lamp];
    if (light) light.position.set(joseph.group.position.x, 2.4, joseph.group.position.z + 1.2);
    const w = smooth((s - a) / (b - a)), moving = Math.sin(Math.PI * w) ** 0.4 || 0, phase = w * WEST_LEN * 1.6;
    for (const [h, lead, walk, animal] of parts) {
      const u = lead + w * walk, p = alongPath(PATHS.west, u), q = alongPath(PATHS.west, Math.min(1, u + 0.01)), dx = q.x - p.x, dz = q.z - p.z;
      h.group.position.x = p.x; h.group.position.z = p.z; h.group.rotation.y = animal ? Math.atan2(dz, -dx) : Math.atan2(dx, dz);
    }
    donkey.legs.forEach((leg, j) => { leg.rotation.z = Math.sin(phase + j * 1.57) * 0.3 * moving; });
    donkey.neck.rotation.z = Math.sin(phase * 0.5) * 0.05 * moving + Math.sin(t * 0.7) * 0.03;
    joseph.group.position.y = y0 + Math.abs(Math.sin(phase)) * 0.07 * moving;
  };
}

/** makeActors(H, cast) -> [(s, t, dt) => void, ...] for the story's step. The night in Bethlehem keeps its own 0..1. */
export function makeActors(H, cast) {
  const night = [caravan(cast.caravan), ...walkers(cast), wings(cast.wings), fire(H, cast.flames, cast.fireLamp), fire(H, cast.campFlames, cast.campLamp)];
  return [...night.map((act) => (s, t, dt) => act(early(s), t, dt)), journey(H, cast.travellers), wings(cast.gabriel.wings, [act1(0.24), act1(0.21)]),
    turning(cast.gabriel), refusing(cast.keeper), grazing(cast.sheep), perching(cast.perch)];
}

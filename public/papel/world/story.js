// The scroll story: one smoothed progress value drives the camera path, the rise of each scene's pieces, the light
// (blended scene to scene), the practical lamps (each comes on with its scene) and every actor. Under ?capture or
// ?film the fixed clock is the scroll (FILM seconds = the whole page), so `time=` stills are deterministic.
import { SCENES, later, act1 } from './map.js';
import { MOODS } from './palette.js';
import { makePath, FILM } from './camera.js';

const SMOOTH = 0.08;                             // lerp per frame at 60 fps (brief)
// [from, to, mood a, mood b]: where the light blends from one scene's set to the next
const NIGHT = [[0.13, 0.22, 'belen', 'pastores'], [0.345, 0.45, 'pastores', 'reyes'], [0.565, 0.67, 'reyes', 'pesebre'], [0.86, 0.95, 'pesebre', 'paz']];
// the first act keeps Nazareth's light for its two chapters, then the road's until the town rises
const LIGHT = [[act1(1.88), act1(2.14), 'nazaret', 'camino'], [act1(3.8), later(0.025), 'camino', 'belen'], ...NIGHT.map(([a, b, m0, m1]) => [later(a), later(b), m0, m1])];
const STAGGER = 0.06, ROWS = 14;
export const STOPS = [...[0.6, 1.5, 2.4, 3.5].map(act1), ...[0.1, 0.3, 0.52, 0.76, 0.97].map(later)];   // where the rail's tabs take the page: each chapter, risen

/** A scene's pieces in flat-stack order: nearest the reader first; pieces riding another (a dome on a roof) last. */
const stackOrder = (list) => [...list].sort((a, b) => (a.late - b.late) || (b.wz - a.wz));

function foldScene(H, K, id, open) {
  const list = stackOrder(K.groups[id]), per = Math.max(1, Math.ceil(list.length / ROWS));
  list.forEach((h, i) => {
    const rank = open ? i : list.length - 1 - i;
    H.fold(h, open, Math.floor(rank / per) * STAGGER + h.late * 0.3 + h.jit);
  });
}
const FOLDED = 1.5;                              // seconds a passing piece takes to fold down, before it leaves the page
/**
 * A piece that stands for a stretch of the story only (Mary in Nazareth, Joseph asleep, the travellers, the innkeeper):
 * it rises at tr.from and folds down at tr.until. Outside its stretch it is not on the page at all: a figure lying
 * flat beside the scene that follows reads as a second Mary or Joseph.
 */
function passing(H, tr, at, t) {
  const want = at >= tr.from && at < tr.until;
  if (want !== !!tr.open) { tr.open = want; tr.gone = want ? Infinity : t + FOLDED; H.fold(tr.h, want, want ? 0.5 : 0); }
  tr.h.pivot.visible = t < tr.gone;              // never set: not risen yet
}
const sceneCount = (s) => SCENES.filter((sc) => s >= sc.from - 1e-6).length;
const lightAt = (s) => {
  for (const [a, b, m0, m1] of LIGHT) { if (s < a) return [m0, m0, 0]; if (s <= b) { const k = (s - a) / (b - a); return [m0, m1, k * k * (3 - 2 * k)]; } }
  return ['paz', 'paz', 0];
};
const scrollFraction = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
};
/** The light of the moment and the lamps: each lamp follows its scene up (about a second) and down. */
function lighting(H, K, st) {
  const lit = Object.fromEntries(SCENES.map((sc) => [sc.id, 0]));
  let key = '';
  const step = (s, dt) => {
    const [a, b, k] = lightAt(s), now = `${a}${b}${k.toFixed(3)}`, level = MOODS[a].lamp + (MOODS[b].lamp - MOODS[a].lamp) * k;
    if (now !== key) { H.mixMood(a, b, k); key = now; }
    const ramp = (id, on) => { lit[id] = Math.min(1, Math.max(0, (lit[id] || 0) + (on ? dt : -dt) / 1.1)); };
    SCENES.forEach((sc, i) => ramp(sc.id, i < st.open));
    for (const tr of K.cast.transient) if (tr.id) ramp(tr.id, tr.open);        // a lamp that belongs to one passing piece
    for (const L of K.lamps) { const P = H.lampLights[L.i]; if (P) P.intensity = level * P.userData.k * (lit[L.scene] || 0) ** 2; }
  };
  return { step, reset: () => { key = ''; for (const id in lit) lit[id] = 0; } };
}

/**
 * makeStory(H, K, { film, clock, actors, free }): the story state { s, scene, free, path, onChange(fn), goTo(i), setFree(on) }.
 * film: true runs the progress from the clock (captures, ?film); otherwise from the page's scroll position.
 * clock(t) -> progress at film second t (default: FILM seconds = the whole story).
 */
export function makeStory(H, K, { film = false, clock = (t) => Math.min(1, t / FILM), actors = [], free = null } = {}) {
  const path = makePath(H.frame.aspect < 1), st = { s: 0, scene: 0, open: 0, free: false, path, listeners: [] }, lights = lighting(H, K, st);
  const raise = (n, at, t) => {
    for (; st.open < n; st.open++) foldScene(H, K, SCENES[st.open].id, true);
    for (; st.open > n; st.open--) foldScene(H, K, SCENES[st.open - 1].id, false);
    for (const tr of K.cast.transient) passing(H, tr, at, t);
  };
  if (!film) { history.scrollRestoration = 'manual'; scrollTo(0, 0); }      // a reload starts the story at its first page
  H.onStep((t, dt) => {
    st.s = film ? clock(t) : st.s + (scrollFraction() - st.s) * (1 - Math.pow(1 - SMOOTH, dt * 60));
    const at = st.free ? 1 : st.s, scene = Math.max(0, sceneCount(st.s) - 1);
    raise(sceneCount(at), at, t); lights.step(at, dt);
    for (const act of actors) act(at, t, dt);
    if (scene !== st.scene) { st.scene = scene; st.listeners.forEach((fn) => fn(scene)); }
  });
  H.onRestart(() => { st.s = 0; st.open = 0; st.scene = 0; lights.reset(); for (const tr of K.cast.transient) { tr.open = false; tr.gone = -1; } });
  H.setCameraController((time, dt, ctx) => {
    const guided = path.pose(st.s), c = free ? free.blend(guided, dt) : guided;
    ctx.target.set(...c.at); ctx.camera.position.set(...path.place(c, time)); ctx.camera.lookAt(ctx.target);
    ctx.fitShadow(ctx.lights, ctx.target);
  });
  st.onChange = (fn) => st.listeners.push(fn);
  /** Glide the page to scene i: the smoothed progress does the gliding. */
  st.goTo = (i) => scrollTo({ top: STOPS[i] * (document.documentElement.scrollHeight - innerHeight), behavior: 'smooth' });
  st.setFree = (on) => { st.free = on; free?.set(on, path.pose(st.s)); };
  return st;
}

// Keeps the page fluent on slower devices: a phone draws the same world with a fraction of a laptop's power.
//   1. Resolution follows the device. A touch device starts at a pixel ratio of 1.5 at most; whenever the measured
//      frame rate stays under SLOW_FPS the ratio steps down (never back up: no pumping). The tilt-shift lens blurs
//      most of the frame, so a lower ratio costs little to the eye.
//   2. Pieces far outside the frame are not drawn (the harness draws every piece of the map in every pass).
// ?fps shows the measured frame rate and the current ratio in a corner, to read on the device itself.
const STEPS = [1.5, 1.1, 0.8];                  // pixel ratios below the device's own
const SLOW_FPS = 26, WINDOW = 1.6, WARMUP = 3;  // step down under this rate, measured over WINDOW s, after WARMUP s
const REACH = { wide: 1.0, tall: 1.35 };        // drawn radius round the lens target, in camera distances
const MARGIN = 16;                              // plus this many units: tall pieces and the shadows they throw in

/**
 * How fine the prints need to be on this device. 1 on a desktop; on a touch device, the frame's short side at its
 * starting pixel ratio against the 1080p the prints are sized for (a phone: about 0.6, and the world builds in about
 * two thirds of the time, printing a third of the pixels).
 */
export function printScaleFor() {
  if (!matchMedia('(pointer: coarse)').matches) return 1;
  const side = Math.min(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, STEPS[0]);
  return Math.min(1, Math.max(0.5, side / 1080));
}
/** Run make() with ?res= set (the harness reads the query when it is created), then put the address back as it was. */
export function withPrintScale(scale, make) {
  const url = new URL(location.href), before = location.href;
  if (scale >= 1 || url.searchParams.has('res')) return make();
  url.searchParams.set('res', scale.toFixed(2)); history.replaceState(null, '', url);
  try { return make(); } finally { history.replaceState(null, '', before); }
}

function resolution(H) {
  const base = Math.min(devicePixelRatio || 1, 2), levels = [base, ...STEPS.filter((r) => r < base - 0.05)];
  const touch = matchMedia('(pointer: coarse)').matches, st = { levels, level: touch ? Math.max(0, levels.findIndex((r) => r <= 1.5)) : 0 };
  st.ratio = () => levels[st.level];
  /** Hold the renderer at the current ratio (the harness sets its own on every resize). */
  st.apply = () => {
    const post = window.__papercraft?.post, r = st.ratio();
    if (!post || Math.abs(H.renderer.getPixelRatio() - r) < 0.01) return;
    H.renderer.setPixelRatio(r); H.renderer.setSize(H.frame.w, H.frame.h, false); post.setSize(H.frame.w, H.frame.h);
  };
  st.lower = () => { if (st.level >= levels.length - 1) return false; st.level++; return true; };
  return st;
}
/** The real frame rate, from the wall clock (the harness's own dt is clamped). onSlow() -> true if it changed something. */
function meter(onSlow) {
  const m = { fps: 0, n: 0, span: 0, wait: WARMUP, last: performance.now() };
  m.tick = () => {
    const now = performance.now(), gap = (now - m.last) / 1000;
    m.last = now;
    if (document.hidden || gap > 0.5) return;   // a hidden or stalled tab says nothing about the device
    if (m.wait > 0) { m.wait -= gap; return; }
    m.n++; m.span += gap;
    if (m.span < WINDOW) return;
    m.fps = m.n / m.span; m.n = 0; m.span = 0;
    if (m.fps < SLOW_FPS && onSlow()) m.wait = 1;      // resizing the targets costs a moment of its own: not counted
  };
  return m;
}
/** Hide the pieces far outside the frame. Pieces riding another piece's lid follow their carrier. */
function culling(H, K, story) {
  const pieces = Object.values(K.groups).flat().filter((h) => h.group?.parent === H.scene);
  return () => {
    const T = H.target, lens = H.frame.aspect < 1 ? REACH.tall : REACH.wide;
    const reach = H.camera.position.distanceTo(T) * lens * (story.free ? 1.6 : 1) + MARGIN, r2 = reach * reach;
    for (const h of pieces) { const p = h.group.position, dx = p.x - T.x, dz = p.z - T.z; h.group.visible = dx * dx + dz * dz < r2; }
  };
}
function readout() {
  const el = document.createElement('p');
  el.style.cssText = 'position:fixed;z-index:9;left:8px;bottom:8px;margin:0;padding:4px 8px;font:600 12px/1.3 monospace;color:#fff;background:rgba(0,0,0,0.6)';
  document.body.append(el);
  return (text) => { el.textContent = text; };
}

/** makeQuality(H, K, story, { show }) -> { fps(), ratio() }. Live page only: a capture renders every pixel. */
export function makeQuality(H, K, story, { show = false } = {}) {
  const res = resolution(H), speed = meter(() => res.lower()), cull = culling(H, K, story), print = show ? readout() : null;
  H.onStep(() => {
    speed.tick(); res.apply(); cull();
    print?.(`${speed.fps ? speed.fps.toFixed(0) : '--'} fps · x${res.ratio()} · ${innerWidth}x${innerHeight}`);
  });
  return { fps: () => speed.fps, ratio: () => res.ratio() };
}

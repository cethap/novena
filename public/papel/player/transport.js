// The song's clock and its controls. The clock is the audio element's own time, so the lyrics and the lens can never
// drift from the music. Where the recording is missing (the audio files are not part of the repository) a silent clock
// stands in, so the scene and the karaoke still play. Under ?capture the harness's fixed clock is the song's clock.
const END = 0.08;                 // seconds before the end at which the song counts as finished
const JUMP = 5;                   // seconds an arrow key moves the song

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * The audio element the app lends when it frames the stage: { id, audio, ready } on the parent window, woken by the tap
 * that opened the song (src/components/villancicos/songAudio.js), so the song can start with no tap here. Null when
 * the stage is on its own or the app holds another song.
 */
function lentAudio(id) {
  try { const lent = parent !== window && parent.__papelAudio; return lent && lent.id === id ? lent : null; } catch { return null; }
}
function audioSource(url, lent) {
  const audio = lent ? lent.audio : Object.assign(new Audio(), { preload: 'auto', src: url }), ready = lent ? lent.ready : Promise.resolve();
  return { audio, time: () => audio.currentTime, playing: () => !audio.paused && !audio.ended, play: () => ready.then(() => audio.play()),
    pause: () => audio.pause(), seek: (t) => { audio.currentTime = t; }, tick() {} };
}
function silentSource(duration, from = 0) {
  const c = { t: from, on: false, last: performance.now() };
  const tick = () => {
    const now = performance.now();
    if (c.on) c.t = Math.min(duration, c.t + (now - c.last) / 1000);
    if (c.t >= duration) c.on = false;
    c.last = now;
  };
  return { time: () => c.t, playing: () => c.on, play: () => { c.on = true; c.last = performance.now(); return Promise.resolve(); },
    pause: () => { c.on = false; }, seek: (t) => { c.t = t; }, tick };
}
/** Under ?capture: the harness clock is the song, there is nothing to press. */
function filmTransport(H) {
  const st = { t: 0 };
  H.onStep((t) => { st.t = t; });
  H.onRestart(() => { st.t = 0; });
  return { time: () => st.t, start() {} };
}
const tell = (state, id) => { if (parent !== window) parent.postMessage({ type: 'papel', state, song: id }, location.origin); };

/** Draw the controls from the clock: the button's state, the bar, the time, and the end of the song. */
function refresh(ui, st, song) {
  const t = st.src.time(), playing = st.src.playing(), ended = t >= song.duration - END;
  document.body.classList.toggle('playing', playing);
  document.body.classList.toggle('ended', ended && !playing);
  ui.play.setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir');
  if (!st.dragging) ui.seek.value = String(t);
  ui.seek.style.setProperty('--at', (100 * t / song.duration).toFixed(2) + '%');
  ui.time.textContent = `${clock(t)} / ${clock(song.duration)}`;
  if (ended && !st.ended) tell('ended', song.id);
  st.ended = ended;
}
function wire(ui, st, song) {
  const begun = () => { document.body.classList.remove('ask'); document.body.classList.add('begun'); };
  const play = () => st.src.play().then(begun).catch(() => document.body.classList.add('ask'));
  const toggle = () => (st.src.playing() ? st.src.pause() : play());
  const seek = (t) => st.src.seek(Math.min(song.duration - END * 2, Math.max(0, t)));
  ui.play.addEventListener('click', toggle);
  ui.start.addEventListener('click', play);
  ui.again.addEventListener('click', () => { seek(0); play(); });
  ui.seek.addEventListener('input', () => { st.dragging = true; seek(Number(ui.seek.value)); });
  ui.seek.addEventListener('change', () => { st.dragging = false; });
  // in the capture phase, and no further: the harness wakes its own paper sounds on any key, and here the song leads alone
  addEventListener('keydown', (e) => {
    e.stopImmediatePropagation();
    const keys = { ' ': toggle, ArrowRight: () => seek(st.src.time() + JUMP), ArrowLeft: () => seek(st.src.time() - JUMP) };
    if (keys[e.key] && e.target === document.body) { e.preventDefault(); keys[e.key](); }
  }, true);
  return play;
}

/**
 * makeTransport(H, song, { capture }) -> { time(), start() }. time(): the song's second. start(): try to play at once
 * (a browser that wants a gesture first shows the "Tocar" button instead).
 */
export function makeTransport(H, song, { capture = false } = {}) {
  if (capture) return filmTransport(H);
  const $ = (id) => document.getElementById(id);
  const ui = { play: $('play'), start: $('start'), again: $('again'), seek: $('seek'), time: $('time') };
  const st = { src: audioSource(song.audio, lentAudio(song.id)), dragging: false, ended: false }, { audio } = st.src;
  ui.seek.max = String(song.duration);
  // no recording: the scene and the lyrics go on over a silent clock, and the page says so
  const silent = () => { st.src = silentSource(song.duration, 0); document.body.classList.add('silent'); };
  audio.addEventListener('error', silent);
  if (audio.error) silent();                     // a lent element may have failed before the stage was built
  addEventListener('pagehide', () => audio.removeEventListener('error', silent));
  const play = wire(ui, st, song);
  H.onStep(() => { st.src.tick(); refresh(ui, st, song); });
  return { time: () => st.src.time(), start: play };
}

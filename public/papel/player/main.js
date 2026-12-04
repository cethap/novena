// A villancico sung in the paper Bethlehem. ?v=<id> names the song (songs/<id>.json: title, duration, the story's
// route, the lens's shots and the timed lines; its recording is audio/<id>.mp3). The song's clock drives everything:
// how far the story has risen, where the lens looks and which word is lit.
// ?capture runs on the harness's fixed clock with no sound, so `time=` stills and films are deterministic.
import { buildWorld } from './world.js';
import { makeRoute } from './route.js';
import { makeCamera } from './camera.js';
import { makeKaraoke } from './karaoke.js';
import { makeTransport } from './transport.js';
import { makeFish } from './fish.js';
import { makeStory } from '../world/story.js';
import { makeActors } from '../world/actors.js';
import { makeLife } from '../world/life.js';
import { makeQuality } from '../world/quality.js';

const Q = new URLSearchParams(location.search), capture = Q.has('capture');
const SONG_ID = /^[a-z0-9-]{1,40}$/;             // a file name of songs/, never a path
document.body.classList.toggle('capture', capture);

async function loadSong(id) {
  if (!SONG_ID.test(id || '')) throw new Error('villancico: no song named');
  const res = await fetch(`./songs/${id}.json`);
  if (!res.ok) throw new Error(`villancico: songs/${id}.json answered ${res.status}`);
  return { id, audio: `./audio/${id}.mp3`, ...(await res.json()) };
}
/** Let the page draw its opening card before the world is built (the build holds the page for a few seconds). */
const painted = () => new Promise((done) => { requestAnimationFrame(() => setTimeout(done, 40)); });

/** Build the world and tie the story, the lens and the lyrics to the song's clock. */
function stage(song) {
  const { H, K } = buildWorld({ capture }), transport = makeTransport(H, song, { capture }), route = makeRoute(song.route);
  makeFish(H, K);                                // before the story: the shoal rises with its scene like every piece
  const step = { dt: 1 / 60 };
  H.onStep((_t, dt) => { step.dt = dt; });
  const story = makeStory(H, K, { film: true, clock: () => route.at(transport.time(), step.dt), actors: makeActors(H, K.cast) });
  makeLife(H, K.cast);
  const camera = makeCamera(H, K.cast, song.shots, transport.time);
  makeKaraoke(H, song, transport.time);
  H.onRestart(() => { route.reset(); camera.reset(); });
  if (!capture) makeQuality(H, K, story, { show: Q.has('fps') });
  H.start();
  window.__villancico = { H, K, story, song, transport };
  return transport;
}

async function boot() {
  let song;
  try { song = await loadSong(Q.get('v')); } catch (err) { console.warn(err); document.body.classList.add('missing'); return; }
  document.title = `${song.title} · Villancico de papel`;
  document.getElementById('title').textContent = song.title;
  await painted();
  const transport = stage(song);
  document.body.classList.add('ready');
  transport.start();
}
boot();

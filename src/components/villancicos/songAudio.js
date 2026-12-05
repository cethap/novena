// The sound of the villancico that is playing, owned by the app and lent to the paper stage. A browser lets a page
// start sound only from a tap, and the stage is built in its own frame seconds after the tap on the villancico's
// card: too late to count. So the tap wakes this audio element here, and the stage (public/papel/player/transport.js)
// finds it as window.__papelAudio and starts the song by itself once the scene is ready.
let audio = null;

/**
 * Call inside a tap handler. Leaves the song loading, paused and at its start, ready to be played without a tap.
 * Everything happens inside the tap, with nothing left for later: a play() answered by a pause() in the same breath
 * is enough for the browser to remember the tap. (Waiting for a muted play() to begin before pausing it could land
 * at the very moment the stage starts the song, and an iPhone was left sounding while it reported a paused song.)
 */
export function primeSong(id) {
    audio ??= new Audio();
    Object.assign(audio, { preload: 'auto', muted: false, src: `/papel/audio/${id}.mp3` });
    const woken = audio.play();
    audio.pause();
    woken?.catch(() => {});       // the pause() above cancels this play(): that is the plan, not a failure
    window.__papelAudio = { id, audio, ready: Promise.resolve() };
}

/** Stops the sound when the player closes: the stage's frame is gone and this element outlives it. */
export function releaseSong() {
    audio?.pause();
    window.__papelAudio = null;
}

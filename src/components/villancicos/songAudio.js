// The sound of the villancico that is playing, owned by the app and lent to the paper stage. A browser lets a page
// start sound only from a tap, and the stage is built in its own frame seconds after the tap on the villancico's
// card: too late to count. So the tap wakes this audio element here, and the stage (public/papel/player/transport.js)
// finds it as window.__papelAudio and starts the song by itself once the scene is ready.
let audio = null;

/** Call inside a tap handler. Leaves the song loaded, silent and at its start, ready to be played without a tap. */
export function primeSong(id) {
    audio ??= new Audio();
    Object.assign(audio, { preload: 'auto', muted: true, src: `/papel/audio/${id}.mp3` });
    const rest = () => { audio.pause(); audio.currentTime = 0; audio.muted = false; };
    window.__papelAudio = { id, audio, ready: audio.play().then(rest, rest) };
}

/** Stops the sound when the player closes: the stage's frame is gone and this element outlives it. */
export function releaseSong() {
    audio?.pause();
    window.__papelAudio = null;
}

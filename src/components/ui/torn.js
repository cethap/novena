// A picture torn out of its sheet by hand, as CSS clip-paths. The outline is not a rectangle: it goes round the
// picture like a pebble, bulging and biting unevenly, with the small roughness of torn fibre on top. It is drawn
// from the picture's name, so every picture has its own shape and keeps it from one visit to the next.

const TURN = Math.PI * 2;
const hash = (text) => [...text].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

function generator(seed) {
    let state = seed >>> 0;
    return () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 4294967296;
    };
}

/** A smooth closed wobble around the outline, 0..1: a few sine waves of the given turns with random phases. */
function wobble(random, turns) {
    const waves = turns.map((count) => ({ count, phase: random() * TURN, gain: 1 / Math.sqrt(count) }));
    const total = waves.reduce((sum, wave) => sum + wave.gain, 0);
    return (angle) => waves.reduce((sum, wave) => sum + wave.gain * (0.5 + 0.5 * Math.sin(angle * wave.count + wave.phase)), 0) / total;
}

/** A point of a rounded box (a superellipse) at `angle`, scaled by `reach`, in percent of the picture's box. */
function boxPoint(angle, reach, roundness) {
    const corner = (value) => Math.sign(value) * Math.abs(value) ** (2 / roundness);
    const px = 50 + 50 * reach * corner(Math.cos(angle));
    const py = 50 + 50 * reach * corner(Math.sin(angle));
    return `${px.toFixed(2)}% ${py.toFixed(2)}%`;
}

/**
 * The two outlines of a torn picture, as `polygon(...)` values: `sheet` is the paper and `print` the picture on it,
 * a little further in, so the white core of the paper shows as an uneven rim.
 */
export function tornOutlines(seed, { points = 150, bite = 0.13, rim = 0.02 } = {}) {
    const random = generator(hash(seed));
    const roundness = 2.9 + random() * 0.9;          // 2 is an ellipse, large is a square
    const lazy = wobble(random, [1, 2, 3, 5]);        // the hand wandering
    const rough = wobble(random, [17, 29, 43]);       // the fibre giving way
    const core = wobble(random, [4, 7, 11]);          // how much white shows

    const sheet = [];
    const print = [];
    for (let i = 0; i < points; i += 1) {
        const angle = (i / points) * TURN;
        const reach = 1 - bite * lazy(angle) - 0.012 * rough(angle) - 0.004 * random();
        sheet.push(boxPoint(angle, reach, roundness));
        print.push(boxPoint(angle, reach - rim * (0.35 + core(angle)) - 0.003 * random(), roundness));
    }
    return { sheet: `polygon(${sheet.join(', ')})`, print: `polygon(${print.join(', ')})` };
}

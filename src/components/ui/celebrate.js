import confetti from 'canvas-confetti';

const GOLD = ['#e2a630', '#f3cf73', '#fbe9b0'];
const LIGHTS = ['#f3cf73', '#aa3a2a', '#2c523e', '#ffffff'];   // candle gold, terracotta, pine, snow

// what every piece shares: it leaves the top of the page and falls slowly, like paper stars let go by hand
const FALL = { angle: 270, spread: 80, startVelocity: 14, decay: 0.93, gravity: 0.32, ticks: 340, zIndex: 40, disableForReducedMotion: true };

/** A soft December greeting when a prayer opens: three small gusts of golden stars and tiny lights from above. */
export function starShower() {
    [0.22, 0.5, 0.78].forEach((x, gust) => {
        setTimeout(() => {
            const origin = { x, y: -0.04 };
            confetti({ ...FALL, origin, particleCount: 9, shapes: ['star'], colors: GOLD, scalar: 0.95, drift: (gust - 1) * 0.25 });
            confetti({ ...FALL, origin, particleCount: 7, shapes: ['circle'], colors: LIGHTS, scalar: 0.4, drift: (1 - gust) * 0.2 });
        }, gust * 260);
    });
}

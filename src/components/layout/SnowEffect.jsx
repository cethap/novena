import { useEffect, useRef } from 'react';

// Snow on one canvas over the page. Each flake is a soft round dot at its own depth: the far ones are small, slow and
// faint, the few near ones bigger, faster and clearer. Every flake sways on its own while a slow wind pushes them all.
// On a light page a white flake cannot be seen, so there it carries a cool shadow round a bright centre.

const AREA_PER_FLAKE = 15000;   // one flake for this many CSS pixels of window
const MAX_FLAKES = 120;
const SPRITE = 48;              // pixels of a flake's picture
const OFF = 14;                 // a flake is born and dies this far outside the window

/** A round dot in the middle of the picture. dot: { radius, solid (0..1 of the radius, where it starts to fade), colours: [centre, at solid, edge] }. */
function softDot(ctx, half, dot) {
    const fill = ctx.createRadialGradient(half, half, 0, half, half, dot.radius), [centre, body, edge] = dot.colours;
    fill.addColorStop(0, centre); fill.addColorStop(dot.solid, body); fill.addColorStop(1, edge);
    ctx.fillStyle = fill;
    ctx.beginPath(); ctx.arc(half, half, dot.radius, 0, Math.PI * 2); ctx.fill();
}
/** The flake of a dark page: a point of light. */
function glowFlake(ctx, half) {
    softDot(ctx, half, { radius: half, solid: 0.3, colours: ['rgba(255, 255, 255, 1)', 'rgba(255, 255, 255, 0.92)', 'rgba(218, 230, 255, 0)'] });
}
/** The flake of a light page: a white dot over the soft cool shadow it throws, like a dot of paper on the sheet. */
function shadedFlake(ctx, half) {
    ctx.shadowColor = 'rgba(64, 84, 128, 0.78)'; ctx.shadowBlur = SPRITE * 0.16; ctx.shadowOffsetY = SPRITE * 0.07;
    softDot(ctx, half, { radius: half * 0.52, solid: 0.72, colours: ['rgba(255, 255, 255, 1)', 'rgba(250, 252, 255, 1)', 'rgba(236, 242, 252, 0.9)'] });
}

/** One flake painted once, to be stamped at any size. */
function flakeSprite(paintFlake) {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = SPRITE;
    paintFlake(sprite.getContext('2d'), SPRITE / 2);
    return sprite;
}

/** A flake at depth z (0 far, 1 near). anywhere: already in the air when the page opens, not waiting above it. */
function newFlake(w, h, anywhere) {
    const z = Math.random() ** 1.8;     // most of the snow is far away
    return {
        z, x: Math.random() * w, y: anywhere ? Math.random() * h : -OFF,
        size: 5 + z * 15, speed: 20 + z * 46, alpha: 0.45 + z * 0.5,
        sway: 4 + Math.random() * 15, rate: 0.5 + Math.random() * 0.9, phase: Math.random() * Math.PI * 2,
    };
}

function fall(flake, dt, wind, { w, h }) {
    flake.y += flake.speed * dt;
    flake.x += wind * (0.35 + flake.z) * dt;
    if (flake.y > h + OFF) Object.assign(flake, newFlake(w, h, false));
    if (flake.x < -OFF) flake.x += w + OFF * 2;
    else if (flake.x > w + OFF) flake.x -= w + OFF * 2;
}

function paint(ctx, flake, sprite, t) {
    const x = flake.x + Math.sin(flake.phase + t * flake.rate) * flake.sway;
    ctx.globalAlpha = flake.alpha;
    ctx.drawImage(sprite, x - flake.size / 2, flake.y - flake.size / 2, flake.size, flake.size);
}

/** Starts the snowfall on the canvas; returns the function that stops it. */
function runSnow(canvas) {
    const ctx = canvas.getContext('2d'), st = { w: 0, h: 0, flakes: [], last: 0, raf: 0 };
    const sprites = { night: flakeSprite(glowFlake), day: flakeSprite(shadedFlake) };
    const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        st.w = window.innerWidth; st.h = window.innerHeight;
        canvas.width = st.w * ratio; canvas.height = st.h * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        const wanted = Math.min(MAX_FLAKES, Math.round((st.w * st.h) / AREA_PER_FLAKE));
        while (st.flakes.length < wanted) st.flakes.push(newFlake(st.w, st.h, true));
        st.flakes.length = wanted;
    };
    const frame = (now) => {
        const t = now / 1000, dt = Math.min(0.05, t - (st.last || t));
        const wind = Math.sin(t * 0.11) * 14 + Math.sin(t * 0.37) * 5;
        const sprite = document.body.classList.contains('night-mode') ? sprites.night : sprites.day;
        st.last = t;
        ctx.clearRect(0, 0, st.w, st.h);
        for (const flake of st.flakes) { fall(flake, dt, wind, st); paint(ctx, flake, sprite, t); }
        st.raf = requestAnimationFrame(frame);
    };
    resize();
    window.addEventListener('resize', resize);
    st.raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(st.raf); window.removeEventListener('resize', resize); };
}

export default function SnowEffect() {
    const canvas = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        return runSnow(canvas.current);
    }, []);

    // Above the page, and never in the way of a tap
    return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] h-full w-full" />;
}

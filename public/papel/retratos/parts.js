// The printed cards of a portrait doll. Unlike the small figures of the villancico world (world/figure-parts.js),
// these are seen close: a big round head, rosy cheeks, a bell-shaped robe, every card cut from one drawing.
// A spec `s` describes one character: { h (robe height), w (hem width), robe, trim, skin, hair, top, eyes, mouth, ... }.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from '../world/palette.js';

export const D = P2.draw2;
/** One drawing, cut and printed, traced finer than the world's pieces: these cards fill the frame. */
export const cut = (draw, w, h, name = '') => P2.drawnPiece(draw, { w, h, res: 110, simplify: 0.7, name });
/** A printed line (never part of the cut): colour and width in card units. */
export const pen = (g, ink, col, width) => { g.strokeStyle = ink(col, 'print'); g.lineWidth = width; g.lineCap = 'round'; };
export const curve = (g, [x, y, r], a0, a1) => { g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); };

/** The head card's own frame: the face is an ellipse round (0, HEAD.y); the card's base is the chin. */
export const HEAD = { y: 1.05, rx: 0.95, ry: 0.9, lift: 0.22 };
/** Height of the head's centre above the doll's base. */
export const headY = (s) => s.h - HEAD.lift + HEAD.y;

const EYES = {
  happy: (g, x, y) => curve(g, [x, y - 0.07, 0.13], 0.4, Math.PI - 0.4),
  sleep: (g, x, y) => curve(g, [x, y + 0.07, 0.13], Math.PI + 0.4, 2 * Math.PI - 0.4),
  open: (g, x, y) => { D.ell(g, x, y, 0.085, 0.11); },
};
const MOUTHS = {
  smile: (g, ink, y, col) => { pen(g, ink, col, 0.055); curve(g, [0, y, 0.17], Math.PI + 0.55, 2 * Math.PI - 0.55); },
  sing: (g, ink, y) => {
    g.fillStyle = ink('#7a2630', 'print'); D.ell(g, 0, y - 0.16, 0.15, 0.18);
    g.fillStyle = ink('#e8908c', 'print'); D.ell(g, 0, y - 0.27, 0.09, 0.06);
  },
};

function beard(g, ink, s) {
  const y = HEAD.y, low = -0.25 - (s.beardLong || 0);
  g.fillStyle = ink(s.beard);
  g.beginPath(); g.moveTo(-0.96, y + 0.15); g.bezierCurveTo(-1, low, 1, low, 0.96, y + 0.15); g.quadraticCurveTo(0, y - 0.75, -0.96, y + 0.15); g.fill();
  g.fillStyle = ink(P2.shade(s.beard, 0.12)); P2.fillLeaf(g, 0.02, y - 0.3, 0.46, -0.3, 0.3); P2.fillLeaf(g, -0.02, y - 0.3, 0.46, Math.PI + 0.3, 0.3);
}
function features(g, ink, s) {
  const y = HEAD.y - 0.1, eye = EYES[s.eyes || 'happy'];
  g.fillStyle = ink(P2.mix(s.skin, '#e2687a', 0.5), 'print'); for (const sd of [-1, 1]) D.ell(g, sd * 0.57, y - 0.2, 0.17, 0.11);
  pen(g, ink, C.ink, 0.065); g.fillStyle = ink(C.ink, 'print');
  for (const sd of [-1, 1]) eye(g, sd * 0.37, y);
  if (s.eyes === 'open') { g.fillStyle = ink('#ffffff', 'print'); for (const sd of [-1, 1]) D.ell(g, sd * 0.37 + 0.03, y + 0.04, 0.03, 0.03); }
  MOUTHS[s.mouth || 'smile'](g, ink, y - (s.beard ? 0.3 : 0.2), s.beard ? P2.shade(s.beard, -0.5) : '#8a3b3b');
}
export const head = (s) => cut((g, ink) => {
  g.fillStyle = ink(s.skin); D.ell(g, 0, HEAD.y, HEAD.rx, HEAD.ry);
  if (s.beard) beard(g, ink, s);
  features(g, ink, s);
}, 2.4, 2.3, 'head');

/** The hair behind the head: a cap a little larger than the face; pigtails or a long fall on request. */
export const hairBack = (s) => cut((g, ink) => {
  const y = HEAD.y + 0.08;
  g.fillStyle = ink(s.hair); D.ell(g, 0, y, 1.06, 1.0);
  if (s.pigtails) for (const sd of [-1, 1]) D.ell(g, sd * 1.16, y - 0.42, 0.36, 0.42);
  if (s.pigtails) { g.fillStyle = ink(s.bow || C.crimson); for (const sd of [-1, 1]) D.ell(g, sd * 1.0, y - 0.1, 0.16, 0.13); }
}, 3.4, 2.4, 'hair');

/** A crescent over the brow: outer edge round the head, inner edge a curve through `dip` above the head's centre. */
function crescent(g, w, rise, dip) {
  const y = HEAD.y - 0.15;
  g.beginPath(); g.moveTo(-w, y); g.bezierCurveTo(-w * 1.08, y + rise, w * 1.08, y + rise, w, y); g.quadraticCurveTo(0, y + dip, -w, y); g.fill();
}
/** A cap of hair with a scalloped fringe. */
function fringe(g, ink, s) {
  const y = HEAD.y;
  g.fillStyle = ink(s.hair);
  g.beginPath(); g.moveTo(-0.99, y + 0.05); g.bezierCurveTo(-1.08, y + 1.3, 1.08, y + 1.3, 0.99, y + 0.05);
  g.quadraticCurveTo(0.8, y + 0.62, 0.5, y + 0.54); g.quadraticCurveTo(0.25, y + 0.84, 0, y + 0.6);
  g.quadraticCurveTo(-0.25, y + 0.84, -0.5, y + 0.54); g.quadraticCurveTo(-0.8, y + 0.62, -0.99, y + 0.05); g.fill();
}
const TOPS = {
  hair: fringe,
  /** Mary's veil over parted hair, a white band under the blue. */
  veil(g, ink, s) {
    g.fillStyle = ink(s.hair); crescent(g, 0.97, 1.5, 1.05);
    g.fillStyle = ink(s.band || C.maryWhite); crescent(g, 1.03, 1.56, 1.3);
    g.fillStyle = ink(s.mantle); crescent(g, 1.1, 1.62, 1.52);
  },
  /** A headcloth held by a cord. */
  scarf(g, ink, s) {
    g.fillStyle = ink(s.mantle); crescent(g, 1.08, 1.6, 1.22);
    g.fillStyle = ink(s.cord || C.ink, 'print'); D.rect(g, -0.7, HEAD.y + 0.6, 1.4, 0.1, 0.05);
  },
  /** A gold crown over the hair. */
  crown(g, ink, s) {
    const y = HEAD.y;
    fringe(g, ink, s);
    g.fillStyle = ink(C.gold); D.poly(g, [[-0.6, y + 0.74], [0.6, y + 0.74], [0.72, y + 1.34], [0.36, y + 1.04], [0, y + 1.42], [-0.36, y + 1.04], [-0.72, y + 1.34]]);
    g.fillStyle = ink(s.jewel || C.crimson, 'print'); for (const x of [-0.36, 0, 0.36]) D.ell(g, x, y + 0.88, 0.07, 0.08);
  },
  /** A baby's single curl. */
  curl(g, ink, s) { g.fillStyle = ink(s.hair); P2.fillLimb(g, -0.1, HEAD.y + 0.8, 0.3, HEAD.y + 1.1, 0.2, HEAD.y + 0.7, 0.2, 0.1); },
};
/** The card in front of the brow: hair, veil, headcloth or crown. */
export const top = (s) => cut((g, ink) => TOPS[s.top](g, ink, s), 2.7, 2.7, s.top);

function bellPath(g, w, h, t) {
  g.beginPath(); g.moveTo(-t, h);
  g.bezierCurveTo(-t - 0.12, h * 0.5, -w / 2 - 0.1, h * 0.36, -w / 2, 0.3); g.quadraticCurveTo(-w / 2, 0.03, -w / 2 + 0.3, 0.03);
  g.lineTo(w / 2 - 0.3, 0.03); g.quadraticCurveTo(w / 2, 0.03, w / 2, 0.3);
  g.bezierCurveTo(w / 2 + 0.1, h * 0.36, t + 0.12, h * 0.5, t, h); g.quadraticCurveTo(0, h + 0.24, -t, h);
}
function robePrint(g, ink, s) {
  const { w, h } = s;
  if (s.stripes) { pen(g, ink, s.stripes, 0.11); for (const k of [-0.62, -0.22, 0.22, 0.62]) { g.beginPath(); g.moveTo(k * 0.5, h - 0.12); g.lineTo(k * w * 0.45, 0.5); g.stroke(); } }
  g.fillStyle = ink(s.dots || s.trim, 'print');
  if (s.dots) for (let i = 0; i < 10; i++) D.ell(g, ((i % 5) - 2) * w * 0.17 * (i < 5 ? 1 : 0.72), i < 5 ? 0.78 : 1.36, 0.07, 0.07);
  g.fillStyle = ink(s.hem || s.trim, 'print'); D.rect(g, -w / 2 + 0.07, 0.1, w - 0.14, 0.24, 0.12);
  for (let i = 0, n = Math.round(w * 2.6); i < n; i++) D.ell(g, -w / 2 + 0.3 + (i * (w - 0.6)) / (n - 1), 0.42, 0.09, 0.08);
}
/** The robe: one bell from the shoulders to a wide rounded hem, a scalloped hem band, a collar. */
export const robe = (s) => cut((g, ink) => {
  g.fillStyle = ink(s.robe); bellPath(g, s.w, s.h, 0.56); g.fill();
  robePrint(g, ink, s);
  g.fillStyle = ink(s.collar || s.trim); D.ell(g, 0, s.h - 0.02, 0.46, 0.17);
}, s.w + 0.4, s.h + 0.4, 'robe');

function mantlePath(g, s) {
  const hy = headY(s), w = s.w / 2 + 0.34;
  g.beginPath(); g.moveTo(-w, 0.03); g.bezierCurveTo(-w - 0.1, s.h * 0.6, -1.24, hy - 0.9, -1.18, hy);
  g.bezierCurveTo(-1.24, hy + 1.5, 1.24, hy + 1.5, 1.18, hy); g.bezierCurveTo(1.24, hy - 0.9, w + 0.1, s.h * 0.6, w, 0.03); g.closePath();
}
/** The mantle behind the body: a hood round the head falling to the ground, a trimmed edge, printed stars. */
export const mantle = (s) => cut((g, ink) => {
  const r = P2.rng(s.seed || 3), w = s.w / 2 + 0.34;
  g.fillStyle = ink(s.mantle); mantlePath(g, s); g.fill();
  pen(g, ink, s.mantleTrim || C.gold, 0.14); mantlePath(g, s); g.stroke();
  g.fillStyle = ink(s.mantleTrim || C.goldPale, 'print');
  for (let i = 0; i < 14; i++) { const sd = i % 2 ? 1 : -1, y = 0.4 + r() * s.h * 0.9; D.ell(g, sd * (w - 0.2 - r() * 0.34) * (1 - y / (s.h * 3.4)), y, 0.05, 0.05); }
}, s.w + 1.5, headY(s) + 1.5, 'mantle');

/** Arm poses: per side, the sleeve's bend and its cuff, relative to the shoulder line (x outward, y from the robe's top). */
const POSES = {
  pray: { joined: true, arm: [0.84, -0.95, 0.14, -0.86], hands: 'up' },
  hold: { joined: true, arm: [0.98, -1.3, -0.1, -1.22] },
  staff: { arms: [[0.82, -1.0, 0.66, -1.42], [1.0, -0.4, 1.22, -0.78]] },
  open: { arms: [[1.12, -0.52, 1.34, 0.2], [1.12, -0.52, 1.34, 0.2]] },
  wave: { arms: [[0.82, -1.0, 0.66, -1.42], [1.12, -0.52, 1.34, 0.2]] },
};
function sleeve({ g, ink, s }, sd, [cx, cy, ex, ey]) {
  const y0 = s.h - 0.32, X = sd * ex, Y = s.h + ey, L = Math.hypot(ex - cx, ey - cy) || 1;
  g.fillStyle = ink(P2.shade(s.sleeve || s.robe, -0.07)); P2.fillLimb(g, sd * 0.5, y0, sd * cx, s.h + cy, X, Y, 0.56, 0.42);
  g.fillStyle = ink(s.skin); D.ell(g, X + sd * (ex - cx) / L * 0.2, Y + (ey - cy) / L * 0.2, 0.18, 0.17);
  g.fillStyle = ink(s.cuff || s.trim); D.ell(g, X, Y, 0.24, 0.21);
}
/** The arm cards: one card when the hands meet (praying, holding), else one card a side. */
export function arms(s) {
  const pose = POSES[s.pose || 'pray'], box = [3.6, s.h + 0.8];
  if (!pose.joined) return [-1, 1].map((sd, i) => cut((g, ink) => sleeve({ g, ink, s }, sd, pose.arms[i]), ...box, `arm ${i}`));
  return [cut((g, ink) => {
    for (const sd of [-1, 1]) sleeve({ g, ink, s }, sd, pose.arm);
    if (pose.hands !== 'up') return;
    g.fillStyle = ink(s.skin); for (const sd of [-1, 1]) P2.fillLeaf(g, sd * 0.03, s.h - 0.9, 0.56, Math.PI / 2 - sd * 0.1, 0.24);
  }, ...box, 'arms')];
}

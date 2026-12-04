// What the portrait dolls hold and stand beside: halos, the crib, a flowering staff, a candle, a book, instruments, wings.
// Each returns [outline, print] for one card unless it says otherwise.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from '../world/palette.js';
import { lit } from '../world/props.js';
import { D, cut, pen } from './parts.js';

const line = (g, [x0, y0, x1, y1]) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };

/** A halo: a scalloped gold disc with a paler heart and printed rays; its heart glows. Centre at (0, r * 1.05). */
export const halo = (r = 1.4) => lit(cut((g, ink) => {
  const cy = r * 1.05;
  g.fillStyle = ink(C.gold); D.poly(g, Array.from({ length: 96 }, (_, i) => { const a = (i / 96) * Math.PI * 2, k = r * (1 + 0.045 * Math.cos(a * 16)); return [Math.cos(a) * k, cy + Math.sin(a) * k]; }));
  g.fillStyle = ink(C.goldPale); D.ell(g, 0, cy, r * 0.8, r * 0.8);
  g.fillStyle = ink(C.gold, 'print'); for (let i = 0; i < 16; i++) P2.fillLeaf(g, 0, cy, r * 0.74, (i * Math.PI) / 8, 0.06);
}, r * 2.4, r * 2.4, 'halo'), (g) => { g.globalAlpha = 0.3; g.beginPath(); g.arc(0, r * 1.05, r * 0.8, 0, 7); g.fill(); });

/** Joseph's staff in flower: a stick, three lily petals, two leaves. */
export const lilyStaff = (h = 4.4) => cut((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.rect(g, -0.08, 0, 0.16, h - 0.5, 0.07);
  g.fillStyle = ink(C.palm); P2.fillLeaf(g, 0, h - 1.2, 0.7, 0.5, 0.26); P2.fillLeaf(g, 0, h - 1.5, 0.7, Math.PI - 0.5, 0.26);
  g.fillStyle = ink(C.maryWhite); for (const a of [1.0, Math.PI / 2, Math.PI - 1.0]) P2.fillLeaf(g, 0, h - 0.62, 0.72, a, 0.34);
  g.fillStyle = ink(C.gold, 'print'); for (const x of [-0.1, 0, 0.1]) D.ell(g, x, h - 0.34 + Math.abs(x), 0.045, 0.045);
}, 1.8, h + 0.3, 'lily staff');

/** A lit candle on a dish; flame() is its own glowing card. */
export const candle = (h = 1.8) => cut((g, ink) => {
  g.fillStyle = ink(C.goldDeep); D.ell(g, 0, 0.12, 0.62, 0.12); D.rect(g, -0.16, 0.1, 0.32, 0.22, 0.05);
  g.fillStyle = ink(C.cream); D.rect(g, -0.2, 0.26, 0.4, h - 0.26, 0.08);
  g.fillStyle = ink(P2.shade(C.cream, -0.14), 'print'); D.ell(g, -0.1, h - 0.3, 0.06, 0.2); D.rect(g, -0.02, h - 0.02, 0.04, 0.14);
}, 1.5, h + 0.3, 'candle');
export const flame = (h = 0.8) => lit(cut((g, ink) => {
  g.fillStyle = ink(C.fire); P2.fillLeaf(g, 0, 0, h, Math.PI / 2, 0.34);
  g.fillStyle = ink(C.fireHot); P2.fillLeaf(g, 0, 0.05, h * 0.6, Math.PI / 2, 0.3);
}, h, h + 0.1, 'flame'), (g) => P2.fillLeaf(g, 0, 0, h * 0.92, Math.PI / 2, 0.3));

/** An open book held to the chest: a red cover, two cream pages, printed lines. */
export const book = (w = 1.5) => cut((g, ink) => {
  g.fillStyle = ink(C.crimson); D.poly(g, [[-w / 2, 0.06], [w / 2, 0.06], [w / 2 + 0.06, 0.92], [0, 0.82], [-w / 2 - 0.06, 0.92]]);
  g.fillStyle = ink(C.cream); for (const sd of [-1, 1]) D.poly(g, [[sd * 0.03, 0.14], [sd * (w / 2 - 0.07), 0.16], [sd * (w / 2 - 0.02), 0.86], [sd * 0.03, 0.76]]);
  pen(g, ink, P2.shade(C.cream, -0.3), 0.03);
  for (const sd of [-1, 1]) for (const y of [0.3, 0.44, 0.58]) line(g, [sd * 0.16, y, sd * (w / 2 - 0.2), y + 0.04]);
}, w + 0.4, 1.1, 'book');

/** A drum with a zigzag band and two sticks. */
export const drum = () => cut((g, ink) => {
  g.fillStyle = ink(C.woodLight); for (const sd of [-1, 1]) P2.fillLimb(g, sd * 0.2, 0.9, sd * 0.5, 1.2, sd * 0.86, 1.5, 0.09, 0.09);
  g.fillStyle = ink(C.crimson); D.rect(g, -0.62, 0.04, 1.24, 0.92, 0.14);
  g.fillStyle = ink(C.cream); D.ell(g, 0, 0.94, 0.62, 0.17);
  g.fillStyle = ink(C.gold, 'print'); D.rect(g, -0.62, 0.1, 1.24, 0.1); D.rect(g, -0.62, 0.68, 1.24, 0.1);
  pen(g, ink, C.goldPale, 0.05); for (let i = 0; i < 6; i++) line(g, [-0.6 + i * 0.2, i % 2 ? 0.66 : 0.22, -0.4 + i * 0.2, i % 2 ? 0.22 : 0.66]);
}, 2.0, 1.8, 'drum');

/** A pair of maracas, crossed. */
export const maracas = () => cut((g, ink) => {
  for (const [sd, col] of [[-1, C.crimson], [1, C.emerald]]) {
    g.fillStyle = ink(C.woodLight); P2.fillLimb(g, sd * 0.06, 0.06, sd * 0.2, 0.45, sd * 0.36, 0.82, 0.12, 0.1);
    g.fillStyle = ink(col); D.ell(g, sd * 0.46, 1.06, 0.34, 0.38, -sd * 0.4);
    g.fillStyle = ink(C.goldPale, 'print'); D.ell(g, sd * 0.4, 0.94, 0.3, 0.05, -sd * 0.4); for (const k of [-1, 0, 1]) D.ell(g, sd * 0.5 + k * 0.12, 1.18, 0.04, 0.04);
  }
}, 1.9, 1.6, 'maracas');

/** A cuatro: a small four-string guitar, held across the body. */
export const cuatro = () => cut((g, ink) => {
  g.fillStyle = ink(C.woodDeep); D.rect(g, 0.4, 0.5, 1.5, 0.2, 0.05); D.rect(g, 1.8, 0.42, 0.42, 0.36, 0.08);
  g.fillStyle = ink(C.woodLight); D.ell(g, -0.42, 0.6, 0.66, 0.58); D.ell(g, 0.3, 0.6, 0.48, 0.42);
  g.fillStyle = ink(C.woodDeep, 'print'); D.ell(g, 0.02, 0.6, 0.2, 0.2); D.rect(g, -0.74, 0.44, 0.1, 0.32, 0.03);
  pen(g, ink, C.cream, 0.022); for (const y of [0.52, 0.57, 0.63, 0.68]) line(g, [-0.7, y, 2.06, y]);
}, 3.6, 1.3, 'cuatro');

/** Two wings joined behind the shoulders: cream feathers with a gold print. */
export const wings = () => cut((g, ink) => {
  g.fillStyle = ink(C.cream);
  for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) P2.fillLeaf(g, 0, 0.5 + i * 0.2, 2.5 - i * 0.26, (sd > 0 ? 0.16 : Math.PI - 0.16) + sd * i * 0.26, 0.2);
  g.fillStyle = ink(C.goldPale, 'print');
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) P2.fillLeaf(g, sd * 0.4, 0.6 + i * 0.2, 1.4 - i * 0.16, (sd > 0 ? 0.2 : Math.PI - 0.2) + sd * i * 0.26, 0.07);
}, 5.6, 3.2, 'wings');

/** The Child's swaddling: a cream bundle wound with gold ribbon. */
export const swaddle = () => cut((g, ink) => {
  g.fillStyle = ink(C.maryWhite); g.beginPath(); g.ellipse(0, 0.64, 1.3, 0.6, 0, 0, 7); g.fill();
  pen(g, ink, C.gold, 0.08);
  for (const x of [-0.45, 0.15, 0.75]) { g.beginPath(); g.moveTo(x - 0.25, 0.16); g.quadraticCurveTo(x + 0.2, 0.64, x - 0.05, 1.14); g.stroke(); }
}, 2.9, 1.4, 'swaddle');
/** Straw standing behind the Child: a fan of blades. */
export const strawFan = (w = 4.2) => cut((g, ink) => {
  const r = P2.rng(9);
  for (let i = 0; i < 26; i++) { g.fillStyle = ink(i % 3 ? C.straw : C.strawDeep); P2.fillLeaf(g, (r() - 0.5) * w * 0.7, 0, 1.2 + r() * 0.9, Math.PI / 2 + (r() - 0.5) * 1.5, 0.12); }
}, w + 1.6, 2.4, 'straw');
/** The manger's front: crossed legs, a plank trough, straw over the rim. */
export const manger = (w = 3.9) => cut((g, ink) => {
  const r = P2.rng(5);
  g.fillStyle = ink(C.woodDeep);
  for (const sd of [-1, 1]) P2.fillLimb(g, sd * (w / 2 - 0.3), 0.04, sd * 0.2, 0.55, -sd * (w / 2 - 0.9), 1.0, 0.26, 0.26);
  g.fillStyle = ink(C.wood); D.rect(g, -w / 2, 0.72, w, 0.74, 0.12);
  g.fillStyle = ink(C.woodDeep, 'print'); D.rect(g, -w / 2 + 0.1, 1.06, w - 0.2, 0.05); for (const sd of [-1, 1]) D.ell(g, sd * (w / 2 - 0.3), 1.26, 0.06, 0.06);
  for (let i = 0; i < 16; i++) { g.fillStyle = ink(i % 2 ? C.straw : C.strawDeep); P2.fillLeaf(g, -w / 2 + 0.2 + (i * (w - 0.4)) / 15, 1.36, 0.5 + r() * 0.4, -Math.PI / 2 + (r() - 0.5) * 1.6, 0.16); }
}, w + 1, 1.9, 'manger');

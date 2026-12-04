// Folded buildings: flat-roofed adobe houses (prism folds with a lid), a dome for one of them, and the open wooden
// stable (a box fold whose front wall is a frame of posts, plank gables, a thatched roof).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { C } from './palette.js';
import { D, piece, arc } from './kit.js';
import { lit } from './props.js';

const archAt = (x, y, w, h) => [[x - w / 2, y], [x + w / 2, y], ...arc([x, y + h - w / 2], [w / 2, w / 2], [0, Math.PI], 10)];

/** An arched window: a plaster frame, a lit pane, a sill. */
function windowAt(P, [x, y], w = 0.7) {
  P.layer(archAt(x, y - 0.08, w + 0.3, w * 1.5 + 0.3), C.plaster, { shadow: 0.8 });
  P.layer(archAt(x, y, w, w * 1.5), C.window, { lip: 0, shadow: 0.5 });
  P.glow((g) => { g.beginPath(); archAt(x, y, w, w * 1.5).forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.fill(); });
  P.layer((g) => { g.fillStyle = C.adobeDeep; g.fillRect(x - w * 0.8, y - 0.22, w * 1.6, 0.16); }, C.adobeDeep, { lip: 0.6 });
}
/** The plank door in an arch, with an awning stripe over it. */
function doorAt(P, x, awning) {
  P.layer(archAt(x, 0, 1.5, 2.5), C.plaster, { shadow: 0.8 });
  P.layer(archAt(x, 0, 1.2, 2.3), C.door, { lip: 0.5 });
  P.draw((g) => { g.fillStyle = P2.shade(C.door, -0.35); for (const k of [-0.2, 0.2]) g.fillRect(x + k - 0.03, 0.05, 0.06, 1.8); g.fillStyle = C.gold; g.beginPath(); g.arc(x + 0.36, 1.0, 0.07, 0, 7); g.fill(); });
  P.layer([[x - 1.1, 2.75], [x + 1.1, 2.75], [x + 1.3, 2.4], [x - 1.3, 2.4]], awning, { rim: 0.4 });
  P.draw((g) => { g.fillStyle = C.cream; for (let k = -2; k <= 2; k++) g.fillRect(x + k * 0.45 - 0.08, 2.42, 0.16, 0.32); });
}
/** A wall of the adobe house. o: { door (x or null), windows [[x, y], ...], awning }. The wall's frame: x 0..L, y up. */
const adobeWall = (o, tone = 0) => (P) => {
  const { box } = P, col = P2.shade(C.adobe, tone);
  P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.12), 0.5); P.felt(0.5);
  P.marks('dab', { color: P2.shade(col, -0.3), alpha: 0.3, size: 0.05, density: 0.4 });
  P.marks('dab', { color: C.plaster, alpha: 0.35, size: 0.04, density: 0.3 });
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.22); g.fillRect(box.x0 - 0.1, -0.1, box.w + 0.2, 0.5); }, P2.shade(col, -0.22), { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.terracotta; g.fillRect(box.x0 - 0.1, box.y1 - 0.42, box.w + 0.2, 0.6); }, C.terracotta, { rim: 0.4 });
  P.draw((g) => { g.fillStyle = C.woodDeep; for (let x = box.x0 + 0.5; x < box.x1 - 0.2; x += 0.9) { g.beginPath(); g.arc(x, box.y1 - 0.72, 0.12, 0, 7); g.fill(); } });
  for (const w of o.windows || []) windowAt(P, [box.x0 + w[0], w[1]]);
  if (o.door != null) doorAt(P, box.x0 + o.door, o.awning || C.crimson);
  P.innerShade(C.ink, { alpha: 0.28, blurPx: 10 });
};
const flatRoof = (rug) => (P) => {
  const { box } = P;
  P.gradient(C.adobeLight, P2.shade(C.adobe, 0.04), 0.5); P.felt(0.5);
  P.draw((g) => { g.strokeStyle = P2.shade(C.adobe, -0.3); g.lineWidth = 0.22; g.strokeRect(box.x0 + 0.25, box.y0 + 0.25, box.w - 0.5, box.h - 0.5); });
  if (rug) P.layer((g) => { g.fillStyle = rug; g.fillRect(box.x0 + box.w * 0.52, box.y0 + box.h * 0.25, box.w * 0.3, box.h * 0.5); }, rug, { rim: 0.4 });
};

/** A flat-roofed adobe house. spec: { w, d, h, door, windows, sideWindow, awning, rug, seed }. */
export function adobeHouse(H, at, spec) {
  const { w, d, h, seed } = spec, side = { windows: spec.sideWindow ? [[d / 2, h * 0.5]] : [] };
  return prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', paper: H.paper, seed,
    paints: { wall: [adobeWall(spec), adobeWall(side, -0.1), adobeWall({}, -0.16), adobeWall(side, -0.08)], roof: flatRoof(spec.rug) },
    print: H.cardOpts(at[0], at[1]) });
}
/** The dome that sits on one roof: a whitewashed half-disc with ribs and a gold finial (placed as a cross). */
export const dome = (r = 1.7) => piece((g, ink) => {
  g.fillStyle = ink(C.adobeDeep); D.rect(g, -r * 1.05, 0, r * 2.1, 0.4, 0.05);
  g.fillStyle = ink(C.plaster); D.poly(g, [[-r, 0.3], [r, 0.3], ...arc([0, 0.3], [r, r * 1.05], [0, Math.PI], 18)]);
  g.fillStyle = ink(P2.shade(C.plaster, -0.2), 'print'); for (const k of [-0.5, 0, 0.5]) D.rect(g, k * r - 0.04, 0.4, 0.08, r * 0.95 * Math.sqrt(1 - k * k));
  g.fillStyle = ink(C.gold); D.rect(g, -0.06, r * 1.05 + 0.2, 0.12, 0.6); D.ell(g, 0, r * 1.05 + 0.85, 0.17, 0.17);
}, r * 2.3, r * 2.3, 'dome');

/** One tier of the dome: a die-cut plaster disc that lies flat on the ribs (a stepped stack reads as a dome from above). */
export const domeTier = (r) => piece((g, ink) => {
  g.fillStyle = ink(C.plaster); D.ell(g, 0, r, r, r);
  g.fillStyle = ink(P2.shade(C.plaster, -0.16), 'print'); for (let i = 0; i < 8; i++) D.ell(g, Math.cos(i * 0.785) * r * 0.78, r + Math.sin(i * 0.785) * r * 0.78, r * 0.07, r * 0.07);
}, r * 2.1, r * 2.1, 'dome tier');

/** A short adobe chimney for a flat roof (a cross on the lid): the smoke of the life system rises from it. */
export const chimney = () => piece((g, ink) => {
  g.fillStyle = ink(C.adobeDeep); D.rect(g, -0.3, 0, 0.6, 0.95, 0.05);
  g.fillStyle = ink(C.terracotta); D.rect(g, -0.4, 0.82, 0.8, 0.22, 0.05);
  g.fillStyle = ink(C.ink, 'print'); D.rect(g, -0.16, 0.5, 0.32, 0.2, 0.04);
}, 1, 1.2, 'chimney');

// ---- the stable -------------------------------------------------------------------------------------------------
export const STABLE = { w: 9.4, d: 3.8, wallH: 4.5, roofH: 1.9 };
const grain = (P, step) => P.draw((g) => {
  const { box } = P; g.fillStyle = P2.rgba(C.woodDeep, 0.6);
  for (let x = box.x0 + step; x < box.x1; x += step) g.fillRect(x - 0.04, box.y0, 0.08, box.h);
  g.fillStyle = P2.rgba(C.woodLight, 0.5);
  for (let x = box.x0 + step * 0.4; x < box.x1; x += step) g.fillRect(x, box.y0 + box.h * P.r() * 0.6, 0.05, box.h * 0.3);
});
/** The front frame: two posts, a centre post, a lintel, corner braces; the openings are cut (holes). */
const stableFront = (P) => {
  const { w, wallH } = STABLE;
  P.gradient(C.woodLight, C.wood, 0.5); P.felt(0.5); grain(P, 0.34);
  P.layer((g) => { g.fillStyle = C.woodDeep; g.fillRect(-w / 2 - 0.1, wallH - 0.8, w + 0.2, 0.34); }, C.woodDeep, { lip: 0.7 });
  P.layer((g) => { g.fillStyle = C.strawDeep; for (let x = -w / 2 + 0.3; x < w / 2; x += 0.5) P2.fillLeaf(g, x, wallH - 0.1, 0.7, -1.4 - (x % 0.3), 0.12); }, C.strawDeep, { shadow: 0.6 });
};
const stablePlanks = (P) => { P.gradient(C.wood, P2.shade(C.wood, -0.16), 0.5); P.felt(0.5); grain(P, 0.6); P.marks('dot', { color: C.woodDeep, alpha: 0.5, size: 0.03, density: 0.3 }); P.innerShade(C.ink, { alpha: 0.3, blurPx: 10 }); };
/** Thatch: rows of layered straw, each overlapping the one below, pale and dark straws printed. */
const thatch = (P) => {
  P.gradient(C.straw, C.strawDeep, 0.5); P.felt(0.5);
  P2.scallopTiles(P, P.box, { color: C.straw, rows: 5 });
  P.marks('tick', { color: P2.shade(C.strawDeep, -0.3), alpha: 0.5, size: 0.06, angle: 1.5 });
  P.marks('tick', { color: C.goldPale, alpha: 0.5, size: 0.05, angle: 1.7, density: 0.5 });
};
const opening = (x0, x1, h) => [[x0, 0.3], [x1, 0.3], [x1, h], [(x0 + x1) / 2 + (x1 - x0) * 0.2, h + 0.35], [(x0 + x1) / 2 - (x1 - x0) * 0.2, h + 0.35], [x0, h]];
/** The stable as a folded structure; its ridge frame (userData.ridge) carries the rooster and the birds. */
export function stable(H, at) {
  const { w, d, wallH, roofH } = STABLE;
  return boxFold({ w, d, wallH, roofH, overhang: 0.5, paper: H.paper, seed: 401, print: H.cardOpts(at[0], at[1]),
    paints: { front: stableFront, gable: stablePlanks, roof: thatch },
    holes: { front: [opening(-w / 2 + 0.6, -0.3, wallH - 1.3), opening(0.3, w / 2 - 0.6, wallH - 1.3)] } });
}
export const backWall = () => [P2.shape.rect(STABLE.w - 0.3, STABLE.wallH - 0.3), (P) => { stablePlanks(P); P.layer((g) => { g.fillStyle = C.straw; g.fillRect(-STABLE.w / 2, 0, STABLE.w, 0.8); }, C.straw, { rim: 0.4 }); }];
/** The stable's hanging lantern: a hook, a lamp, a lit pane (hangs from the lintel). */
export const hangingLamp = () => lit(piece((g, ink) => {
  g.fillStyle = ink(C.ink); D.rect(g, -0.04, 0.9, 0.08, 0.5); D.rect(g, -0.3, 0, 0.6, 0.95, 0.1); D.poly(g, [[-0.38, 0.9], [0, 1.15], [0.38, 0.9]]);
  g.fillStyle = ink(C.window); D.rect(g, -0.2, 0.1, 0.4, 0.68, 0.06);
}, 1, 1.5, 'stable lamp'), (g) => g.fillRect(-0.2, 0.1, 0.4, 0.68));

// A small 3D paper model of a person (~12-15 cards), built like a real paper doll (papercraft mechanisms.md
// section 12): a frontal card and a profile card per part, the profile wholly behind its front card; arms on shoulder
// pivots BESIDE the chest; headwear in front of the face in front of the robe; the cloak and the halo behind everything.
// The model faces +z. Returns a THREE.Group with userData { arms, head, height, hands }.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import * as F from './figure-parts.js';

const T = 0.05, GAP = 0.03, PROFILE = -Math.PI / 2, Z = { hat: 0.16, face: 0.08, robe: 0 };
const HEAD = 1.3;                               // the head's scale on the body: toy proportions, a face that reads from far
export const FINE = { pxPerUnit: 128 };         // the cards a reader looks at (faces, hats, halos) print at twice the kit's resolution
// The head's profile cards stand behind the face, and the lens looks down: at full height they would show over the
// head as a thin spike, so they are a little lower (and the hat's is shallow).
const LOW = 0.86;
const ext = (p) => P2.bbox(p[0]);
/** A profile card's z so its front edge stays a gap behind a front card at z0. */
const behind = (p, z0) => z0 - T / 2 - GAP - ext(p).x1;

/** Arm poses: [rotation.x, rotation.z] of the left and right shoulder (x < 0 swings the hand forward). */
const POSES = {
  down: [[0.06, 0], [0.06, 0]],
  staff: [[0.06, 0], [-0.55, -0.12]],
  hold: [[-0.9, 0.22], [-0.9, -0.22]],
  pray: [[-1.15, 0.42], [-1.15, -0.42]],
  point: [[0.06, 0], [-2.3, -0.25]],
  open: [[-0.5, -0.5], [-0.5, 0.5]],
  refuse: [[-2.25, -0.4], [0.06, 0]],           // one hand up, palm out: no further
};

function addBody(K, g, s) {
  const front = F.robeFront(s), side = F.robeSide(s), sideZ = behind(side, Z.robe);
  g.add(K.card(front, s.seed, { name: 'robe', pxPerUnit: 96 }));
  const sc = K.card(side, s.seed + 1, { name: 'robe side' }); sc.position.z = sideZ; sc.rotation.y = PROFILE; g.add(sc);
  const back = sideZ + ext(side).x0 - GAP - T / 2;
  if (s.cloak) { const c = K.card(F.cloak(s), s.seed + 2, { name: 'cloak' }); c.position.z = back; g.add(c); }
  return back - (s.cloak ? T + GAP : 0);
}
function addArms(K, g, s) {
  const pose = POSES[s.pose || 'down'], sx = 0.46 + ext(F.arm(s)).x1 + 0.02;
  return [-1, 1].map((sd, i) => {
    const sh = new K.H.THREE.Group(); sh.position.set(sd * sx, s.robeH - 0.06, Z.robe); g.add(sh);
    const side = F.arm(s, -0.08);
    const a = K.card(F.arm(s), s.seed + 10 + i, { name: `arm ${i}` }); a.position.y = -0.92; sh.add(a);
    const b = K.card(side, s.seed + 12 + i, { name: `arm ${i} side` }); b.position.set(0, -0.92, behind(side, 0)); b.rotation.y = PROFILE; sh.add(b);
    sh.rotation.set(pose[i][0], 0, pose[i][1]); sh.userData.rest = pose[i];
    return sh;
  });
}
function addHead(K, g, s) {
  const head = new K.H.THREE.Group(), y = s.robeH + 0.04; head.position.set(0, y, 0); g.add(head);
  head.scale.setScalar(HEAD);
  const f = K.card(F.face(s), s.seed + 20, { name: 'face', ...FINE }); f.position.z = Z.face; head.add(f);
  const side = F.headSide(s), sideZ = behind(side, Z.face);
  const hs = K.card(side, s.seed + 21, { name: 'head side' }); hs.position.z = sideZ; hs.rotation.y = PROFILE; head.add(hs);
  hs.scale.y = LOW;
  if (s.hat) {
    const h1 = K.card(F.hat(s), s.seed + 22, { name: 'hat', ...FINE }); h1.position.set(0, -0.64, Z.hat); head.add(h1);
    const sp = F.hat(s, 0.55), h2 = K.card(sp, s.seed + 23, { name: 'hat side' });
    h2.position.set(T * 1.3, -0.64, behind(sp, Z.face) - 0.02); h2.rotation.y = PROFILE; head.add(h2);
    h2.scale.y = LOW;
  }
  if (s.halo) { const h = K.card(F.halo(s.halo), s.seed + 24, { name: 'halo', ...FINE }); h.position.set(0, -0.3, -0.42); head.add(h); }   // slotted through the back of the head: it stays behind the face from any side
  return head;
}

/**
 * makeFigure(K, spec): spec { robe, trim, skin, robeH (2.3 standing, ~1.5 kneeling or seated), base (hem width),
 * stripes, pattern, sash, cloak, cloakTrim, hat ('scarf' | 'turban' | 'crown' | 'veil' | 'cap'), hatCol, hatTrim, hair,
 * beard, beardLong, halo (radius), pose (POSES key), feet, seed, props: [{ piece, at: [x, y, z], hand }] }.
 * A prop with hand: 0 | 1 hangs from that arm's pivot (it swings with the arm); otherwise it stands by the body.
 */
export function makeFigure(K, spec) {
  const s = { robeH: 2.3, base: 1.24, trim: '#f4ead2', ...spec }, g = new K.H.THREE.Group();
  addBody(K, g, s);
  const arms = addArms(K, g, s), head = addHead(K, g, s);
  (s.props || []).forEach((p, i) => {
    const c = K.card(p.piece, s.seed + 30 + i, { name: p.name || 'prop' });
    c.position.set(...p.at); (p.hand != null ? arms[p.hand] : g).add(c);
  });
  g.userData = { arms, head, height: s.robeH + 1.1 * HEAD, spec: s };
  return g;
}

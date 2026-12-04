// El Pesebre: the palette and the light of THIS world, derived from the brief (papercraft palettes.md section 3):
// a cold blue night on slate ground, sand-coloured adobe as the lead family, terracotta and window gold as accents,
// warming scene by scene to the stable's amber. Shadows stay navy in every mood.
export const C = {
  ground: '#6c799c', slate: '#77849f', slateDeep: '#56638a', slateLight: '#8794ae',
  hill: '#5a688f', hillLight: '#7483a6', path: '#dcc9a2', pathDeep: '#bba57c', grit: '#f1e4c4',
  adobe: '#d8b88c', adobeLight: '#ead2a8', adobeDeep: '#b89468', plaster: '#eadfc6',
  terracotta: '#b9583a', terracottaDeep: '#8f3f2a', window: '#ffcf6e', door: '#7a4a2c',
  olive: '#76845f', oliveDeep: '#56684c', oliveLight: '#94a078', leaf: '#8c9a7e', leafPale: '#b9c2a2', trunk: '#6d5240',
  cypress: '#3f5d58', sheep: '#efe6d0', sheepShade: '#cdbfa2', stone: '#9aa0b0', stoneDeep: '#6f768c',
  fire: '#ff9a3c', fireHot: '#ffd98a', ember: '#d8542c',
  violet: '#8f7a9c', violetDeep: '#75628a', ochre: '#cf9f5a', ochreLight: '#e3bb78', ochreDeep: '#a87a44',
  water: '#3f8590', waterDeep: '#2b5f78', palm: '#6f8f5a', palmDeep: '#4d7048', palmTrunk: '#9a6a3c', date: '#c0603a',
  crimson: '#a8283a', emerald: '#1f7a5c', royal: '#2c4691', gold: '#e2b040', goldPale: '#f6dc8a', goldDeep: '#b9862a',
  camel: '#cfa066', camelDeep: '#a87c48', horse: '#f0e6d4', horseMane: '#6a4a3a',
  wood: '#8a5a34', woodDeep: '#5e3a20', woodLight: '#b07a48', straw: '#e2c060', strawDeep: '#bd9840', earth: '#a48a6a',
  maryBlue: '#3f66b0', maryWhite: '#f1ead8', joseph: '#c28a3a', josephBrown: '#6e4a2c',
  ox: '#8a5c3c', donkey: '#8f8a86', skin: '#f3d9b6', skinDark: '#b98660', skinDeep: '#7a5238',
  beard: '#5a4636', beardGrey: '#d8d2c6', cream: '#f4ead2', ink: '#2a1c2e', cloud: '#e9e6ee', wire: '#3a3350',
};

const NIGHT_POST = { exposure: 0.98, tint: [0.98, 0.98, 1.03], saturation: 1.1, haze: '#101a40', hazeStart: 34, hazeEnd: 110,
  hazeAmount: 0.5, vignette: 0.12, vignetteColor: '#0a0c24', shadowTint: '#141c48', shadowLift: 0.04 };
const MOON = [-0.86, 0.58, 0.42];   // low, from the left, a little toward the camera: ~31 deg up, ~64 deg off the axis

/** Five light sets, one per scene; the story blends neighbours with H.mixMood as the page scrolls. */
export const MOODS = {
  // the first act: a lilac hour in Nazareth (the angel's glow is the warm note), then the cold blue of the road
  nazaret: { key: '#d6ccff', ki: 1.85, dir: MOON, fill: '#8482cc', fi: 0.78, sky: '#4a50a8', skyG: '#2a2844', si: 0.85,
    leak: '#2c2c80', wrap: 0.4, glow: 1.4, lamp: 4.8, post: NIGHT_POST },
  camino: { key: '#bccaff', ki: 1.7, dir: MOON, fill: '#6a86cc', fi: 0.74, sky: '#3850a8', skyG: '#20263c', si: 0.85,
    leak: '#22307c', wrap: 0.4, glow: 1.4, lamp: 4.4, post: NIGHT_POST },
  belen: { key: '#c4ceff', ki: 1.75, dir: MOON, fill: '#7088cc', fi: 0.74, sky: '#3c54a8', skyG: '#23263c', si: 0.85,
    leak: '#24327c', wrap: 0.4, glow: 1.4, lamp: 4.6, post: NIGHT_POST },
  pastores: { key: '#c6d6f6', ki: 1.75, dir: MOON, fill: '#6c8cbc', fi: 0.74, sky: '#3a5c9c', skyG: '#22302e', si: 0.85,
    leak: '#1f3672', wrap: 0.4, glow: 1.4, lamp: 5.2, post: { ...NIGHT_POST, haze: '#0e1e3a' } },
  reyes: { key: '#e8cbe2', ki: 1.95, dir: [-0.84, 0.6, 0.44], fill: '#7878d0', fi: 0.84, sky: '#5858b4', skyG: '#38366c', si: 0.86,
    leak: '#342c7e', wrap: 0.38, glow: 1.4, lamp: 5,
    post: { ...NIGHT_POST, tint: [1.0, 0.975, 1.02], saturation: 1.05, haze: '#241a48', vignetteColor: '#140e2c', shadowTint: '#1a1a4c' } },
  pesebre: { key: '#ffd2a0', ki: 2.1, dir: [-0.76, 0.68, 0.5], fill: '#b89cc2', fi: 0.86, sky: '#8a72a8', skyG: '#5a4250', si: 0.7,
    leak: '#3a2c6c', wrap: 0.36, glow: 1.6, lamp: 7,
    post: { ...NIGHT_POST, exposure: 1.0, tint: [1.03, 0.985, 0.97], saturation: 1.0, haze: '#2c1c40', hazeAmount: 0.34,
      vignette: 0.14, vignetteColor: '#1a1024', shadowTint: '#1c1844' } },
  paz: { key: '#f4d4b6', ki: 2.1, dir: [-0.8, 0.66, 0.46], fill: '#9390d0', fi: 0.84, sky: '#5e5eaa', skyG: '#3c3450', si: 0.8,
    leak: '#2c2f7a', wrap: 0.38, glow: 1.6, lamp: 6.4,
    post: { ...NIGHT_POST, exposure: 1.0, tint: [1.02, 0.985, 0.99], saturation: 1.04, haze: '#161a44', hazeStart: 70,
      hazeEnd: 260, hazeAmount: 0.4, vignetteColor: '#100e28' } },
};

/** The rig the world is built with (the harness's "day"): the Bethlehem night, so a mood that omits a key keeps it. */
export const LIGHT = { key: '#c4ceff', keyIntensity: 1.75, keyDir: MOON, fill: '#7088cc', fillIntensity: 0.74, sky: '#3c54a8',
  ground: '#23263c', skyIntensity: 0.85, leak: '#24327c', distance: 150, shadowExtent: 62, softness: 0.26, maxPenumbra: 1.4 };

export const LENS = { focusBand: 0.3, ramp: 0.3, maxBlur: 16, aoTint: '#1a2462', edgeLineColor: '#7f88b4', greenDesat: 0.18 };

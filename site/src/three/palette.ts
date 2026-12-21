import * as THREE from 'three'

export type MatDef = { color: string; metalness?: number; roughness?: number }

/** Flat, solid material palette. No textures, no blended fills. */
export const PALETTE = {
  carbon: { color: '#1A1B1F', roughness: 0.78 },
  tub: { color: '#202226', roughness: 0.8 },
  slot: { color: '#0E0F11', roughness: 0.9 },
  tire: { color: '#15161A', roughness: 0.94 },
  tireTread: { color: '#1D1F24', roughness: 0.96 },
  wheelMetal: { color: '#30343A', metalness: 0.45, roughness: 0.38 },
  wheelSpoke: { color: '#474C54', metalness: 0.5, roughness: 0.32 },
  hubDark: { color: '#191B1F', roughness: 0.6 },
  plateMetal: { color: '#9BA2AA', metalness: 0.42, roughness: 0.34 },
  plateMetalDark: { color: '#7F868E', metalness: 0.42, roughness: 0.36 },
  steel: { color: '#C8CDD3', metalness: 0.45, roughness: 0.28 },
  darkMetal: { color: '#3B4047', metalness: 0.4, roughness: 0.4 },
  screw: { color: '#2B2E33', metalness: 0.4, roughness: 0.45 },
  shockGold: { color: '#D9A441', metalness: 0.42, roughness: 0.32 },
  lidarBlack: { color: '#131417', roughness: 0.48, metalness: 0.1 },
  lidarCap: { color: '#1B1D21', roughness: 0.42, metalness: 0.1 },
  lidarBase: { color: '#191B1F', roughness: 0.6 },
  boardRed: { color: '#DC3327', roughness: 0.46 },
  boardRedDark: { color: '#B3261D', roughness: 0.5 },
  chipBlack: { color: '#17181C', roughness: 0.5 },
  chipGrey: { color: '#2A2D33', roughness: 0.5 },
  portSilver: { color: '#C6CBD1', metalness: 0.42, roughness: 0.3 },
  gpioGold: { color: '#E0B347', metalness: 0.45, roughness: 0.3 },
  holeDark: { color: '#2A0C09', roughness: 0.8 },
  motorCopper: { color: '#D98636', metalness: 0.42, roughness: 0.32 },
  motorCap: { color: '#B9BEC5', metalness: 0.42, roughness: 0.3 },
  motorWinding: { color: '#B56A25', metalness: 0.4, roughness: 0.36 },
  escBlack: { color: '#22252A', roughness: 0.62 },
  escFin: { color: '#8F969E', metalness: 0.42, roughness: 0.34 },
  capRed: { color: '#B6372B', roughness: 0.45 },
  servoBlue: { color: '#2E5EAA', roughness: 0.46 },
  battery: { color: '#1C2028', roughness: 0.65 },
  batteryLabel: { color: '#D8B63C', roughness: 0.55 },
  wireRed: { color: '#E0433A', roughness: 0.5 },
  wireBlack: { color: '#16171B', roughness: 0.6 },
  wireWhite: { color: '#E6E2D8', roughness: 0.55 },
  wireYellow: { color: '#E3C63A', roughness: 0.5 },
  wireGreen: { color: '#7DB65A', roughness: 0.5 },
  accent: { color: '#FF5A1F', roughness: 0.45 },
} satisfies Record<string, MatDef>

export type ColorKey = keyof typeof PALETTE

const materialEntries = (Object.keys(PALETTE) as ColorKey[]).map((key) => {
  const def = PALETTE[key] as MatDef
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(def.color),
    roughness: def.roughness ?? 0.6,
    metalness: def.metalness ?? 0.05,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  })
  return [key, mat] as const
})

export const MATERIALS = Object.fromEntries(materialEntries) as Record<ColorKey, THREE.MeshStandardMaterial>
export const ALL_MATERIALS = Object.values(MATERIALS)

let lastSolid: boolean | null = null

/** Crossfade every opaque mesh in from transparent to fully opaque. */
export function applyColorMix(mix: number) {
  const solid = mix >= 0.999
  if (solid !== lastSolid) {
    for (const mat of ALL_MATERIALS) {
      mat.transparent = !solid
      mat.needsUpdate = true
    }
    lastSolid = solid
  }
  for (const mat of ALL_MATERIALS) {
    mat.opacity = mix
    mat.depthWrite = mix > 0.35
  }
}

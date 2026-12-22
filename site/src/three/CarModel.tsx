import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { applyColorMix, MATERIALS, type ColorKey } from './palette'
import { asset } from '../asset'
import {
  box,
  buildGeometry,
  cyl,
  smooth,
  tube,
  type GeoSpec,
  type Vec3,
} from './helpers'

export type SceneStore = { progress: number; colorMix: number }

type PartMeta = {
  ref: RefObject<THREE.Group | null>
  assemble: [number, number]
  explode: Vec3
  explodeRot: Vec3
  basePos: Vec3
  baseRot: Vec3
}

type Registry = { items: PartMeta[] }

const SceneCtx = createContext<{ store: SceneStore; registry: Registry } | null>(null)

export function createSceneStore(): SceneStore {
  return { progress: 0, colorMix: 0 }
}

/* ------------------------------------------------------------------ */
/*  Declarative part system: every group flies in from an exploded      */
/*  position, then the whole car crossfades from monochrome to colour.  */
/* ------------------------------------------------------------------ */

type PartGroupProps = {
  children: ReactNode
  pos?: Vec3
  rot?: Vec3
  assemble: [number, number]
  explode?: Vec3
  explodeRot?: Vec3
  scale?: Vec3 | number
}

function PartGroup({
  children,
  pos = [0, 0, 0],
  rot = [0, 0, 0],
  assemble,
  explode = [0, 0, 0],
  explodeRot = [0, 0, 0],
  scale = 1,
}: PartGroupProps) {
  const scene = useContext(SceneCtx)
  const ref = useRef<THREE.Group>(null)

  useEffect(() => {
    if (!scene) return
    const meta: PartMeta = {
      ref,
      assemble,
      explode,
      explodeRot,
      basePos: pos,
      baseRot: rot,
    }
    scene.registry.items.push(meta)
    return () => {
      const idx = scene.registry.items.indexOf(meta)
      if (idx >= 0) scene.registry.items.splice(idx, 1)
    }
    // props are static for the life of the scene
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <group ref={ref} position={pos} rotation={rot} scale={scale}>
      {children}
    </group>
  )
}

type PrimProps = {
  geo: GeoSpec
  color: ColorKey
  pos?: Vec3
  rot?: Vec3
  scale?: Vec3 | number
}

function Prim({ geo, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1 }: PrimProps) {
  const geometry = useMemo(() => buildGeometry(geo), []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <group position={pos} rotation={rot} scale={scale}>
      <mesh geometry={geometry} material={MATERIALS[color]} />
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Real CAD dimensions, baked to scene units.                         */
/*  Source chassis frame (mm): +X = nose, +Y = right, +Z = up.         */
/*  Scene frame: +X = nose, +Y = up, +Z = left, ground at y = 0.       */
/* ------------------------------------------------------------------ */

const MM = 0.0092
const GROUND_MM = 50.93 - 24.0 // wheel radius - axle height
const P = (x: number, y: number, z: number): Vec3 => [x * MM, (z + GROUND_MM) * MM, -y * MM]

const AXLE_X = 129.5 * MM
const AXLE_Y = (24.0 + GROUND_MM) * MM
const WHEEL_HALF_MM = 22.17
const FRONT_TRACK_Z = (99.0 + WHEEL_HALF_MM) * MM
const REAR_TRACK_Z = (98.0 + WHEEL_HALF_MM) * MM
const WHEEL_HALF_Z = WHEEL_HALF_MM * MM

const LIDAR_DECK_MM = 52.5 // top of the cover strips
const LIDAR_POS: Vec3 = [20 * MM, (LIDAR_DECK_MM + GROUND_MM) * MM, 0]
const LIDAR_LASER_Y = LIDAR_POS[1] + 0.31

// Radxa Cubie A7A (official GLB, Y-up mm) is tipped 90° in the loader so the
// board lies flat, components up, then yawed 90° so its 85 mm length lies
// along the car and its 56 mm width fits the right-front tub side bay. It sits
// on the tub floor like the LiPo, ahead of the rear-shifted ESC.
const BOARD_POS: Vec3 = P(17, 51.3, 8)

/* ------------------------------------------------------------------ */

function LidarSpinner({ store, children }: { store: SceneStore; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (!ref.current) return
    // Only the upper turret / head rotates. The base, belt, motor and PCB stay fixed.
    ref.current.rotation.y += delta * (0.4 + store.colorMix * 5.2)
  })
  return <group ref={ref}>{children}</group>
}

function ScanRings({ store, position }: { store: SceneStore; position: Vec3 }) {
  const rings = useMemo(() => {
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)))
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(pts)
    return [0, 1, 2].map(() => {
      const mat = new THREE.LineBasicMaterial({
        color: '#E7E3D8',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      })
      const line = new THREE.LineLoop(geometry, mat)
      line.frustumCulled = false
      return { line, mat }
    })
  }, [])

  const chalk = useMemo(() => new THREE.Color('#E7E3D8'), [])
  const accent = useMemo(() => new THREE.Color('#FF5A1F'), [])

  useFrame(({ clock }) => {
    const p = store.progress
    const appear = smooth(0.24, 0.34, p)
    const powered = smooth(0.78, 0.92, p)
    const t = clock.getElapsedTime()
    rings.forEach(({ line, mat }, i) => {
      const phase = (t * (0.14 + powered * 0.3) + i / 3) % 1
      const radius = 0.42 + phase * (1.05 + powered * 2.55)
      line.scale.set(radius, 1, radius)
      line.rotation.y = t * 0.25
      mat.opacity = appear * (1 - phase) * (0.3 + powered * 0.62)
      mat.color.copy(chalk).lerp(accent, powered)
    })
  })

  return (
    <group position={position}>
      {rings.map(({ line }, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Real CAD assets in public/models/ — all tessellated from the       */
/*  downloaded sources, baked in shared scene units:                   */
/*  · Printables 1:10 belted-rally chassis (fullassembly.stl groups)   */
/*  · Printables RC wheel (tire.obj + rim.obj, Ø101.9 mm)              */
/*  · RPLIDAR A1 Inventor IGES, split into fixed base + rotating head  */
/*  · Radxa Cubie A7A V1.10 STEP (official, Y-up mm, recentred on load)*/
/* ------------------------------------------------------------------ */

type LoadMode = 'scene' | 'mm-yup' | 'mm-flat'

const modelCache = new Map<string, Promise<THREE.Group>>()

/** scene: positions are already baked in scene units.
    mm-yup: recentre a Y-up mm asset on its bbox (X/Z centred, Y grounded),
            keeping its upright orientation, then scale by MM.
    mm-flat: same normalisation, but first tip the asset 90° about X so a
             board modelled upright lies flat with its component side up. */
function loadModel(url: string, color: ColorKey, mode: LoadMode): Promise<THREE.Group> {
  const key = `${url}|${color}|${mode}`
  let cached = modelCache.get(key)
  if (!cached) {
    const draco = new DRACOLoader().setDecoderPath(asset('/draco/'))
    const loader = new GLTFLoader().setDRACOLoader(draco)
    const { promise, resolve, reject } = Promise.withResolvers<THREE.Group>()
    loader.load(
      url,
      (gltf) => {
        const inner = gltf.scene
        if (mode === 'mm-flat') inner.rotation.x = -Math.PI / 2
        if (mode !== 'scene') {
          inner.updateMatrixWorld(true)
          const box = new THREE.Box3().setFromObject(inner)
          const c = box.getCenter(new THREE.Vector3())
          inner.position.set(-c.x, -box.min.y, -c.z)
        }
        const holder = new THREE.Group()
        holder.add(inner)
        holder.scale.setScalar(mode === 'scene' ? 1 : MM)
        holder.traverse((o) => {
          const mesh = o as THREE.Mesh
          if (mesh.isMesh) mesh.material = MATERIALS[color]
        })
        resolve(holder)
      },
      undefined,
      reject,
    )
    cached = promise
    modelCache.set(key, cached)
  }
  return cached
}

function GltfPart({ url, color, mode = 'scene' }: { url: string; color: ColorKey; mode?: LoadMode }) {
  const [model, setModel] = useState<THREE.Group | null>(null)
  useEffect(() => {
    let on = true
    loadModel(url, color, mode)
      .then((g) => {
        // clone per instance so meshes reused in several groups (wheels) can
        // live under multiple parents without being reparented to the last one
        if (on) setModel(g.clone(true))
      })
      .catch(console.error)
    return () => {
      on = false
    }
  }, [url, color, mode])
  if (!model) return null
  return <primitive object={model} />
}

/* ------------------------------------------------------------------ */
/*  Chassis layers from fullassembly.stl. Every GLB shares the same    */
/*  assembled mm-space (Y-up, ground at 0), so groups only need an      */
/*  explode translation — they land in exact CAD alignment.             */
/* ------------------------------------------------------------------ */

const CHASSIS_GROUPS: {
  id: string
  color: ColorKey
  assemble: [number, number]
  explode: Vec3
}[] = [
  { id: 'tub', color: 'tub', assemble: [0.025, 0.075], explode: [0, 0.22, 0] },
  { id: 'frame', color: 'plateMetalDark', assemble: [0.055, 0.105], explode: [0, 0.52, 0] },
  { id: 'diffmounts', color: 'plateMetal', assemble: [0.065, 0.105], explode: [0, 0.36, 0] },
  { id: 'suspension_rl', color: 'carbon', assemble: [0.07, 0.13], explode: [-0.16, 0.26, 1.12] },
  { id: 'suspension_rr', color: 'carbon', assemble: [0.075, 0.135], explode: [-0.16, 0.26, -1.12] },
  { id: 'suspension_fl', color: 'carbon', assemble: [0.085, 0.145], explode: [0.16, 0.26, 1.12] },
  { id: 'suspension_fr', color: 'carbon', assemble: [0.09, 0.15], explode: [0.16, 0.26, -1.12] },
  { id: 'towers', color: 'carbon', assemble: [0.1, 0.155], explode: [0, 0.8, 0] },
  { id: 'steering', color: 'plateMetalDark', assemble: [0.112, 0.17], explode: [0.35, 0.52, 0.12] },
  { id: 'bumper_front', color: 'tire', assemble: [0.126, 0.18], explode: [0.9, 0.2, 0] },
  { id: 'bumper_rear', color: 'tire', assemble: [0.13, 0.184], explode: [-0.9, 0.2, 0] },
  { id: 'covers', color: 'plateMetalDark', assemble: [0.175, 0.215], explode: [0, 1.02, 0] },
  { id: 'posts', color: 'carbon', assemble: [0.64, 0.71], explode: [0, 1.28, 0] },
]

const STEERING_RODS: { pts: Vec3[]; radius: number }[] = [
  { pts: [P(43, -47, 44), P(64, -42, 36), P(91, -30, 27)], radius: 0.011 },
  { pts: [P(43, -47, 44), P(66, -18, 40), P(91, 30, 27)], radius: 0.011 },
]

/* ------------------------------------------------------------------ */
/*  Wheels: true axle positions from the hubs.                         */
/*  Front axle x=+129.5 mm, rear x=-129.5 mm, axle height z=24 mm.      */
/*  Wheel GLB has its axle on local Z, outer rim face toward -Z.        */
/* ------------------------------------------------------------------ */

const WHEELS: {
  id: string
  x: 1 | -1
  side: 1 | -1
  z: number
  assemble: [number, number]
}[] = [
  { id: 'rr', x: -1, side: -1, z: -REAR_TRACK_Z, assemble: [0.145, 0.195] },
  { id: 'rl', x: -1, side: 1, z: REAR_TRACK_Z, assemble: [0.15, 0.2] },
  { id: 'fr', x: 1, side: -1, z: -FRONT_TRACK_Z, assemble: [0.156, 0.206] },
  { id: 'fl', x: 1, side: 1, z: FRONT_TRACK_Z, assemble: [0.162, 0.212] },
]

function Wheel({ x, side, z, assemble }: (typeof WHEELS)[number]) {
  return (
    <PartGroup
      pos={[x * AXLE_X, AXLE_Y, z]}
      rot={[0, side > 0 ? Math.PI : 0, 0]}
      assemble={assemble}
      explode={[x * 0.14, 0.18, side * 1.15]}
    >
      <GltfPart url={asset('/models/wheel_tire.glb')} color="tire" />
      <GltfPart url={asset('/models/wheel_rim.glb')} color="wheelMetal" />
    </PartGroup>
  )
}

/* ------------------------------------------------------------------ */
/*  Wires & harness (real scene coordinates, converted from chassis mm) */
/* ------------------------------------------------------------------ */

const WIRES: { pts: Vec3[]; color: ColorKey; radius: number }[] = [
  // Left-rear LiPo terminals -> rear-shifted right-rear ESC main leads
  { pts: [P(-10, -48, 21), P(-16, -36, 42), P(-26, -22, 53), P(-35, 0, 55), P(-39, 20, 52), P(-40, 38, 34), P(-37, 46, 23)], color: 'wireRed', radius: 0.014 },
  { pts: [P(-10, -60, 15), P(-16, -44, 40), P(-26, -26, 51), P(-35, -4, 53), P(-39, 16, 50), P(-40, 42, 32), P(-38, 54, 23)], color: 'wireBlack', radius: 0.014 },
  // ESC -> right-rear elevated motor, three phase
  { pts: [P(-48, 45, 23), P(-68, 38, 44), P(-90, 32, 62), P(-106, 25, 73)], color: 'wireWhite', radius: 0.009 },
  { pts: [P(-50, 50, 23), P(-70, 43, 46), P(-92, 37, 64), P(-108, 30, 74)], color: 'wireBlack', radius: 0.009 },
  { pts: [P(-47, 55, 22), P(-67, 48, 42), P(-89, 42, 60), P(-105, 35, 71)], color: 'wireYellow', radius: 0.009 },
  // ESC signal -> flat Radxa board rear edge
  { pts: [P(-34, 48, 22), P(-30, 48, 28), P(-25, 50, 29)], color: 'wireWhite', radius: 0.008 },
  // LiDAR UART + 5V -> Radxa top edge (adapter exits the +X side of the base)
  { pts: [P(74, 2, 57), P(76, 16, 55), P(66, 36, 46), P(58, 52, 32), P(54, 58, 29)], color: 'wireRed', radius: 0.01 },
  { pts: [P(73, -2, 56), P(75, 12, 54), P(65, 32, 45), P(57, 48, 31), P(53, 54, 29)], color: 'wireBlack', radius: 0.01 },
  // Servo lead -> Radxa top surface, routed behind the LiDAR base
  { pts: [P(46, -54, 46), P(30, -62, 53), P(0, -58, 54), P(-20, -44, 55), P(-25, -18, 56), P(-25, 6, 56), P(-22, 26, 55), P(-16, 40, 52), P(-8, 48, 40), P(-2, 50, 29)], color: 'wireGreen', radius: 0.009 },
]

export function CarModel({ store }: { store: SceneStore }) {
  const registry = useMemo<Registry>(() => ({ items: [] }), [])

  useFrame(() => {
    const p = store.progress
    applyColorMix(store.colorMix)
    for (const item of registry.items) {
      const group = item.ref.current
      if (!group) continue

      const t = smooth(item.assemble[0], item.assemble[1], p)
      const e = 1 - t
      group.position.set(
        item.basePos[0] + item.explode[0] * e,
        item.basePos[1] + item.explode[1] * e,
        item.basePos[2] + item.explode[2] * e,
      )
      group.rotation.set(
        item.baseRot[0] + item.explodeRot[0] * e,
        item.baseRot[1] + item.explodeRot[1] * e,
        item.baseRot[2] + item.explodeRot[2] * e,
      )
    }
  })

  return (
    <SceneCtx.Provider value={{ store, registry }}>
      <group>
        {/* ---------- 01 · printed chassis & rolling gear ---------- */}
        {CHASSIS_GROUPS.map((g) => (
          <PartGroup key={g.id} assemble={g.assemble} explode={g.explode}>
            <GltfPart url={asset(`/models/chassis_${g.id}.glb`)} color={g.color} />
            {g.id === 'steering' &&
              STEERING_RODS.map((rod, i) => (
                <Prim key={i} geo={tube(rod.pts, rod.radius)} color="steel" />
              ))}
          </PartGroup>
        ))}

        {WHEELS.map((w) => (
          <Wheel key={w.id} {...w} />
        ))}

        {/* hub caps lock in during the finishing pass */}
        {WHEELS.map((w, i) => (
          <PartGroup
            key={`cap-${w.id}`}
            pos={[w.x * AXLE_X, AXLE_Y, w.z + w.side * WHEEL_HALF_Z]}
            assemble={[0.675 + i * 0.006, 0.735 + i * 0.004]}
            explode={[w.x * 0.06, 0.12, w.side * 0.62]}
          >
            <Prim geo={cyl(0.062, 0.062, 0.032, 16)} color="shockGold" rot={[Math.PI / 2, 0, 0]} />
            <Prim geo={cyl(0.026, 0.026, 0.042, 8)} color="carbon" rot={[Math.PI / 2, 0, 0]} />
          </PartGroup>
        ))}

        {/* ---------- 02 · LiDAR perception ---------- */}
        {/* RPLIDAR A1: fixed base (bottom lid, PCBs, motor, belt, standoffs)
            stays put; only the turret / rotating head spins about Y. */}
        <PartGroup pos={LIDAR_POS} assemble={[0.225, 0.305]} explode={[0, 1.9, 0]}>
          <GltfPart url={asset('/models/rplidar_a1_static.glb')} color="lidarBase" />
          <LidarSpinner store={store}>
            <GltfPart url={asset('/models/rplidar_a1_head.glb')} color="lidarCap" />
          </LidarSpinner>
        </PartGroup>

        <ScanRings store={store} position={[LIDAR_POS[0], LIDAR_LASER_Y, LIDAR_POS[2]]} />

        {/* ---------- 03 · Radxa compute board ---------- */}
        {/* 85 x 56 mm PCB (58.6 x 88.6 mm overall with ports), tipped flat
            components up and yawed 90° to sit low in the right-front tub bay
            where the LiPo used to be, ahead of the ESC. */}
        <PartGroup
          pos={BOARD_POS}
          rot={[0, Math.PI / 2, 0]}
          assemble={[0.355, 0.445]}
          explode={[0.55, 1.35, -0.75]}
        >
          <GltfPart url={asset('/models/radxa_cubie_a7a_v1.10.glb')} color="boardGreen" mode="mm-flat" />
        </PartGroup>

        {/* ---------- 04 · propulsion, steering & wiring ---------- */}
        {/* A2212 transverse motor on the right-rear elevated mount:
            Ø27.5 x 30 mm body, pinion toward centreline */}
        <PartGroup
          pos={P(-112, 28, 74)}
          rot={[Math.PI / 2, 0, 0]}
          assemble={[0.48, 0.565]}
          explode={[-0.55, 1.05, -0.45]}
          scale={0.63}
        >
          <Prim geo={cyl(0.2, 0.2, 0.44, 18)} color="motorCopper" />
          <Prim geo={cyl(0.21, 0.21, 0.05, 18)} color="motorCap" pos={[0, 0.245, 0]} />
          <Prim geo={cyl(0.21, 0.21, 0.05, 18)} color="motorCap" pos={[0, -0.245, 0]} />
          <Prim geo={cyl(0.13, 0.13, 0.02, 16)} color="motorWinding" pos={[0, -0.275, 0]} />
          <Prim geo={cyl(0.025, 0.025, 0.2, 10)} color="steel" pos={[0, 0.36, 0]} />
          <Prim geo={cyl(0.075, 0.075, 0.075, 12)} color="steel" pos={[0, 0.43, 0]} />
          <Prim geo={box(0.34, 0.4, 0.05)} color="plateMetal" pos={[0, 0.02, 0.275]} />
          <Prim geo={box(0.34, 0.4, 0.05)} color="plateMetal" pos={[0, 0.02, -0.275]} />
          <Prim geo={cyl(0.03, 0.03, 0.06, 8)} color="screw" pos={[0.1, 0.08, 0.305]} />
          <Prim geo={cyl(0.03, 0.03, 0.06, 8)} color="screw" pos={[-0.1, 0.08, 0.305]} />
          <Prim geo={box(0.36, 0.3, 0.07)} color="carbon" pos={[0, 0, -0.22]} />
        </PartGroup>

        {/* 30A ESC on the right-rear floor, shifted aft to leave the
            right-front bay free for the flat Radxa board */}
        <PartGroup pos={P(-56, 54, 15)} assemble={[0.492, 0.555]} explode={[-0.1, 0.75, -0.9]}>
          <Prim geo={box(0.5, 0.13, 0.38)} color="escBlack" />
          <Prim geo={box(0.36, 0.03, 0.28)} color="darkMetal" pos={[0, 0.08, 0]} />
          {[-0.09, -0.03, 0.03, 0.09].map((z) => (
            <Prim key={z} geo={box(0.32, 0.075, 0.028)} color="escFin" pos={[0, 0.115, z]} />
          ))}
          <Prim geo={cyl(0.055, 0.055, 0.17, 12)} color="capRed" pos={[0.15, 0.095, 0.11]} rot={[0.12, 0, 0.18]} />
          <Prim geo={cyl(0.05, 0.05, 0.15, 12)} color="chipBlack" pos={[0.02, 0.09, 0.1]} rot={[-0.2, 0, 0]} />
          <Prim geo={box(0.2, 0.035, 0.1)} color="portSilver" pos={[-0.1, 0.07, -0.1]} />
        </PartGroup>

        {/* 3S LiPo pack low in the left-rear side of the tub, opposite the
            Radxa board, terminals facing forward toward the ESC */}
        <PartGroup pos={P(-58, -54, 17.25)} rot={[0, Math.PI, 0]} assemble={[0.505, 0.57]} explode={[-0.55, 0.95, 0.65]}>
          <Prim geo={box(0.78, 0.17, 0.254)} color="battery" />
          <Prim geo={box(0.5, 0.012, 0.17)} color="batteryLabel" pos={[0.04, 0.091, 0]} />
          <Prim geo={box(0.02, 0.13, 0.24)} color="darkMetal" pos={[-0.4, 0, 0]} />
          <Prim geo={cyl(0.022, 0.022, 0.1, 8)} color="wireRed" pos={[-0.445, 0.035, 0.06]} rot={[0, 0, Math.PI / 2]} />
          <Prim geo={cyl(0.022, 0.022, 0.1, 8)} color="wireBlack" pos={[-0.445, -0.025, -0.06]} rot={[0, 0, Math.PI / 2]} />
        </PartGroup>

        {/* MG90S servo seated in the printed servo mount */}
        <PartGroup pos={P(37, -50, 33)} assemble={[0.518, 0.582]} explode={[0.3, 1.05, 0.7]}>
          <Prim geo={box(0.21, 0.262, 0.112)} color="servoBlue" />
          <Prim geo={box(0.3, 0.04, 0.112)} color="escBlack" pos={[0, 0.085, 0]} />
          <Prim geo={box(0.21, 0.04, 0.112)} color="escBlack" pos={[0, 0.15, 0]} />
          <Prim geo={cyl(0.045, 0.045, 0.03, 12)} color="portSilver" pos={[0, 0.185, 0]} />
          <Prim geo={box(0.24, 0.025, 0.04)} color="portSilver" pos={[0.09, 0.185, 0]} />
          <Prim geo={cyl(0.016, 0.016, 0.045, 8)} color="screw" pos={[0.17, 0.2, 0]} />
        </PartGroup>

        {/* wiring loom */}
        <PartGroup assemble={[0.5, 0.585]} explode={[0, 1.0, 0.3]}>
          {WIRES.map((w, i) => (
            <Prim key={i} geo={tube(w.pts, w.radius)} color={w.color} />
          ))}
        </PartGroup>
      </group>
    </SceneCtx.Provider>
  )
}

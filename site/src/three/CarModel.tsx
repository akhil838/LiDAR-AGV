import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { applyColorMix, MATERIALS, type ColorKey } from './palette'
import { box, buildGeometry, cyl, smooth, sph, tor, tube, type GeoSpec, type Vec3 } from './helpers'

export type SceneStore = { progress: number; colorMix: number }

type PartMeta = {
  ref: RefObject<THREE.Group | null>
  assemble: [number, number]
  explode: Vec3
  explodeRot: Vec3
  edgeMat: THREE.LineBasicMaterial
  basePos: Vec3
  baseRot: Vec3
  bright: number
}

type Registry = { items: PartMeta[] }

const SceneCtx = createContext<{ store: SceneStore; registry: Registry } | null>(null)
const EdgeMatCtx = createContext<THREE.LineBasicMaterial | null>(null)

export function createSceneStore(): SceneStore {
  return { progress: 0, colorMix: 0 }
}

/* ------------------------------------------------------------------ */
/*  Declarative part system: every group flies in from an exploded      */
/*  wireframe position, then the whole car crossfades to opaque colour. */
/* ------------------------------------------------------------------ */

type PartGroupProps = {
  children: ReactNode
  pos?: Vec3
  rot?: Vec3
  assemble: [number, number]
  explode?: Vec3
  explodeRot?: Vec3
}

function PartGroup({
  children,
  pos = [0, 0, 0],
  rot = [0, 0, 0],
  assemble,
  explode = [0, 0, 0],
  explodeRot = [0, 0, 0],
}: PartGroupProps) {
  const scene = useContext(SceneCtx)
  const ref = useRef<THREE.Group>(null)
  const edgeMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#E7E3D8',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  )

  useEffect(() => {
    if (!scene) return
    const meta: PartMeta = {
      ref,
      assemble,
      explode,
      explodeRot,
      edgeMat,
      basePos: pos,
      baseRot: rot,
      bright: 0.6,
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
    <group ref={ref} position={pos} rotation={rot}>
      <EdgeMatCtx.Provider value={edgeMat}>{children}</EdgeMatCtx.Provider>
    </group>
  )
}

type PrimProps = {
  geo: GeoSpec
  color: ColorKey
  pos?: Vec3
  rot?: Vec3
  scale?: Vec3 | number
  threshold?: number
}

function Prim({ geo, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1, threshold = 20 }: PrimProps) {
  const edgeMat = useContext(EdgeMatCtx)
  const built = useMemo(() => {
    const geometry = buildGeometry(geo)
    const edges = new THREE.EdgesGeometry(geometry, threshold)
    return { geometry, edges }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <group position={pos} rotation={rot} scale={scale}>
      <mesh geometry={built.geometry} material={MATERIALS[color]} />
      <lineSegments geometry={built.edges} material={edgeMat ?? undefined} />
    </group>
  )
}

/* ------------------------------------------------------------------ */

function LidarSpinner({ store, children }: { store: SceneStore; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * (0.55 + store.colorMix * 8.5)
  })
  return <group ref={ref}>{children}</group>
}

function ScanRings({ store }: { store: SceneStore }) {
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
    const appear = smooth(0.22, 0.32, p)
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
    <group position={[0.35, 0.9, 0]}>
      {rings.map(({ line }, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Wheels (tyre + rim + spokes + suspension arms all fly in as one)    */
/* ------------------------------------------------------------------ */

const WHEELS: {
  id: string
  x: -1 | 1
  z: -1 | 1
  window: [number, number]
  explode: Vec3
}[] = [
  { id: 'rr', x: -1, z: -1, window: [0.062, 0.122], explode: [-0.4, 0.35, -1.15] },
  { id: 'rl', x: -1, z: 1, window: [0.068, 0.128], explode: [-0.4, 0.35, 1.15] },
  { id: 'fr', x: 1, z: -1, window: [0.074, 0.134], explode: [0.4, 0.35, -1.15] },
  { id: 'fl', x: 1, z: 1, window: [0.08, 0.14], explode: [0.4, 0.35, 1.15] },
]

const SPOKE_ANGLES = [0, 1, 2, 3, 4].map((i) => (i / 5) * Math.PI * 2)

function Wheel({ x, z, window, explode }: (typeof WHEELS)[number]) {
  const side = z
  return (
    <PartGroup pos={[x * 1.42, 0.54, z * 1.12]} assemble={window} explode={explode} explodeRot={[0, 0, side * 0.18]}>
      {/* tyre */}
      <Prim geo={cyl(0.54, 0.54, 0.4, 20)} color="tire" rot={[Math.PI / 2, 0, 0]} />
      <Prim geo={tor(0.495, 0.075, 6, 20)} color="tireTread" pos={[0, 0, 0.115]} />
      <Prim geo={tor(0.495, 0.075, 6, 20)} color="tireTread" pos={[0, 0, -0.115]} />
      {/* rim */}
      <Prim geo={cyl(0.27, 0.27, 0.415, 16)} color="wheelMetal" rot={[Math.PI / 2, 0, 0]} />
      <Prim geo={cyl(0.19, 0.19, 0.43, 14)} color="hubDark" rot={[Math.PI / 2, 0, 0]} />
      {SPOKE_ANGLES.map((a, i) => (
        <Prim
          key={i}
          geo={box(0.06, 0.22, 0.04)}
          color="wheelSpoke"
          pos={[Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0.205]}
          rot={[0, 0, a - Math.PI / 2]}
        />
      ))}
      <Prim geo={cyl(0.085, 0.085, 0.445, 12)} color="hubDark" rot={[Math.PI / 2, 0, 0]} />
      {/* suspension arms reaching in towards the tub */}
      <Prim geo={box(0.13, 0.07, 0.64)} color="darkMetal" pos={[0, 0.1, -side * 0.32]} />
      <Prim geo={box(0.13, 0.07, 0.64)} color="darkMetal" pos={[0, -0.12, -side * 0.32]} />
      <Prim geo={box(0.15, 0.24, 0.13)} color="plateMetal" pos={[0, 0, -side * 0.15]} />
      <Prim
        geo={cyl(0.055, 0.055, 0.46, 10)}
        color="shockGold"
        pos={[-0.16, 0.2, -side * 0.34]}
        rot={[side * 0.3, 0, 0]}
      />
      <Prim geo={box(0.3, 0.05, 0.07)} color="plateMetalDark" pos={[0.06, 0.02, -side * 0.26]} />
    </PartGroup>
  )
}

/* ------------------------------------------------------------------ */

const RADXA_PINS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => -0.42 + i * 0.06)

export function CarModel({ store }: { store: SceneStore }) {
  const registry = useMemo<Registry>(() => ({ items: [] }), [])

  useFrame((_, delta) => {
    const p = store.progress
    const mix = store.colorMix
    applyColorMix(mix)

    // White edges fade out as opaque colour fades in, and the whole rig
    // disappears from the edge pass once the car is fully solid.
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

      const active = p >= item.assemble[0] - 0.015 && p <= item.assemble[1] + 0.025
      const assembled = p >= item.assemble[1]
      const blueprint = 1 - smooth(0, 0.05, p)
      let target = 0.58 + blueprint * 0.28
      if (active) target = 1
      else if (assembled) target = 0.74
      item.bright = THREE.MathUtils.damp(item.bright, target, 7, delta)
      item.edgeMat.opacity = item.bright * (1 - mix)
      item.edgeMat.color.set(active && mix < 0.5 ? '#FFFFFF' : '#E7E3D8')
    }
  })

  return (
    <SceneCtx.Provider value={{ store, registry }}>
      <group>
        {/* ---------- 01 · chassis & rolling gear ---------- */}
        <PartGroup pos={[0, 0.56, 0]} assemble={[0.055, 0.105]} explode={[0, -1.25, 0]}>
          <Prim geo={box(2.9, 0.36, 1.52)} color="tub" />
          <Prim geo={box(1.3, 0.1, 1.3)} color="carbon" pos={[0.15, -0.21, 0]} />
          <Prim geo={box(2.95, 0.13, 0.1)} color="carbon" pos={[0, 0.13, 0.77]} />
          <Prim geo={box(2.95, 0.13, 0.1)} color="carbon" pos={[0, 0.13, -0.77]} />
          <Prim geo={box(0.42, 0.14, 1.34)} color="carbon" pos={[1.42, 0.12, 0]} rot={[0, 0, -0.32]} />
          <Prim geo={box(0.42, 0.14, 1.34)} color="carbon" pos={[-1.42, 0.12, 0]} rot={[0, 0, 0.32]} />
          <Prim geo={cyl(0.13, 0.13, 0.95, 14)} color="darkMetal" pos={[-0.35, 0.02, 0]} rot={[Math.PI / 2, 0, 0]} />
        </PartGroup>

        <PartGroup pos={[0.72, 0.8, 0]} assemble={[0.07, 0.12]} explode={[0.35, 0.9, 0.15]} explodeRot={[0, 0.25, 0.08]}>
          <Prim geo={box(1.25, 0.05, 1.22)} color="plateMetal" />
          {[-0.36, 0, 0.36].map((x) => (
            <Prim key={x} geo={box(0.035, 0.012, 0.62)} color="slot" pos={[x, 0.031, 0]} />
          ))}
          {[
            [-0.55, -0.52],
            [-0.55, 0.52],
            [0.55, -0.52],
            [0.55, 0.52],
          ].map(([x, z], i) => (
            <Prim key={i} geo={cyl(0.04, 0.04, 0.028, 10)} color="screw" pos={[x, 0.036, z]} />
          ))}
          {[
            [-0.5, -0.48],
            [-0.5, 0.48],
            [0.5, -0.48],
            [0.5, 0.48],
          ].map(([x, z], i) => (
            <Prim key={i} geo={cyl(0.055, 0.055, 0.15, 10)} color="darkMetal" pos={[x, -0.11, z]} />
          ))}
        </PartGroup>

        <PartGroup pos={[-0.72, 0.8, 0]} assemble={[0.085, 0.135]} explode={[-0.35, 0.9, -0.15]} explodeRot={[0, -0.25, -0.08]}>
          <Prim geo={box(1.25, 0.05, 1.22)} color="plateMetalDark" />
          {[-0.36, 0, 0.36].map((x) => (
            <Prim key={x} geo={box(0.035, 0.012, 0.62)} color="slot" pos={[x, 0.031, 0]} />
          ))}
          {[
            [-0.55, -0.52],
            [-0.55, 0.52],
            [0.55, -0.52],
            [0.55, 0.52],
          ].map(([x, z], i) => (
            <Prim key={i} geo={cyl(0.04, 0.04, 0.028, 10)} color="screw" pos={[x, 0.036, z]} />
          ))}
          {[
            [-0.5, -0.48],
            [-0.5, 0.48],
            [0.5, -0.48],
            [0.5, 0.48],
          ].map(([x, z], i) => (
            <Prim key={i} geo={cyl(0.055, 0.055, 0.15, 10)} color="darkMetal" pos={[x, -0.11, z]} />
          ))}
        </PartGroup>

        <PartGroup pos={[2.05, 0.62, 0]} assemble={[0.09, 0.14]} explode={[1.0, 0.15, 0]}>
          <Prim geo={box(0.14, 0.18, 1.55)} color="carbon" />
          <Prim geo={box(0.52, 0.09, 0.1)} color="darkMetal" pos={[-0.25, 0, 0.46]} />
          <Prim geo={box(0.52, 0.09, 0.1)} color="darkMetal" pos={[-0.25, 0, -0.46]} />
        </PartGroup>

        <PartGroup pos={[-2.05, 0.62, 0]} assemble={[0.095, 0.145]} explode={[-1.0, 0.15, 0]}>
          <Prim geo={box(0.14, 0.18, 1.55)} color="carbon" />
          <Prim geo={box(0.52, 0.09, 0.1)} color="darkMetal" pos={[0.25, 0, 0.46]} />
          <Prim geo={box(0.52, 0.09, 0.1)} color="darkMetal" pos={[0.25, 0, -0.46]} />
        </PartGroup>

        <PartGroup pos={[1.28, 0.9, 0]} assemble={[0.105, 0.155]} explode={[0.25, 1.0, 0.35]}>
          <Prim geo={box(0.36, 0.32, 0.06)} color="carbon" pos={[0, 0, 0.42]} />
          <Prim geo={box(0.36, 0.32, 0.06)} color="carbon" pos={[0, 0, -0.42]} />
          <Prim geo={box(0.07, 0.07, 0.9)} color="darkMetal" pos={[0, 0.06, 0]} />
          <Prim geo={sph(0.055, 12, 8)} color="shockGold" pos={[0, 0.07, 0.34]} />
          <Prim geo={sph(0.055, 12, 8)} color="shockGold" pos={[0, 0.07, -0.34]} />
        </PartGroup>

        {WHEELS.map((w) => (
          <Wheel key={w.id} {...w} />
        ))}

        {/* ---------- 02 · LiDAR perception ---------- */}
        <PartGroup pos={[0.35, 0.82, 0]} assemble={[0.21, 0.265]} explode={[0, 1.1, 0.3]}>
          <Prim geo={cyl(0.36, 0.38, 0.08, 18)} color="lidarBase" pos={[0, 0.04, 0]} />
          <Prim geo={cyl(0.3, 0.32, 0.08, 18)} color="darkMetal" pos={[0, 0.12, 0]} />
          <Prim geo={box(0.09, 0.07, 0.06)} color="steel" pos={[0.2, 0.045, 0.27]} />
        </PartGroup>

        <PartGroup pos={[0.35, 1.0, 0]} assemble={[0.24, 0.3]} explode={[0.35, 1.6, 0]} explodeRot={[0, 0.5, 0]}>
          <Prim geo={cyl(0.375, 0.375, 0.32, 20)} color="lidarBlack" pos={[0, 0.16, 0]} />
          <Prim geo={tor(0.378, 0.016, 6, 24)} color="darkMetal" pos={[0, 0.055, 0]} rot={[Math.PI / 2, 0, 0]} />
          <Prim geo={box(0.07, 0.1, 0.03)} color="lidarCap" pos={[0, 0.19, 0.372]} />
          <Prim geo={sph(0.035, 10, 8)} color="capRed" pos={[0.17, 0.015, 0.33]} />
        </PartGroup>

        <PartGroup pos={[0.35, 1.35, 0]} assemble={[0.27, 0.33]} explode={[0.2, 2.1, -0.3]} explodeRot={[0, 1.2, 0]}>
          <LidarSpinner store={store}>
            <Prim geo={cyl(0.372, 0.372, 0.07, 20)} color="lidarCap" pos={[0, 0, 0]} />
            <Prim geo={cyl(0.33, 0.36, 0.025, 20)} color="lidarBase" pos={[0, 0.047, 0]} />
            <Prim geo={box(0.1, 0.016, 0.05)} color="accent" pos={[0.2, 0.034, 0]} />
            <Prim geo={box(0.03, 0.02, 0.2)} color="darkMetal" pos={[-0.14, 0.034, 0.12]} rot={[0, 0.7, 0]} />
          </LidarSpinner>
        </PartGroup>

        <ScanRings store={store} />

        {/* ---------- 03 · Radxa compute board ---------- */}
        <PartGroup
          pos={[-0.78, 0.876, -0.32]}
          assemble={[0.35, 0.425]}
          explode={[-0.55, 1.15, -1.0]}
          explodeRot={[0.25, 0.5, 0.15]}
        >
          <Prim geo={box(1.05, 0.045, 0.62)} color="boardRed" />
          <Prim geo={box(0.26, 0.04, 0.26)} color="chipBlack" pos={[-0.02, 0.042, -0.02]} />
          <Prim geo={box(0.16, 0.022, 0.16)} color="chipGrey" pos={[0.21, 0.033, 0.15]} />
          <Prim geo={box(0.1, 0.02, 0.1)} color="chipBlack" pos={[-0.37, 0.032, 0.18]} />
          <Prim geo={box(0.14, 0.085, 0.17)} color="portSilver" pos={[0.43, 0.055, 0.16]} />
          <Prim geo={box(0.14, 0.085, 0.17)} color="portSilver" pos={[0.43, 0.055, -0.14]} />
          <Prim geo={box(0.12, 0.07, 0.15)} color="portSilver" pos={[-0.43, 0.05, -0.2]} />
          <Prim geo={box(0.12, 0.07, 0.12)} color="portSilver" pos={[-0.43, 0.05, 0.14]} />
          <Prim geo={box(0.52, 0.03, 0.065)} color="chipBlack" pos={[-0.2, 0.037, -0.26]} />
          {RADXA_PINS.map((x) => (
            <Prim key={x} geo={box(0.026, 0.05, 0.026)} color="gpioGold" pos={[x, 0.052, -0.26]} />
          ))}
          <Prim geo={box(0.17, 0.022, 0.13)} color="chipGrey" pos={[-0.26, 0.033, 0.19]} />
          <Prim geo={cyl(0.027, 0.027, 0.05, 8)} color="holeDark" pos={[-0.47, 0.006, -0.26]} />
          <Prim geo={cyl(0.027, 0.027, 0.05, 8)} color="holeDark" pos={[-0.47, 0.006, 0.26]} />
          <Prim geo={cyl(0.027, 0.027, 0.05, 8)} color="holeDark" pos={[0.47, 0.006, -0.26]} />
          <Prim geo={cyl(0.027, 0.027, 0.05, 8)} color="holeDark" pos={[0.47, 0.006, 0.26]} />
          {[
            [-0.44, -0.23],
            [-0.44, 0.23],
            [0.44, -0.23],
            [0.44, 0.23],
          ].map(([x, z], i) => (
            <Prim key={i} geo={cyl(0.045, 0.045, 0.1, 8)} color="steel" pos={[x, -0.1, z]} />
          ))}
        </PartGroup>

        {/* ---------- 04 · propulsion, steering & wiring ---------- */}
        <PartGroup
          pos={[-1.36, 1.04, 0]}
          assemble={[0.49, 0.56]}
          explode={[-0.6, 1.25, -0.45]}
          explodeRot={[0.15, 0.35, 0.25]}
        >
          <Prim geo={cyl(0.2, 0.2, 0.44, 18)} color="motorCopper" rot={[0, 0, Math.PI / 2]} />
          <Prim geo={cyl(0.21, 0.21, 0.05, 18)} color="motorCap" pos={[0.245, 0, 0]} rot={[0, 0, Math.PI / 2]} />
          <Prim geo={cyl(0.21, 0.21, 0.05, 18)} color="motorCap" pos={[-0.245, 0, 0]} rot={[0, 0, Math.PI / 2]} />
          <Prim geo={cyl(0.13, 0.13, 0.02, 16)} color="motorWinding" pos={[-0.275, 0, 0]} rot={[0, 0, Math.PI / 2]} />
          <Prim geo={cyl(0.045, 0.045, 0.16, 10)} color="steel" pos={[0.34, 0, 0]} rot={[0, 0, Math.PI / 2]} />
          <Prim geo={cyl(0.075, 0.075, 0.075, 12)} color="steel" pos={[0.43, 0, 0]} rot={[0, 0, Math.PI / 2]} />
          <Prim geo={box(0.34, 0.4, 0.05)} color="plateMetal" pos={[0, 0.04, 0.275]} />
          <Prim geo={box(0.34, 0.4, 0.05)} color="plateMetal" pos={[0, 0.04, -0.275]} />
          <Prim geo={cyl(0.03, 0.03, 0.06, 8)} color="screw" pos={[0.1, 0.14, 0.305]} rot={[Math.PI / 2, 0, 0]} />
          <Prim geo={cyl(0.03, 0.03, 0.06, 8)} color="screw" pos={[-0.1, 0.14, 0.305]} rot={[Math.PI / 2, 0, 0]} />
          <Prim geo={box(0.36, 0.07, 0.3)} color="carbon" pos={[0, -0.22, 0]} />
        </PartGroup>

        <PartGroup
          pos={[-0.38, 0.93, 0.48]}
          assemble={[0.51, 0.575]}
          explode={[-0.15, 1.0, 0.9]}
          explodeRot={[-0.15, 0.25, 0.1]}
        >
          <Prim geo={box(0.5, 0.13, 0.38)} color="escBlack" />
          <Prim geo={box(0.36, 0.03, 0.28)} color="darkMetal" pos={[0, 0.08, 0]} />
          {[-0.09, -0.03, 0.03, 0.09].map((z) => (
            <Prim key={z} geo={box(0.32, 0.075, 0.028)} color="escFin" pos={[0, 0.115, z]} />
          ))}
          <Prim geo={cyl(0.055, 0.055, 0.17, 12)} color="capRed" pos={[0.15, 0.095, 0.11]} rot={[0.12, 0, 0.18]} />
          <Prim geo={cyl(0.05, 0.05, 0.15, 12)} color="chipBlack" pos={[0.02, 0.09, 0.1]} rot={[-0.2, 0, 0]} />
          <Prim geo={box(0.2, 0.035, 0.1)} color="portSilver" pos={[-0.1, 0.07, -0.1]} />
        </PartGroup>

        <PartGroup pos={[-0.98, 0.91, 0.44]} assemble={[0.515, 0.575]} explode={[0, 0.55, 0.75]} explodeRot={[0, 0.3, 0]}>
          <Prim geo={box(0.46, 0.16, 0.32)} color="battery" />
          <Prim geo={box(0.3, 0.012, 0.18)} color="batteryLabel" pos={[0.02, 0.086, 0]} />
          <Prim geo={box(0.018, 0.12, 0.28)} color="darkMetal" pos={[0.238, 0, 0]} />
          <Prim geo={cyl(0.022, 0.022, 0.1, 8)} color="wireRed" pos={[0.28, 0.03, 0.06]} rot={[0, 0, Math.PI / 2]} />
          <Prim geo={cyl(0.022, 0.022, 0.1, 8)} color="wireBlack" pos={[0.28, -0.02, -0.06]} rot={[0, 0, Math.PI / 2]} />
        </PartGroup>

        <PartGroup pos={[1.12, 0.94, 0.36]} assemble={[0.53, 0.595]} explode={[0.6, 1.05, 0.9]} explodeRot={[0.2, -0.3, 0.2]}>
          <Prim geo={box(0.34, 0.32, 0.17)} color="servoBlue" />
          <Prim geo={box(0.46, 0.045, 0.23)} color="escBlack" pos={[0, 0.075, 0]} />
          <Prim geo={box(0.35, 0.04, 0.18)} color="escBlack" pos={[0, 0.18, 0]} />
          <Prim geo={cyl(0.05, 0.05, 0.035, 12)} color="portSilver" pos={[0, 0.215, 0]} />
          <Prim geo={box(0.36, 0.03, 0.05)} color="portSilver" pos={[0.12, 0.215, 0]} />
          <Prim geo={cyl(0.018, 0.018, 0.05, 8)} color="screw" pos={[0.27, 0.235, 0]} />
          <Prim geo={box(0.03, 0.03, 0.62)} color="steel" pos={[0.2, -0.22, 0.36]} rot={[0, -0.34, 0]} />
          <Prim geo={box(0.03, 0.03, 0.62)} color="steel" pos={[0.2, -0.22, -0.36]} rot={[0, 0.34, 0]} />
        </PartGroup>

        <PartGroup pos={[0, 0, 0]} assemble={[0.555, 0.615]} explode={[0, 0.85, 0.4]}>
          <Prim
            geo={tube(
              [
                [-0.72, 0.985, 0.36],
                [-0.62, 1.19, 0.44],
                [-0.5, 0.95, 0.48],
              ],
              0.036,
            )}
            color="wireRed"
            threshold={24}
          />
          <Prim
            geo={tube(
              [
                [-0.72, 0.96, 0.52],
                [-0.58, 1.12, 0.59],
                [-0.42, 0.95, 0.58],
              ],
              0.036,
            )}
            color="wireBlack"
            threshold={24}
          />
          <Prim
            geo={tube(
              [
                [-0.74, 0.93, 0.4],
                [-0.99, 1.1, 0.24],
                [-1.2, 1.06, 0.1],
              ],
              0.03,
            )}
            color="wireRed"
            threshold={24}
          />
        </PartGroup>

        <PartGroup pos={[0, 0, 0]} assemble={[0.575, 0.63]} explode={[0.2, 1.0, -0.2]}>
          <Prim
            geo={tube(
              [
                [-0.34, 0.92, -0.2],
                [-0.08, 1.13, -0.08],
                [0.18, 1.02, 0.0],
              ],
              0.032,
            )}
            color="wireWhite"
            threshold={24}
          />
          <Prim
            geo={tube(
              [
                [-0.25, 0.92, -0.12],
                [0.3, 1.13, 0.16],
                [0.82, 1.03, 0.32],
                [1.04, 0.92, 0.36],
              ],
              0.032,
            )}
            color="wireYellow"
            threshold={24}
          />
          <Prim
            geo={tube(
              [
                [-0.62, 0.97, 0.46],
                [-0.86, 1.18, 0.3],
                [-1.12, 1.12, 0.08],
              ],
              0.03,
            )}
            color="wireBlack"
            threshold={24}
          />
          <Prim
            geo={tube(
              [
                [-0.6, 0.95, 0.44],
                [-0.85, 1.12, 0.2],
                [-1.1, 1.08, 0.02],
              ],
              0.028,
            )}
            color="wireGreen"
            threshold={24}
          />
        </PartGroup>

        {/* ---------- 05 · finishing details ---------- */}
        <PartGroup
          pos={[2.16, 1.0, 0]}
          assemble={[0.65, 0.705]}
          explode={[0.9, 1.1, 0.3]}
          explodeRot={[0, 0, -0.4]}
        >
          <Prim geo={box(0.16, 0.16, 1.52)} color="carbon" />
          <Prim geo={box(0.52, 0.075, 0.09)} color="darkMetal" pos={[-0.22, -0.08, 0.46]} rot={[0, 0, 0.34]} />
          <Prim geo={box(0.52, 0.075, 0.09)} color="darkMetal" pos={[-0.22, -0.08, -0.46]} rot={[0, 0, 0.34]} />
        </PartGroup>

        <PartGroup
          pos={[-2.05, 1.0, 0]}
          assemble={[0.665, 0.72]}
          explode={[-0.9, 1.1, -0.3]}
          explodeRot={[0, 0, 0.4]}
        >
          <Prim geo={box(0.16, 0.16, 1.48)} color="carbon" />
          <Prim geo={box(0.5, 0.075, 0.09)} color="darkMetal" pos={[0.21, -0.08, 0.44]} rot={[0, 0, -0.34]} />
          <Prim geo={box(0.5, 0.075, 0.09)} color="darkMetal" pos={[0.21, -0.08, -0.44]} rot={[0, 0, -0.34]} />
        </PartGroup>

        <PartGroup pos={[-0.98, 1.0, 0.44]} assemble={[0.68, 0.735]} explode={[0, 0.7, 0.2]}>
          <Prim geo={box(0.07, 0.025, 0.36)} color="carbon" />
          <Prim geo={box(0.07, 0.17, 0.025)} color="carbon" pos={[0, -0.085, 0.175]} />
          <Prim geo={box(0.07, 0.17, 0.025)} color="carbon" pos={[0, -0.085, -0.175]} />
        </PartGroup>

        <PartGroup pos={[0.35, 1.0, 0]} assemble={[0.69, 0.745]} explode={[0.25, 1.8, 0.45]} explodeRot={[0, 0.6, 0]}>
          <Prim geo={tor(0.381, 0.026, 6, 28)} color="carbon" pos={[0, 0.035, 0]} rot={[Math.PI / 2, 0, 0]} />
          <Prim geo={cyl(0.075, 0.075, 0.045, 12)} color="darkMetal" pos={[-0.29, 0.1, 0.22]} />
          {[
            [-0.27, -0.25],
            [0.27, -0.25],
            [-0.27, 0.25],
            [0.27, 0.25],
          ].map(([x, z], i) => (
            <Prim key={i} geo={cyl(0.035, 0.035, 0.06, 8)} color="steel" pos={[x, -0.15, z]} />
          ))}
        </PartGroup>

        {WHEELS.map((w, i) => (
          <PartGroup
            key={`cap-${w.id}`}
            pos={[w.x * 1.42, 0.54, w.z * 1.33]}
            assemble={[0.7 + i * 0.006, 0.748 + i * 0.004]}
            explode={[w.x * 0.2, 0.42, w.z * 1.05]}
          >
            <Prim geo={cyl(0.075, 0.075, 0.04, 12)} color="shockGold" rot={[Math.PI / 2, 0, 0]} />
            <Prim geo={cyl(0.032, 0.032, 0.05, 8)} color="carbon" rot={[Math.PI / 2, 0, 0]} />
          </PartGroup>
        ))}
      </group>
    </SceneCtx.Provider>
  )
}

import { memo, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CarModel, type SceneStore } from './CarModel'
import { clamp } from './helpers'

function CameraRig({ store }: { store: SceneStore }) {
  const { camera, size } = useThree()
  const lookAt = useMemo(() => new THREE.Vector3(0, 1.2, 0), [])
  const lookTarget = useMemo(() => new THREE.Vector3(0, 1.2, 0), [])
  const desired = useMemo(() => new THREE.Vector3(), [])
  const parallax = useRef({ x: 0, y: 0 })
  const pointerTarget = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerTarget.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((state, delta) => {
    const p = clamp(store.progress, 0, 1)
    const aspect = size.width / Math.max(1, size.height)
    const fit = clamp(0.92 / aspect, 1, 1.85)
    const t = state.clock.elapsedTime

    const angle = 2.45 - p * 0.55 + Math.sin(t * 0.22) * 0.045
    const radius = (11.3 - p * 0.95) * fit
    const height = (5.4 - p * 0.5) * fit

    parallax.current.x = THREE.MathUtils.damp(parallax.current.x, pointerTarget.current.x, 2.4, delta)
    parallax.current.y = THREE.MathUtils.damp(parallax.current.y, pointerTarget.current.y, 2.4, delta)

    desired.set(
      Math.sin(angle) * radius + parallax.current.x * 0.65,
      height + parallax.current.y * 0.5,
      Math.cos(angle) * radius,
    )
    camera.position.lerp(desired, 1 - Math.exp(-delta * 3.4))

    lookTarget.set(0, 1.25 - p * 0.2, 0)
    lookAt.lerp(lookTarget, 1 - Math.exp(-delta * 4))
    camera.lookAt(lookAt)
  })

  return null
}

export const BuildScene = memo(function BuildScene({ store }: { store: SceneStore }) {
  return (
    <Canvas
      flat
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 30, near: 0.1, far: 90, position: [7.2, 5.4, -8.7] }}
    >
      <CameraRig store={store} />

      <hemisphereLight args={['#F5F0E6', '#1B1E23', 0.9]} />
      <directionalLight position={[7, 11, -6]} intensity={2.4} color="#FFF5E8" />
      <directionalLight position={[-9, 5, 8]} intensity={1.5} color="#CBD9FF" />
      <directionalLight position={[2, 3, -10]} intensity={0.85} color="#FFFFFF" />

      {/* Flat display plinth + plain line grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[16, 64]} />
        <meshStandardMaterial color="#0F1114" roughness={0.96} metalness={0} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.014, 0]}>
        <circleGeometry args={[2.7, 56]} />
        <meshBasicMaterial color="#060709" transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <gridHelper args={[22, 22, '#2B2F36', '#1A1D21']} position={[0, 0, 0]} />

      <CarModel store={store} />
    </Canvas>
  )
})

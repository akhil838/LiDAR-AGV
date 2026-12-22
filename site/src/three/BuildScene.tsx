import { Component, memo, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CarModel, type SceneStore } from './CarModel'
import { clamp } from './helpers'

function webglAvailable(): boolean {
  if (typeof window === 'undefined') return true
  try {
    const canvas = document.createElement('canvas')
    const gl = (canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function SceneFallback() {
  return (
    <div className="build-fallback" role="img" aria-label="Static wireframe of the four-wheeled AGV">
      <svg viewBox="0 0 460 240" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 190h400" opacity="0.35" />
        <rect x="120" y="96" width="220" height="62" rx="10" />
        <path d="M150 96V78h160v18M122 128h216" opacity="0.6" />
        <circle cx="150" cy="170" r="24" />
        <circle cx="310" cy="170" r="24" />
        <circle cx="150" cy="170" r="8" />
        <circle cx="310" cy="170" r="8" />
        <rect x="204" y="58" width="52" height="22" rx="4" />
        <path d="M230 34v14M196 40a44 44 0 0 1 68 0" strokeDasharray="4 7" opacity="0.7" />
        <path d="M336 110h44M360 110v18" opacity="0.75" />
        <circle cx="356" cy="132" r="4" fill="#FF5A1F" stroke="none" />
        <path d="M78 118h42M78 118l14-9M78 118l14 9" opacity="0.75" />
      </svg>
      <strong className="mono">3D ASSEMBLY UNAVAILABLE</strong>
      <span className="build-fallback-note">
        WebGL is disabled or blocked in this browser. Enable hardware acceleration to watch the live wireframe — the six
        build stages below still scroll with you.
      </span>
    </div>
  )
}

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
    const radius = (12.6 - p * 2.2) * fit
    const height = (6.0 - p * 0.65) * fit

    parallax.current.x = THREE.MathUtils.damp(parallax.current.x, pointerTarget.current.x, 2.4, delta)
    parallax.current.y = THREE.MathUtils.damp(parallax.current.y, pointerTarget.current.y, 2.4, delta)

    desired.set(
      Math.sin(angle) * radius + parallax.current.x * 0.65,
      height + parallax.current.y * 0.5,
      Math.cos(angle) * radius,
    )
    camera.position.lerp(desired, 1 - Math.exp(-delta * 3.4))

    lookTarget.set(0, 1.55 - p * 0.48, 0)
    lookAt.lerp(lookTarget, 1 - Math.exp(-delta * 4))
    camera.lookAt(lookAt)
  })

  return null
}

export const BuildScene = memo(function BuildScene({ store }: { store: SceneStore }) {
  const supported = useMemo(() => webglAvailable(), [])
  const fallback = <SceneFallback />
  if (!supported) return fallback
  return (
    <SceneErrorBoundary fallback={fallback}>
      <Canvas
        flat
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
        camera={{ fov: 30, near: 0.1, far: 90, position: [7.2, 5.4, -8.7] }}
      >
      <CameraRig store={store} />

      <hemisphereLight args={['#F5F0E6', '#1B1E23', 1.05]} />
      <directionalLight position={[7, 11, -6]} intensity={2.6} color="#FFF5E8" />
      <directionalLight position={[-9, 5, 8]} intensity={1.75} color="#CBD9FF" />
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
    </SceneErrorBoundary>
  )
})

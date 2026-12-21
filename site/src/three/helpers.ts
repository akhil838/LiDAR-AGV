import * as THREE from 'three'

export type Vec3 = [number, number, number]

export type GeoSpec =
  | { t: 'box'; args: [number, number, number] }
  | { t: 'cyl'; args: [number, number, number, number?] }
  | { t: 'torus'; args: [number, number, number?, number?, number?] }
  | { t: 'sphere'; args: [number, number?, number?] }
  | { t: 'tube'; args: Vec3[]; radius: number }

export const box = (w: number, h: number, d: number): GeoSpec => ({ t: 'box', args: [w, h, d] })
export const cyl = (rt: number, rb: number, h: number, seg = 16): GeoSpec => ({ t: 'cyl', args: [rt, rb, h, seg] })
export const tor = (r: number, tube: number, rs = 8, ts = 20, arc = Math.PI * 2): GeoSpec => ({
  t: 'torus',
  args: [r, tube, rs, ts, arc],
})
export const sph = (r: number, w = 14, h = 10): GeoSpec => ({ t: 'sphere', args: [r, w, h] })
export const tube = (pts: Vec3[], radius = 0.035): GeoSpec => ({ t: 'tube', args: pts, radius })

export function clamp(v: number, a: number, b: number) {
  return Math.min(b, Math.max(a, v))
}

export function smooth(edge0: number, edge1: number, x: number) {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

export function buildGeometry(spec: GeoSpec): THREE.BufferGeometry {
  switch (spec.t) {
    case 'box': {
      const [w, h, d] = spec.args
      return new THREE.BoxGeometry(w, h, d)
    }
    case 'cyl': {
      const [rt, rb, h, seg = 16] = spec.args
      return new THREE.CylinderGeometry(rt, rb, h, seg, 1, false)
    }
    case 'torus': {
      const [r, t, rs = 8, ts = 20, arc = Math.PI * 2] = spec.args
      return new THREE.TorusGeometry(r, t, rs, ts, arc)
    }
    case 'sphere': {
      const [r, w = 14, h = 10] = spec.args
      return new THREE.SphereGeometry(r, w, h)
    }
    case 'tube': {
      const curve = new THREE.CatmullRomCurve3(
        spec.args.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
        false,
        'catmullrom',
        0.5,
      )
      return new THREE.TubeGeometry(curve, 28, spec.radius, 5, false)
    }
  }
}

'use client'

import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'

/* ------------------------------------------------------------------ */
/*  Shared wave function (same maths on CPU and GPU so the ship floats) */
/* ------------------------------------------------------------------ */

const DRIFT = 3.2 // how fast the sea slides past the hull (illusion of sailing)

export function waveHeight(x: number, z: number, t: number) {
  const px = x + t * DRIFT
  return (
    0.34 * Math.sin((px * 0.9 + z * 0.4) * 0.55 + t * 1.1) +
    0.2 * Math.sin((-px * 0.3 + z * 1.0) * 0.9 + t * 1.4) +
    0.09 * Math.sin((px * 1.0 - z * 0.7) * 1.7 + t * 1.9)
  )
}

const SUN_DIR = new THREE.Vector3(-0.55, 0.1, -1).normalize()
const HORIZON = new THREE.Color('#f0a35e')

/* ------------------------------------------------------------------ */
/*  Sky                                                                 */
/* ------------------------------------------------------------------ */

function Sky() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: { uSun: { value: SUN_DIR } },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vDir;
          uniform vec3 uSun;
          void main() {
            float h = clamp(vDir.y, -0.1, 1.0);
            vec3 zenith  = vec3(0.016, 0.043, 0.085);
            vec3 mid     = vec3(0.09, 0.19, 0.31);
            vec3 low     = vec3(0.78, 0.36, 0.30);
            vec3 horizon = vec3(0.98, 0.70, 0.38);
            vec3 col = mix(horizon, low, smoothstep(0.0, 0.07, h));
            col = mix(col, mid, smoothstep(0.05, 0.32, h));
            col = mix(col, zenith, smoothstep(0.28, 0.85, h));
            float s = max(dot(normalize(vDir), uSun), 0.0);
            col += vec3(1.0, 0.72, 0.38) * pow(s, 24.0) * 0.55;
            col += vec3(1.0, 0.86, 0.6) * pow(s, 700.0) * 2.4;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    [],
  )
  return (
    <mesh material={material} renderOrder={-10}>
      <sphereGeometry args={[420, 32, 24]} />
    </mesh>
  )
}

function Stars() {
  const geo = useMemo(() => {
    const n = 380
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const u = Math.random()
      const v = 0.18 + Math.random() * 0.8
      const theta = u * Math.PI * 2
      const r = 390
      const y = v * r
      const rr = Math.sqrt(r * r - y * y)
      pos[i * 3] = Math.cos(theta) * rr
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = Math.sin(theta) * rr
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])
  return (
    <points geometry={geo}>
      <pointsMaterial color="#fff6e0" size={1.6} sizeAttenuation={false} transparent opacity={0.75} depthWrite={false} fog={false} />
    </points>
  )
}

/* ------------------------------------------------------------------ */
/*  Ocean                                                               */
/* ------------------------------------------------------------------ */

function Ocean({ reduced, segments }: { reduced: boolean; segments: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSun: { value: SUN_DIR },
      uHorizon: { value: HORIZON },
    }),
    [],
  )

  useFrame((state) => {
    if (mat.current && !reduced) mat.current.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -60]}>
      <planeGeometry args={[360, 360, segments, segments]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          uniform float uTime;
          varying vec3 vWorld;
          varying vec3 vNormal;
          varying float vH;
          const float DRIFT = ${DRIFT.toFixed(2)};
          float wave(vec2 p, float t) {
            float px = p.x + t * DRIFT;
            float z = p.y;
            return 0.34 * sin((px * 0.9 + z * 0.4) * 0.55 + t * 1.1)
                 + 0.20 * sin((-px * 0.3 + z * 1.0) * 0.9 + t * 1.4)
                 + 0.09 * sin((px * 1.0 - z * 0.7) * 1.7 + t * 1.9);
          }
          void main() {
            vec4 w = modelMatrix * vec4(position, 1.0);
            vec2 p = w.xz;
            float e = 0.35;
            float h = wave(p, uTime);
            float hx = wave(p + vec2(e, 0.0), uTime);
            float hz = wave(p + vec2(0.0, e), uTime);
            vNormal = normalize(vec3(h - hx, e, h - hz));
            vH = h;
            w.y += h;
            vWorld = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }
        `}
        fragmentShader={/* glsl */ `
          uniform vec3 uSun;
          uniform vec3 uHorizon;
          uniform float uTime;
          varying vec3 vWorld;
          varying vec3 vNormal;
          varying float vH;
          void main() {
            vec3 V = normalize(cameraPosition - vWorld);
            // fine ripples in the fragment stage so the sea never looks plastic
            vec2 q = vWorld.xz;
            vec3 ripple = vec3(
              sin(q.x * 3.1 + q.y * 1.3 + uTime * 2.2) * 0.045 + sin(q.y * 5.3 - uTime * 1.7) * 0.02,
              0.0,
              sin(q.y * 2.7 - q.x * 1.1 + uTime * 1.9) * 0.045 + sin(q.x * 4.9 + uTime * 2.1) * 0.02
            );
            vec3 N = normalize(vNormal + ripple);
            float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);

            vec3 deep    = vec3(0.012, 0.075, 0.115);
            vec3 shallow = vec3(0.05, 0.30, 0.37);
            vec3 col = mix(deep, shallow, smoothstep(-0.55, 0.6, vH));

            vec3 skyRef = mix(vec3(0.08, 0.18, 0.30), uHorizon, pow(1.0 - clamp(N.y, 0.0, 1.0), 0.6) * 0.9);
            col = mix(col, skyRef, fres * 0.8);

            vec3 R = reflect(-V, N);
            float glint = pow(max(dot(R, uSun), 0.0), 140.0) * 2.6;
            float glow  = pow(max(dot(R, uSun), 0.0), 10.0) * 0.35;
            col += vec3(1.0, 0.76, 0.45) * (glint + glow);

            // foam on crests
            float foam = smoothstep(0.62, 0.9, vH + ripple.x * 3.0);
            col = mix(col, vec3(0.95, 0.9, 0.82), foam * 0.35);

            float dist = length(vWorld - cameraPosition);
            float f = smoothstep(55.0, 230.0, dist);
            col = mix(col, uHorizon * vec3(1.0, 0.82, 0.7), f);
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/*  Ship                                                                */
/* ------------------------------------------------------------------ */

const C = {
  hullDark: '#24435a',
  antifoul: '#b8372a',
  deck: '#7c3a2c',
  pipe: '#d4523a',
  pipeDark: '#a63a28',
  walkway: '#f4c542',
  white: '#fff9ec',
  glass: '#0b1a24',
  steel: '#53646e',
}

function hullShape(scale = 1) {
  const s = new THREE.Shape()
  const w = 1.3 * scale
  s.moveTo(-7 * scale, -w * 0.96)
  s.lineTo(4.0 * scale, -w)
  s.quadraticCurveTo(6.5 * scale, -w * 0.82, 7.8 * scale, 0)
  s.quadraticCurveTo(6.5 * scale, w * 0.82, 4.0 * scale, w)
  s.lineTo(-7 * scale, w * 0.96)
  s.closePath()
  return s
}

function Ship({ reduced }: { reduced: boolean }) {
  const outer = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Group>(null)
  const radar = useRef<THREE.Mesh>(null)

  const hullGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(hullShape(1), { depth: 1.55, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 18 })
    return g
  }, [])
  const lowGeo = useMemo(
    () => new THREE.ExtrudeGeometry(hullShape(1), { depth: 0.95, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.01, bevelSegments: 1, curveSegments: 18 }),
    [],
  )
  const deckGeo = useMemo(
    () => new THREE.ExtrudeGeometry(hullShape(0.95), { depth: 0.07, bevelEnabled: false, curveSegments: 18 }),
    [],
  )

  useFrame((state) => {
    const t = reduced ? 1.4 : state.clock.elapsedTime
    const g = outer.current
    if (!g) return
    const hC = waveHeight(0, 0, t)
    const hB = waveHeight(6, 0, t)
    const hS = waveHeight(-6, 0, t)
    const hP = waveHeight(0, -1.5, t)
    const hSt = waveHeight(0, 1.5, t)
    g.position.y = hC * 0.7 + 0.42
    g.rotation.z = Math.atan2(hB - hS, 12) * 0.85
    g.rotation.x = Math.atan2(hP - hSt, 3) * 0.9
    if (radar.current && !reduced) radar.current.rotation.y = t * 2.4
  })

  const pipes = useMemo(() => {
    const out: { x: number; len: number; z: number }[] = []
    ;[-0.5, 0.5].forEach((z) => out.push({ x: 0.3, len: 7.6, z }))
    return out
  }, [])

  return (
    <group ref={outer} rotation-y={-0.32} position={[0, 0, 0]}>
      <group ref={inner}>
        {/* hull: dark topsides + red antifouling band */}
        <mesh geometry={hullGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} castShadow>
          <meshStandardMaterial color={C.hullDark} roughness={0.55} metalness={0.2} flatShading />
        </mesh>
        <mesh geometry={lowGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.62, 0]}>
          <meshStandardMaterial color={C.antifoul} roughness={0.6} flatShading />
        </mesh>
        {/* deck */}
        <mesh geometry={deckGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.96, 0]}>
          <meshStandardMaterial color={C.deck} roughness={0.8} />
        </mesh>

        {/* pipe racks (the red oxide look from the tanker deck) */}
        {pipes.map((p, i) => (
          <mesh key={i} rotation={[0, 0, Math.PI / 2]} position={[p.x, 1.16, p.z * 0.9]}>
            <cylinderGeometry args={[0.07, 0.07, p.len, 10]} />
            <meshStandardMaterial color={C.pipe} roughness={0.5} metalness={0.25} />
          </mesh>
        ))}
        {Array.from({ length: 9 }, (_, i) => -3.3 + i * 0.95).map((x) => (
          <group key={x} position={[x, 1.12, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 1.85, 8]} />
              <meshStandardMaterial color={C.pipeDark} roughness={0.55} metalness={0.2} />
            </mesh>
            <mesh position={[0, -0.05, 0.5]}>
              <boxGeometry args={[0.12, 0.1, 0.12]} />
              <meshStandardMaterial color={C.steel} />
            </mesh>
          </group>
        ))}
        {/* tank hatches */}
        {Array.from({ length: 6 }, (_, i) => -2.8 + i * 1.35).map((x) => (
          <mesh key={x} position={[x, 1.04, 0.8]}>
            <cylinderGeometry args={[0.2, 0.22, 0.1, 14]} />
            <meshStandardMaterial color={C.steel} roughness={0.6} />
          </mesh>
        ))}
        {Array.from({ length: 6 }, (_, i) => -2.8 + i * 1.35).map((x) => (
          <mesh key={`b${x}`} position={[x, 1.04, -0.8]}>
            <cylinderGeometry args={[0.2, 0.22, 0.1, 14]} />
            <meshStandardMaterial color={C.steel} roughness={0.6} />
          </mesh>
        ))}
        {/* safety-yellow walkway + rails */}
        <mesh position={[0.3, 1.1, 0]}>
          <boxGeometry args={[8.2, 0.05, 0.42]} />
          <meshStandardMaterial color={C.walkway} roughness={0.7} emissive="#a07a10" emissiveIntensity={0.25} />
        </mesh>
        {[-0.22, 0.22].map((z) => (
          <mesh key={z} position={[0.3, 1.33, z]}>
            <boxGeometry args={[8.2, 0.025, 0.025]} />
            <meshStandardMaterial color={C.walkway} />
          </mesh>
        ))}

        {/* midship crane */}
        <group position={[-0.6, 1.0, -1.0]}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.1, 0.13, 0.6, 8]} />
            <meshStandardMaterial color={C.white} />
          </mesh>
          <mesh position={[0.45, 0.78, 0]} rotation={[0, 0, -0.5]}>
            <boxGeometry args={[1.2, 0.07, 0.07]} />
            <meshStandardMaterial color={C.white} />
          </mesh>
        </group>

        {/* accommodation block (aft) */}
        <group position={[-5.1, 1.0, 0]}>
          {[
            { y: 0.35, w: 2.0, d: 2.2, h: 0.7 },
            { y: 1.05, w: 1.85, d: 2.1, h: 0.7 },
            { y: 1.75, w: 1.7, d: 2.0, h: 0.7 },
          ].map((b, i) => (
            <group key={i} position={[0, b.y, 0]}>
              <mesh>
                <boxGeometry args={[b.w, b.h, b.d]} />
                <meshStandardMaterial color={C.white} roughness={0.7} />
              </mesh>
              {/* windows on the long side, lit warm */}
              <mesh position={[b.w * 0.5 + 0.005, 0.02, 0]}>
                <boxGeometry args={[0.02, 0.14, b.d * 0.82]} />
                <meshStandardMaterial color={C.glass} emissive="#ffc866" emissiveIntensity={1.6} />
              </mesh>
              <mesh position={[0, 0.02, b.d * 0.5 + 0.005]}>
                <boxGeometry args={[b.w * 0.8, 0.14, 0.02]} />
                <meshStandardMaterial color={C.glass} emissive="#ffc866" emissiveIntensity={1.6} />
              </mesh>
              <mesh position={[0, 0.02, -b.d * 0.5 - 0.005]}>
                <boxGeometry args={[b.w * 0.8, 0.14, 0.02]} />
                <meshStandardMaterial color={C.glass} emissive="#ffc866" emissiveIntensity={1.2} />
              </mesh>
            </group>
          ))}
          {/* bridge with wings */}
          <mesh position={[0.05, 2.35, 0]}>
            <boxGeometry args={[1.35, 0.5, 2.7]} />
            <meshStandardMaterial color={C.white} roughness={0.7} />
          </mesh>
          <mesh position={[0.74, 2.37, 0]}>
            <boxGeometry args={[0.03, 0.22, 2.5]} />
            <meshStandardMaterial color={C.glass} emissive="#ffd88a" emissiveIntensity={2.1} />
          </mesh>
          <mesh position={[0.05, 2.68, 0]}>
            <boxGeometry args={[1.0, 0.16, 1.2]} />
            <meshStandardMaterial color="#d8d2c2" />
          </mesh>
          {/* funnel */}
          <group position={[-0.75, 2.2, 0]}>
            <mesh>
              <cylinderGeometry args={[0.28, 0.34, 0.9, 16]} />
              <meshStandardMaterial color={C.antifoul} roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.285, 0.285, 0.12, 16]} />
              <meshStandardMaterial color={C.walkway} />
            </mesh>
            <mesh position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.3, 0.28, 0.1, 16]} />
              <meshStandardMaterial color="#0d1318" />
            </mesh>
          </group>
          {/* mast + radar */}
          <mesh position={[0.1, 3.25, 0]}>
            <cylinderGeometry args={[0.03, 0.04, 1.1, 6]} />
            <meshStandardMaterial color={C.white} />
          </mesh>
          <mesh ref={radar} position={[0.1, 3.6, 0]}>
            <boxGeometry args={[0.6, 0.04, 0.1]} />
            <meshStandardMaterial color={C.white} />
          </mesh>
          <mesh position={[0.1, 3.82, 0]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* forecastle */}
        <mesh position={[5.3, 1.25, 0]}>
          <boxGeometry args={[0.5, 0.35, 0.9]} />
          <meshStandardMaterial color={C.white} />
        </mesh>
        <mesh position={[5.3, 1.9, 0]}>
          <cylinderGeometry args={[0.025, 0.03, 1.0, 6]} />
          <meshStandardMaterial color={C.white} />
        </mesh>
        {/* nav lights */}
        <mesh position={[5.1, 1.5, 0.52]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial color="#3dff7a" />
        </mesh>
        <mesh position={[5.1, 1.5, -0.52]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial color="#ff4040" />
        </mesh>
        <pointLight position={[-4.5, 2.6, 2]} color="#ffbf66" intensity={6} distance={9} />
      </group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Wake & spray                                                        */
/* ------------------------------------------------------------------ */

function Wake({ reduced, count }: { reduced: boolean; count: number }) {
  const ref = useRef<THREE.Points>(null)
  const data = useMemo(() => {
    const age = new Float32Array(count)
    const z = new Float32Array(count)
    const x0 = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      age[i] = Math.random()
      z[i] = (Math.random() - 0.5) * 2
      x0[i] = Math.random()
    }
    return { age, z, x0, pos: new Float32Array(count * 3), col: new Float32Array(count * 3) }
  }, [count])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(data.pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(data.col, 3))
    return g
  }, [data])

  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const ctx = c.getContext('2d')!
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 64, 64)
    return new THREE.CanvasTexture(c)
  }, [])

  useFrame((state, dt) => {
    const t = reduced ? 1.4 : state.clock.elapsedTime
    const step = reduced ? 0 : Math.min(dt, 0.05)
    for (let i = 0; i < count; i++) {
      data.age[i] += step * 0.22
      if (data.age[i] > 1) {
        data.age[i] = 0
        data.z[i] = (Math.random() - 0.5) * 2
        data.x0[i] = Math.random()
      }
      const a = data.age[i]
      // two emitters: stern wake and bow wave
      const bow = i % 3 === 0
      const spread = bow ? 0.5 + a * 2.2 : 0.9 + a * 2.6
      const z = data.z[i] * spread * 0.6
      const x = (bow ? 7.2 : -6.8) - a * (bow ? 6 : 14) + (data.x0[i] - 0.5) * 0.6
      const rot = -0.32
      const wx = x * Math.cos(rot) + z * Math.sin(rot)
      const wz = -x * Math.sin(rot) + z * Math.cos(rot)
      data.pos[i * 3] = wx
      data.pos[i * 3 + 1] = waveHeight(wx, wz, t) + 0.08
      data.pos[i * 3 + 2] = wz
      const fade = Math.sin(Math.min(a, 1) * Math.PI) * (bow ? 0.55 : 0.4)
      data.col[i * 3] = fade
      data.col[i * 3 + 1] = fade
      data.col[i * 3 + 2] = fade * 0.95
    }
    if (ref.current) {
      ;(ref.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true
      ;(ref.current.geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true
    }
  })

  return (
    <points ref={ref} geometry={geo} frustumCulled={false}>
      <pointsMaterial
        map={tex}
        size={1.1}
        sizeAttenuation
        vertexColors
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ------------------------------------------------------------------ */
/*  Clouds                                                              */
/* ------------------------------------------------------------------ */

function Clouds({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const clouds = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        x: -140 + i * 38 + Math.random() * 10,
        y: 22 + Math.random() * 26,
        z: -150 - Math.random() * 100,
        s: 9 + Math.random() * 10,
        warm: Math.random() > 0.5,
      })),
    [],
  )
  useFrame((_, dt) => {
    if (reduced || !group.current) return
    group.current.children.forEach((c) => {
      c.position.x += dt * 1.2
      if (c.position.x > 190) c.position.x = -190
    })
  })
  return (
    <group ref={group}>
      {clouds.map((c, i) => (
        <group key={i} position={[c.x, c.y, c.z]} scale={[c.s * 1.9, c.s * 0.34, c.s]}>
          {[0, 0.8, -0.7, 0.35].map((o, j) => (
            <mesh key={j} position={[o, j === 3 ? 0.35 : 0, 0]} scale={j === 3 ? 0.7 : 1}>
              <icosahedronGeometry args={[0.55, 1]} />
              <meshBasicMaterial color={c.warm ? '#f3a56f' : '#43607a'} transparent opacity={0.4} fog={false} depthWrite={false} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Camera rig: pointer parallax + scroll-driven orbit                  */
/* ------------------------------------------------------------------ */

function Rig({ reduced }: { reduced: boolean }) {
  const { camera, size } = useThree()
  const target = useMemo(() => new THREE.Vector3(), [])
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reduced) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  // frame the ship to the right on wide screens so the headline has room
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera
    const wide = size.width / size.height > 1.15
    cam.fov = size.width / size.height < 0.9 ? 52 : 38
    if (wide) cam.setViewOffset(size.width, size.height, -size.width * 0.19, 0, size.width, size.height)
    else if (size.width / size.height < 0.9) cam.setViewOffset(size.width, size.height, 0, -size.height * 0.27, size.width, size.height)
    else cam.clearViewOffset()
    cam.updateProjectionMatrix()
  }, [camera, size])

  useFrame((state) => {
    const portrait = size.width / size.height < 0.9
    const vh = window.innerHeight
    const s = reduced ? 0 : Math.min(window.scrollY / vh, 1.2)
    const angle = -0.1 + pointer.current.x * 0.16 + s * 0.85
    const radius = (portrait ? 34 : 32) + s * 8
    const height = (portrait ? 9 : 6.2) + s * 3 - pointer.current.y * 0.8
    camera.position.x += (Math.sin(angle) * radius - camera.position.x) * 0.06
    camera.position.z += (Math.cos(angle) * radius - camera.position.z) * 0.06
    camera.position.y += (height - camera.position.y) * 0.06
    target.set(0, portrait ? 0.6 : 1.4, 0)
    camera.lookAt(target)
    void state
  })
  return null
}

/* ------------------------------------------------------------------ */
/*  Scene root                                                          */
/* ------------------------------------------------------------------ */

export default function OceanScene({ reduced, visible, lite }: { reduced: boolean; visible: boolean; lite: boolean }) {
  return (
    <Canvas
      frameloop={!visible ? 'never' : reduced ? 'demand' : 'always'}
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [-3, 6.2, 33], fov: 38, near: 0.1, far: 900 }}
      gl={{ antialias: !lite, powerPreference: 'high-performance', alpha: false }}
      onCreated={({ gl }) => {
        gl.setClearColor('#0a1c28')
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
    >
      <Sky />
      <Stars />
      <Clouds reduced={reduced} />
      <hemisphereLight args={['#ffcf9c', '#10303f', 0.9]} />
      <directionalLight position={[-8, 14, 30]} intensity={3.2} color="#ffd9a8" />
      <directionalLight position={[10, 4, -12]} intensity={1.1} color="#ff9a6a" />
      <Ocean reduced={reduced} segments={lite ? 220 : 340} />
      <Ship reduced={reduced} />
      <Wake reduced={reduced} count={lite ? 90 : 170} />
      <Rig reduced={reduced} />
    </Canvas>
  )
}

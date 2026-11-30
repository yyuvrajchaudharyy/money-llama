import { ContactShadows, Environment, Lightformer, RoundedBox, Sparkles } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useRef } from 'react'
import * as THREE from 'three'

type SceneVariant = 'hero' | 'bust'

interface LlamaSceneProps {
  variant?: SceneVariant
  className?: string
}

function GoldMaterial({
  tone = 'gold',
  roughness = 0.2,
  emissive = '#1d1204',
}: {
  tone?: 'gold' | 'light-gold' | 'bronze' | 'dark'
  roughness?: number
  emissive?: string
}) {
  const colors = {
    gold: '#C99532',
    'light-gold': '#E4B85A',
    bronze: '#8A5F22',
    dark: '#07111F',
  }

  return (
    <meshPhysicalMaterial
      color={colors[tone]}
      metalness={tone === 'dark' ? 0.35 : 0.9}
      roughness={roughness}
      clearcoat={1}
      clearcoatRoughness={0.16}
      envMapIntensity={tone === 'dark' ? 0.5 : 1.6}
      emissive={emissive}
      emissiveIntensity={tone === 'dark' ? 0.2 : 0.09}
    />
  )
}

function Llama({ variant }: { variant: SceneVariant }) {
  const bodyRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const earLeftRef = useRef<THREE.Group>(null)
  const earRightRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(t * 1.05) * 0.035
      bodyRef.current.rotation.z = Math.sin(t * 0.62) * 0.008
    }
    if (headRef.current) {
      headRef.current.rotation.z = -0.045 + Math.sin(t * 0.72 + 0.6) * 0.025
      headRef.current.rotation.y = Math.sin(t * 0.45) * 0.055
    }
    if (earLeftRef.current) earLeftRef.current.rotation.z = -0.2 + Math.sin(t * 1.1) * 0.035
    if (earRightRef.current) earRightRef.current.rotation.z = 0.22 + Math.sin(t * 1.02 + 0.8) * 0.03
  })

  return (
    <group ref={bodyRef} scale={variant === 'hero' ? 0.92 : 0.98} position={[0, 0.05, 0]}>
      {/* Body */}
      <RoundedBox args={[1.76, 1.25, 1.04]} radius={0.44} smoothness={8} position={[0, 0.42, 0]} castShadow>
        <GoldMaterial />
      </RoundedBox>

      {/* Saddle blanket */}
      <RoundedBox args={[1.28, 0.67, 1.075]} radius={0.23} smoothness={8} position={[-0.03, 0.69, 0]}>
        <meshStandardMaterial color="#071832" metalness={0.25} roughness={0.62} />
      </RoundedBox>
      <RoundedBox args={[1.17, 0.5, 1.09]} radius={0.2} smoothness={8} position={[-0.03, 0.68, 0]}>
        <meshStandardMaterial color="#0B2140" metalness={0.32} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0.5, 0.61, 0.555]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.205, 0.022, 12, 42]} />
        <GoldMaterial tone="light-gold" roughness={0.14} />
      </mesh>
      <mesh position={[0.5, 0.61, 0.557]}>
        <circleGeometry args={[0.13, 40]} />
        <meshPhysicalMaterial color="#C99532" metalness={0.95} roughness={0.2} clearcoat={1} />
      </mesh>
      <mesh position={[0.5, 0.64, 0.575]} scale={[0.55, 0.85, 1]}>
        <circleGeometry args={[0.1, 32]} />
        <meshStandardMaterial color="#071832" metalness={0.15} roughness={0.7} />
      </mesh>

      {/* Tail */}
      <RoundedBox args={[0.37, 0.75, 0.42]} radius={0.19} smoothness={6} position={[-0.88, 0.62, 0.26]} rotation={[0.24, 0, -0.35]}>
        <GoldMaterial tone="light-gold" />
      </RoundedBox>

      {/* Legs and hooves */}
      {[
        [-0.57, 0.29],
        [0.57, 0.29],
        [-0.57, -0.27],
        [0.57, -0.27],
      ].map(([x, z], index) => (
        <group key={index} position={[x, 0, z]}>
          <RoundedBox args={[0.27, 0.94, 0.3]} radius={0.12} smoothness={6} position={[0, -0.61, 0]}>
            <GoldMaterial tone="gold" roughness={0.25} />
          </RoundedBox>
          <RoundedBox args={[0.31, 0.18, 0.36]} radius={0.075} smoothness={5} position={[0, -1.06, 0.02]}>
            <GoldMaterial tone="bronze" roughness={0.32} />
          </RoundedBox>
        </group>
      ))}

      {/* Neck + head */}
      <group ref={headRef} position={[0.42, 1.13, 0]}>
        <RoundedBox args={[0.54, 1.55, 0.58]} radius={0.22} smoothness={8} position={[0.04, 0.62, -0.02]} rotation={[0, 0, -0.09]}>
          <GoldMaterial tone="light-gold" roughness={0.22} />
        </RoundedBox>

        <group position={[0.12, 1.37, 0.03]}>
          <RoundedBox args={[0.94, 0.82, 0.82]} radius={0.3} smoothness={10} position={[0, 0, 0]} rotation={[0, 0, -0.045]}>
            <GoldMaterial tone="gold" roughness={0.18} />
          </RoundedBox>

          {/* Ears */}
          <group ref={earLeftRef} position={[-0.28, 0.5, -0.02]}>
            <RoundedBox args={[0.2, 0.66, 0.17]} radius={0.09} smoothness={8} position={[0, 0.19, 0]} rotation={[0.03, 0, 0.05]}>
              <GoldMaterial tone="light-gold" roughness={0.22} />
            </RoundedBox>
            <RoundedBox args={[0.09, 0.4, 0.035]} radius={0.045} smoothness={5} position={[0, 0.17, 0.088]}>
              <meshStandardMaterial color="#071832" metalness={0.12} roughness={0.75} />
            </RoundedBox>
          </group>
          <group ref={earRightRef} position={[0.3, 0.51, -0.02]}>
            <RoundedBox args={[0.2, 0.66, 0.17]} radius={0.09} smoothness={8} position={[0, 0.19, 0]} rotation={[0.03, 0, -0.06]}>
              <GoldMaterial tone="light-gold" roughness={0.22} />
            </RoundedBox>
            <RoundedBox args={[0.09, 0.4, 0.035]} radius={0.045} smoothness={5} position={[0, 0.17, 0.088]}>
              <meshStandardMaterial color="#071832" metalness={0.12} roughness={0.75} />
            </RoundedBox>
          </group>

          {/* Forehead tuft */}
          <RoundedBox args={[0.2, 0.2, 0.18]} radius={0.09} smoothness={5} position={[-0.03, 0.32, 0.3]} rotation={[0.2, 0, 0.45]}>
            <GoldMaterial tone="light-gold" roughness={0.25} />
          </RoundedBox>

          {/* Eyes */}
          {[-0.23, 0.23].map((x) => (
            <group key={x} position={[x, 0.065, 0.392]}>
              <mesh>
                <sphereGeometry args={[0.079, 24, 24]} />
                <meshStandardMaterial color="#060B14" roughness={0.18} metalness={0.1} />
              </mesh>
              <mesh position={[0.024, 0.027, 0.061]}>
                <sphereGeometry args={[0.021, 12, 12]} />
                <meshBasicMaterial color="#FFF7DD" />
              </mesh>
            </group>
          ))}

          {/* Muzzle */}
          <RoundedBox args={[0.63, 0.46, 0.43]} radius={0.2} smoothness={8} position={[0, -0.18, 0.36]}>
            <GoldMaterial tone="bronze" roughness={0.35} />
          </RoundedBox>
          <RoundedBox args={[0.46, 0.28, 0.1]} radius={0.12} smoothness={6} position={[0, -0.13, 0.57]}>
            <meshStandardMaterial color="#DDB85F" metalness={0.5} roughness={0.45} />
          </RoundedBox>
          {[-0.09, 0.09].map((x) => (
            <mesh key={x} position={[x, -0.09, 0.625]} scale={[1, 0.7, 0.5]}>
              <sphereGeometry args={[0.026, 12, 10]} />
              <meshStandardMaterial color="#34230d" roughness={0.8} />
            </mesh>
          ))}
          <mesh position={[0, -0.23, 0.62]} scale={[1, 0.38, 0.4]}>
            <sphereGeometry args={[0.085, 20, 12, 0, Math.PI, 0, Math.PI]} />
            <meshStandardMaterial color="#34230d" roughness={0.8} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

function FloatingCoin({
  radius,
  height,
  speed,
  phase,
  size,
}: {
  radius: number
  height: number
  speed: number
  phase: number
  size: number
}) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    const angle = t * speed + phase
    groupRef.current.position.x = Math.cos(angle) * radius
    groupRef.current.position.z = Math.sin(angle) * radius * 0.58
    groupRef.current.position.y = height + Math.sin(t * 0.9 + phase * 2) * 0.18
    groupRef.current.rotation.y = angle * 1.7
    groupRef.current.rotation.z = Math.sin(t * 0.65 + phase) * 0.25
  })

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[size, size, size * 0.16, 42]} />
        <meshPhysicalMaterial color="#D8A743" metalness={0.92} roughness={0.17} clearcoat={1} clearcoatRoughness={0.12} envMapIntensity={1.7} />
      </mesh>
      <mesh position={[0, 0, size * 0.087]}>
        <torusGeometry args={[size * 0.65, size * 0.055, 10, 36]} />
        <meshPhysicalMaterial color="#F3D27A" metalness={0.9} roughness={0.15} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0, -size * 0.087]} rotation={[0, Math.PI, 0]}>
        <torusGeometry args={[size * 0.65, size * 0.055, 10, 36]} />
        <meshPhysicalMaterial color="#C99532" metalness={0.9} roughness={0.18} clearcoat={1} />
      </mesh>
    </group>
  )
}

function Halo({ variant }: { variant: SceneVariant }) {
  if (variant === 'bust') {
    return (
      <mesh position={[0.75, 2.35, -0.85]}>
        <torusGeometry args={[1.65, 0.011, 12, 140]} />
        <meshBasicMaterial color="#F3D27A" transparent opacity={0.4} />
      </mesh>
    )
  }

  return (
    <group position={[0, 1.35, -0.75]}>
      <mesh>
        <torusGeometry args={[1.98, 0.012, 12, 160]} />
        <meshBasicMaterial color="#F3D27A" transparent opacity={0.42} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 3]}>
        <torusGeometry args={[2.3, 0.008, 12, 160, Math.PI * 1.15]} />
        <meshBasicMaterial color="#F3D27A" transparent opacity={0.2} />
      </mesh>
      <mesh position={[0.1, -0.15, 0]}>
        <torusGeometry args={[1.77, 0.006, 10, 120, Math.PI * 1.48]} />
        <meshBasicMaterial color="#FFF1C3" transparent opacity={0.23} />
      </mesh>
    </group>
  )
}

function Pedestal() {
  return (
    <group position={[0, -1.34, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[1.42, 1.54, 0.12, 72]} />
        <meshPhysicalMaterial color="#071832" metalness={0.55} roughness={0.32} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.064, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.31, 1.38, 96]} />
        <meshBasicMaterial color="#C99532" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <torusGeometry args={[1.68, 0.01, 8, 120]} />
        <meshBasicMaterial color="#F3D27A" transparent opacity={0.28} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <torusGeometry args={[2.02, 0.006, 8, 120]} />
        <meshBasicMaterial color="#F3D27A" transparent opacity={0.14} />
      </mesh>
    </group>
  )
}

function SceneContents({ variant }: { variant: SceneVariant }) {
  const { camera } = useThree()

  useEffect(() => {
    if (variant === 'hero') {
      camera.position.set(0, 1.15, 10.1)
      camera.lookAt(0, 0.78, 0)
    } else {
      camera.position.set(1.75, 2.72, 5.8)
      camera.lookAt(0.45, 2.1, 0)
    }
  }, [camera, variant])

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 7, 6]} intensity={2.5} color="#FFF1C7" />
      <directionalLight position={[-4, 2, 3]} intensity={1.15} color="#AFC9EE" />
      <pointLight position={[0, 0.8, 3]} intensity={7} distance={8} color="#D8A845" />

      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3.6} color="#FFF1C7" position={[0, 5, -2]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 8, 1]} />
        <Lightformer form="rect" intensity={2.1} color="#6E8EBA" position={[-5, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[5, 4, 1]} />
        <Lightformer form="ring" intensity={2.6} color="#F3D27A" position={[4, 2, 3]} scale={3} />
        <Lightformer form="rect" intensity={1.4} color="#FFFFFF" position={[2, -2, 4]} rotation={[-0.5, 0, 0]} scale={[4, 2, 1]} />
      </Environment>

      <Halo variant={variant} />
      <Llama variant={variant} />
      <Sparkles
        count={variant === 'hero' ? 46 : 22}
        scale={variant === 'hero' ? [5.4, 5.4, 3.6] : [3.4, 3.2, 2]}
        position={[0, variant === 'hero' ? 1 : 1.9, 0]}
        size={variant === 'hero' ? 1.9 : 1.5}
        speed={0.28}
        color="#F3D27A"
        opacity={0.7}
        noise={0.35}
      />
      <FloatingCoin radius={2.1} height={1.45} speed={0.25} phase={0.5} size={0.23} />
      <FloatingCoin radius={2.45} height={0.3} speed={-0.17} phase={2.2} size={0.17} />
      {variant === 'hero' ? (
        <>
          <FloatingCoin radius={2.25} height={2.6} speed={0.2} phase={4.1} size={0.14} />
          <FloatingCoin radius={2.35} height={-0.55} speed={0.13} phase={1.2} size={0.19} />
          <Pedestal />
          <ContactShadows position={[0, -1.27, 0]} opacity={0.48} scale={7.5} blur={2.8} far={3.4} color="#000000" />
        </>
      ) : null}
    </>
  )
}

function SceneCanvas({ variant }: { variant: SceneVariant }) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: variant === 'hero' ? 31 : 29, near: 0.1, far: 100, position: [0, 1.15, 10.1] }}
      className="h-full w-full"
      fallback={
        <div className="grid h-full w-full place-items-center">
          <div className="h-20 w-20 animate-pulse rounded-full border border-gold/30 bg-gold/10" />
        </div>
      }
    >
      <Suspense fallback={null}>
        <SceneContents variant={variant} />
      </Suspense>
    </Canvas>
  )
}

export function LlamaScene({ variant = 'hero', className }: LlamaSceneProps) {
  return (
    <div
      className={className}
      role="img"
      aria-label="Golden llama mascot surrounded by floating coins"
    >
      <SceneCanvas variant={variant} />
    </div>
  )
}

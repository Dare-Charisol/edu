'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial } from '@react-three/drei'
import { Component, Suspense, useRef, type PropsWithChildren } from 'react'
import * as THREE from 'three'

function Sculpture() {
  const group = useRef<THREE.Group>(null)
  useFrame(({ pointer, clock }) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.3 + Math.sin(clock.elapsedTime * 0.15) * 0.08, 0.025)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.18, 0.025)
  })

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.22}>
        <mesh rotation={[0.2, 0.3, -0.18]} castShadow>
          <torusKnotGeometry args={[0.78, 0.27, 180, 32, 2, 5]} />
          <MeshTransmissionMaterial color="#d9ddd0" roughness={0.16} thickness={1.2} transmission={0.12} metalness={0.82} clearcoat={1} clearcoatRoughness={0.08} ior={1.4} backside />
        </mesh>
        <mesh position={[0.15, 0.05, 0.08]} scale={0.57} rotation={[0.4, 0.2, 0]}>
          <icosahedronGeometry args={[0.95, 4]} />
          <meshPhysicalMaterial color="#a6ad99" metalness={0.92} roughness={0.22} clearcoat={1} />
        </mesh>
      </Float>
      <mesh position={[-0.1, -0.03, -0.38]} rotation={[Math.PI / 2.25, 0.2, 0]}>
        <torusGeometry args={[1.48, 0.006, 8, 160]} />
        <meshBasicMaterial color="#c6d889" transparent opacity={0.52} />
      </mesh>
    </group>
  )
}

class SceneErrorBoundary extends Component<PropsWithChildren, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function HeroScene({ active }: { active: boolean }) {
  return (
    <SceneErrorBoundary>
      <Canvas className="hero-canvas" frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 4.2], fov: 36 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.45} />
          <directionalLight position={[3, 4, 4]} intensity={3.1} color="#fff8e9" />
          <pointLight position={[-3, 1, 2]} intensity={24} color="#c9e36b" />
          <pointLight position={[2, -2, -1]} intensity={18} color="#b9c9e7" />
          <Sculpture />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  )
}

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Sun() {
  const sunRef = useRef()

  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.004
    }
  })

  return (
    <group>
      {/* Sun Mesh */}
      <mesh ref={sunRef} position={[0, 0, 0]}>
        <sphereGeometry args={[5, 48, 48]} />
        <meshStandardMaterial
          emissive="#FDB813"
          emissiveIntensity={1.2}
          color="#FDB813"
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Sun Light - nguồn sáng duy nhất, đổ bóng lên các hành tinh khác */}
      <pointLight
        position={[0, 0, 0]}
        intensity={3}
        color="#FDB813"
        distance={2000}
        decay={2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={400}
      />

      {/* Sun Glow (optional visual enhancement) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[5.8, 32, 32]} />
        <meshBasicMaterial color="#FDB813" transparent opacity={0.1} />
      </mesh>
    </group>
  )
}

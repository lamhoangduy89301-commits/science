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
        <sphereGeometry args={[3, 32, 32]} />
        <meshStandardMaterial
          emissive="#FDB813"
          emissiveIntensity={1.2}
          color="#FDB813"
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Sun Light */}
      <pointLight position={[0, 0, 0]} intensity={2} color="#FDB813" distance={1000} decay={2} />

      {/* Sun Glow (optional visual enhancement) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[3.5, 32, 32]} />
        <meshBasicMaterial color="#FDB813" transparent opacity={0.1} />
      </mesh>
    </group>
  )
}

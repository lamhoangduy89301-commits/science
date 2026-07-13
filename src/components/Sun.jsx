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
      {/* Sun Mesh - to hơn, tự phát sáng rực rỡ */}
      <mesh ref={sunRef} position={[0, 0, 0]}>
        <sphereGeometry args={[9, 64, 64]} />
        <meshStandardMaterial
          emissive="orange"
          emissiveIntensity={2.5}
          color="orange"
          roughness={0.3}
          metalness={0}
        />
      </mesh>

      {/* Sun Light - nguồn sáng duy nhất, cường độ tăng mạnh để
          chiếu rọi rõ nét tới cả những hành tinh xa nhất, đồng thời đổ bóng */}
      <pointLight
        position={[0, 0, 0]}
        intensity={15}
        color="#FDB813"
        distance={3000}
        decay={1.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={500}
      />

      {/* Sun Glow (hào quang nhiều lớp cho cảm giác hoành tráng) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[10.5, 32, 32]} />
        <meshBasicMaterial color="orange" transparent opacity={0.12} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[12, 32, 32]} />
        <meshBasicMaterial color="orange" transparent opacity={0.05} />
      </mesh>
    </group>
  )
}

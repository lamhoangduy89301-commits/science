import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

// Mặt Trăng: là con của group hành tinh mẹ (position={[distance,0,0]} trong Planet.jsx),
// nên khi hành tinh mẹ di chuyển theo quỹ đạo quanh Mặt Trời, Mặt Trăng tự động
// "bám" theo. Đồng thời, group `orbitRef` bên dưới tự xoay quanh trục Y để tạo
// quỹ đạo riêng của Mặt Trăng quanh hành tinh mẹ, độc lập với vòng quay quanh Mặt Trời.
export default function Moon({ size, distance, speed, color, timeSpeed = 1 }) {
  const orbitRef = useRef()
  const moonRef = useRef()

  useFrame(() => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += speed * timeSpeed
    }
    if (moonRef.current) {
      moonRef.current.rotation.y += 0.02 * timeSpeed
    }
  })

  return (
    <group ref={orbitRef}>
      <mesh ref={moonRef} position={[distance, 0, 0]} castShadow receiveShadow>
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
      </mesh>
    </group>
  )
}

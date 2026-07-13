import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'

// Mặt Trăng: là con của group hành tinh mẹ (position={[distance,0,0]} trong Planet.jsx),
// nên khi hành tinh mẹ di chuyển theo quỹ đạo quanh Mặt Trời, Mặt Trăng tự động
// "bám" theo. Group `orbitRef` bên dưới tự xoay quanh trục Y để tạo quỹ đạo riêng
// của Mặt Trăng quanh hành tinh mẹ, độc lập với vòng quay quanh Mặt Trời.
export default function Moon({ name, size, distance, speed, color, timeSpeed = 1, isSelected, onClick }) {
  const orbitRef = useRef()
  const moonRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += speed * timeSpeed
    }
    if (moonRef.current) {
      moonRef.current.rotation.y += 0.02 * timeSpeed
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    onClick?.()
  }

  const handlePointerOver = (e) => {
    e.stopPropagation()
    setHovered(true)
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = (e) => {
    e.stopPropagation()
    setHovered(false)
    document.body.style.cursor = 'auto'
  }

  return (
    <group ref={orbitRef}>
      <mesh
        ref={moonRef}
        position={[distance, 0, 0]}
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        scale={hovered || isSelected ? 1.25 : 1}
      >
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.7}
          metalness={0.1}
          emissive={isSelected ? '#22d3ee' : hovered ? color : '#000000'}
          emissiveIntensity={isSelected ? 0.6 : hovered ? 0.35 : 0}
        />
      </mesh>

      {/* Tooltip tên Mặt Trăng khi hover */}
      {hovered && (
        <Html position={[distance, size + 0.8, 0]} center style={{ pointerEvents: 'none' }}>
          <div className="px-1.5 py-0.5 rounded bg-black/75 text-slate-200 text-[10px] font-medium whitespace-nowrap border border-slate-400/30">
            {name}
          </div>
        </Html>
      )}
    </group>
  )
}

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Planet({ name, size, distance, speed, color, type, onClick, isSelected }) {
  const planetRef = useRef()
  const groupRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    if (groupRef.current) {
      // Quỹ đạo nằm trên mặt phẳng XZ (x = cos, z = sin)
      // nên phải xoay quanh trục Y, không phải trục Z
      groupRef.current.rotation.y += speed
    }
    if (planetRef.current) {
      // Hành tinh tự quay quanh trục của chính nó
      planetRef.current.rotation.y += 0.01
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    onClick?.({ name, size, distance, type })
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
    <group ref={groupRef}>
      {/* Orbit path (đường quỹ đạo) */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={64}
            array={new Float32Array(
              Array.from({ length: 64 }, (_, i) => {
                const angle = (i / 64) * Math.PI * 2
                return Math.cos(angle) * distance
              }).concat(Array.from({ length: 64 }, (_, i) => 0)).concat(
                Array.from({ length: 64 }, (_, i) => {
                  const angle = (i / 64) * Math.PI * 2
                  return Math.sin(angle) * distance
                })
              )
            )}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={isSelected ? '#22d3ee' : '#444'}
          transparent
          opacity={isSelected ? 0.6 : 0.3}
        />
      </line>

      {/* Planet */}
      <mesh
        ref={planetRef}
        position={[distance, 0, 0]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        scale={hovered || isSelected ? 1.15 : 1}
      >
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.7}
          metalness={0.3}
          emissive={isSelected ? '#22d3ee' : hovered ? color : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : hovered ? 0.3 : 0}
        />
      </mesh>

      {/* Vòng highlight khi được chọn */}
      {isSelected && (
        <mesh position={[distance, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size * 1.6, size * 1.8, 32]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} side={2} />
        </mesh>
      )}
    </group>
  )
}

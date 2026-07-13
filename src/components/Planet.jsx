import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import Moon from './Moon'

export default function Planet({
  name,
  size,
  distance,
  speed,
  color,
  type,
  hasRing,
  moons = [],
  timeSpeed = 1,
  onClick,
  onMoonClick,
  selectedName,
}) {
  const isSelected = selectedName === name

  const planetRef = useRef()
  const groupRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    if (groupRef.current) {
      // Quỹ đạo nằm trên mặt phẳng XZ (x = cos, z = sin)
      // nên phải xoay quanh trục Y, không phải trục Z
      // Nhân thêm timeSpeed để điều khiển tốc độ thời gian toàn hệ
      groupRef.current.rotation.y += speed * timeSpeed
    }
    if (planetRef.current) {
      // Hành tinh tự quay quanh trục của chính nó
      planetRef.current.rotation.y += 0.01 * timeSpeed
    }
  })

  // Đường quỹ đạo (hình tròn) quanh Mặt Trời
  const orbitPositions = useMemo(() => {
    const segments = 128
    const positions = new Float32Array(segments * 3)
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2
      positions[i * 3] = Math.cos(angle) * distance
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = Math.sin(angle) * distance
    }
    return positions
  }, [distance])

  // Đường thẳng nối từ tâm Mặt Trời [0,0,0] đến vị trí hành tinh [distance,0,0]
  const radiusLinePositions = useMemo(
    () => new Float32Array([0, 0, 0, distance, 0, 0]),
    [distance]
  )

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
            count={orbitPositions.length / 3}
            array={orbitPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={isSelected ? '#22d3ee' : '#444'}
          transparent
          opacity={isSelected ? 0.6 : 0.3}
        />
      </line>

      {/* Đường nối tâm Mặt Trời -> hành tinh */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={radiusLinePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={isSelected ? '#22d3ee' : '#8899aa'}
          transparent
          opacity={isSelected ? 0.55 : hovered ? 0.4 : 0.18}
        />
      </line>

      <group position={[distance, 0, 0]}>
        {/* Planet */}
        <mesh
          ref={planetRef}
          castShadow
          receiveShadow
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          scale={hovered || isSelected ? 1.15 : 1}
        >
          <sphereGeometry args={[size, 48, 48]} />
          <meshStandardMaterial
            color={color}
            roughness={0.7}
            metalness={0.1}
            emissive={isSelected ? '#22d3ee' : hovered ? color : '#000000'}
            emissiveIntensity={isSelected ? 0.5 : hovered ? 0.3 : 0}
          />
        </mesh>

        {/* Vành đai (Thổ tinh...) */}
        {hasRing && (
          <mesh rotation={[Math.PI / 2.3, 0, 0]} castShadow receiveShadow>
            <ringGeometry args={[size * 1.4, size * 2.3, 64]} />
            <meshBasicMaterial color="#d4c095" transparent opacity={0.6} side={2} />
          </mesh>
        )}

        {/* Vòng highlight khi được chọn */}
        {isSelected && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[size * 1.6, size * 1.8, 32]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} side={2} />
          </mesh>
        )}

        {/* Tooltip tên hành tinh khi hover */}
        {hovered && (
          <Html position={[0, size + 1.5, 0]} center style={{ pointerEvents: 'none' }}>
            <div className="px-2 py-1 rounded-md bg-black/75 text-cyan-300 text-xs font-semibold whitespace-nowrap border border-cyan-400/40 shadow-lg shadow-cyan-500/20">
              {name}
            </div>
          </Html>
        )}

        {/* Mặt Trăng (nếu có) - là con của group hành tinh nên tự động
            bám theo hành tinh mẹ, có quỹ đạo quay riêng, đồng thời tự có
            hover tooltip + có thể click để xem Sự thật thú vị riêng */}
        {moons.map((moon) => (
          <Moon
            key={moon.name}
            {...moon}
            timeSpeed={timeSpeed}
            isSelected={selectedName === moon.name}
            onClick={() => onMoonClick?.(moon)}
          />
        ))}
      </group>
    </group>
  )
}

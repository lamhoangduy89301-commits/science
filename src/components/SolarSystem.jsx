import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import Sun from './Sun'
import Planet from './Planet'

// Kích thước & khoảng cách đã tăng lên để tạo cảm giác hoành tráng hơn,
// đặc biệt là các hành tinh khí khổng lồ (Mộc, Thổ). Khoảng cách quỹ đạo
// giãn rộng, nhất là quãng giữa Hỏa tinh và Mộc tinh để tránh chen chúc.
const planetsData = [
  {
    name: 'Thủy',
    size: 0.6,
    distance: 20,
    speed: 0.004,
    color: '#8C7853',
    type: 'Hành tinh đá',
  },
  {
    name: 'Kim',
    size: 1.1,
    distance: 30,
    speed: 0.003,
    color: '#FFC649',
    type: 'Hành tinh đá',
  },
  {
    name: 'Trái Đất',
    size: 1.2,
    distance: 40,
    speed: 0.0025,
    color: '#4B8BBE',
    type: 'Hành tinh đá',
    moons: [
      { name: 'Mặt Trăng', size: 0.32, distance: 2.6, speed: 0.018, color: '#C9C9C9' },
    ],
  },
  {
    name: 'Hỏa',
    size: 0.9,
    distance: 52,
    speed: 0.002,
    color: '#CD5C5C',
    type: 'Hành tinh đá',
  },
  {
    name: 'Mộc',
    size: 6.5,
    distance: 80,
    speed: 0.0011,
    color: '#E0A96D',
    type: 'Hành tinh khí khổng lồ',
    moons: [
      { name: 'Europa', size: 0.35, distance: 9, speed: 0.012, color: '#D9C9A3' },
      { name: 'Ganymede', size: 0.55, distance: 12, speed: 0.008, color: '#A67C52' },
    ],
  },
  {
    name: 'Thổ',
    size: 5.5,
    distance: 105,
    speed: 0.0008,
    color: '#F4D59C',
    type: 'Hành tinh khí khổng lồ',
    hasRing: true,
  },
  {
    name: 'Thiên Vương',
    size: 3.2,
    distance: 130,
    speed: 0.0005,
    color: '#AFDBF5',
    type: 'Hành tinh băng khổng lồ',
  },
  {
    name: 'Hải Vương',
    size: 3.0,
    distance: 155,
    speed: 0.0004,
    color: '#5B7FE0',
    type: 'Hành tinh băng khổng lồ',
  },
]

export default function SolarSystem({ onPlanetClick, selectedPlanet, timeSpeed = 1 }) {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 110, 190],
        fov: 55,
        near: 0.1,
        far: 5000,
      }}
      style={{ width: '100%', height: '100%' }}
      onPointerMissed={() => onPlanetClick(null)}
    >
      {/* Lighting */}
      <ambientLight intensity={0.12} />

      {/* Stars Background */}
      <Stars radius={600} depth={100} count={7000} factor={7} saturation={1} fade />

      <Suspense fallback={null}>
        {/* Solar System */}
        <Sun />

        {/* Planets */}
        {planetsData.map((planet) => (
          <Planet
            key={planet.name}
            {...planet}
            timeSpeed={timeSpeed}
            isSelected={selectedPlanet?.name === planet.name}
            onClick={() => onPlanetClick(planet)}
          />
        ))}
      </Suspense>

      {/* Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        enableZoom
        autoRotate={false}
        minDistance={25}
        maxDistance={700}
      />
    </Canvas>
  )
}

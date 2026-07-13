import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import Sun from './Sun'
import Planet from './Planet'

// Kích thước tương đối theo bán kính thật (đã scale để dễ quan sát)
// và khoảng cách tăng dần để quỹ đạo không chồng chéo.
const planetsData = [
  {
    name: 'Thủy',
    size: 0.383,
    distance: 15,
    speed: 0.004,
    color: '#8C7853',
    type: 'Hành tinh đá',
  },
  {
    name: 'Kim',
    size: 0.949,
    distance: 22,
    speed: 0.0032,
    color: '#FFC649',
    type: 'Hành tinh đá',
  },
  {
    name: 'Trái Đất',
    size: 1,
    distance: 29,
    speed: 0.0027,
    color: '#4B8BBE',
    type: 'Hành tinh đá',
  },
  {
    name: 'Hỏa',
    size: 0.532,
    distance: 36,
    speed: 0.0022,
    color: '#CD5C5C',
    type: 'Hành tinh đá',
  },
  {
    name: 'Mộc',
    size: 3.2,
    distance: 50,
    speed: 0.0013,
    color: '#E0A96D',
    type: 'Hành tinh khí khổng lồ',
  },
  {
    name: 'Thổ',
    size: 2.7,
    distance: 66,
    speed: 0.0009,
    color: '#F4D59C',
    type: 'Hành tinh khí khổng lồ',
    hasRing: true,
  },
  {
    name: 'Thiên Vương',
    size: 1.8,
    distance: 80,
    speed: 0.0006,
    color: '#AFDBF5',
    type: 'Hành tinh băng khổng lồ',
  },
  {
    name: 'Hải Vương',
    size: 1.75,
    distance: 94,
    speed: 0.0005,
    color: '#5B7FE0',
    type: 'Hành tinh băng khổng lồ',
  },
]

export default function SolarSystem({ onPlanetClick, selectedPlanet }) {
  return (
    <Canvas
      camera={{
        position: [0, 75, 115],
        fov: 55,
        near: 0.1,
        far: 3000,
      }}
      style={{ width: '100%', height: '100%' }}
      onPointerMissed={() => onPlanetClick(null)}
    >
      {/* Lighting */}
      <ambientLight intensity={0.2} />

      {/* Stars Background */}
      <Stars radius={400} depth={80} count={6000} factor={7} saturation={1} fade />

      <Suspense fallback={null}>
        {/* Solar System */}
        <Sun />

        {/* Planets */}
        {planetsData.map((planet) => (
          <Planet
            key={planet.name}
            {...planet}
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
        minDistance={20}
        maxDistance={450}
      />
    </Canvas>
  )
}

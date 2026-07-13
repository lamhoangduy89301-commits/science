import { Canvas } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import Sun from './Sun'
import Planet from './Planet'

const planetsData = [
  {
    name: 'Thủy',
    size: 0.383,
    distance: 15,
    speed: 0.04,
    color: '#8C7853',
    type: 'Hành tinh đá',
  },
  {
    name: 'Kim',
    size: 0.949,
    distance: 25,
    speed: 0.015,
    color: '#FFC649',
    type: 'Hành tinh đá',
  },
  {
    name: 'Trái Đất',
    size: 1,
    distance: 35,
    speed: 0.01,
    color: '#4B8BBE',
    type: 'Hành tinh đá',
  },
  {
    name: 'Hỏa',
    size: 0.532,
    distance: 45,
    speed: 0.008,
    color: '#CD5C5C',
    type: 'Hành tinh đá',
  },
]

export default function SolarSystem({ onPlanetClick, selectedPlanet }) {
  return (
    <Canvas
      camera={{
        position: [0, 60, 60],
        fov: 60,
      }}
      style={{ width: '100%', height: '100%' }}
      onPointerMissed={() => onPlanetClick(null)}
    >
      {/* Lighting */}
      <ambientLight intensity={0.2} />

      {/* Stars Background */}
      <Stars radius={300} depth={60} count={5000} factor={7} saturation={1} fade />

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

      {/* Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        enableZoom
        autoRotate={false}
      />
    </Canvas>
  )
}

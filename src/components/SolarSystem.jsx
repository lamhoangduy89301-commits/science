import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import Sun from './Sun'
import Planet from './Planet'

// Kích thước & khoảng cách giữ nguyên tỉ lệ hoành tráng từ bản trước.
// Mỗi hành tinh (và mặt trăng) giờ có thêm `funFact` để hiển thị trong InfoPanel.
const planetsData = [
  {
    name: 'Thủy',
    size: 0.6,
    distance: 20,
    speed: 0.004,
    color: '#8C7853',
    type: 'Hành tinh đá',
    funFact:
      'Một ngày trên Sao Thủy (176 ngày Trái Đất) dài hơn cả một năm của nó (88 ngày Trái Đất).',
  },
  {
    name: 'Kim',
    size: 1.1,
    distance: 30,
    speed: 0.003,
    color: '#FFC649',
    type: 'Hành tinh đá',
    funFact:
      'Sao Kim quay ngược chiều so với hầu hết các hành tinh khác, và ngày của nó còn dài hơn năm.',
  },
  {
    name: 'Trái Đất',
    size: 1.2,
    distance: 40,
    speed: 0.0025,
    color: '#4B8BBE',
    type: 'Hành tinh đá',
    funFact: 'Trái Đất là hành tinh duy nhất được biết đến có sự sống trong vũ trụ.',
    moons: [
      {
        name: 'Mặt Trăng',
        size: 0.32,
        distance: 2.6,
        speed: 0.018,
        color: '#C9C9C9',
        funFact: 'Mặt Trăng đang từ từ rời xa Trái Đất khoảng 3.8 cm mỗi năm.',
      },
    ],
  },
  {
    name: 'Hỏa',
    size: 0.9,
    distance: 52,
    speed: 0.002,
    color: '#CD5C5C',
    type: 'Hành tinh đá',
    funFact:
      'Sao Hỏa sở hữu Olympus Mons - ngọn núi lửa lớn nhất Hệ Mặt Trời, cao gần gấp 3 lần đỉnh Everest.',
  },
  {
    name: 'Mộc',
    size: 6.5,
    distance: 80,
    speed: 0.0011,
    color: '#E0A96D',
    type: 'Hành tinh khí khổng lồ',
    funFact: 'Vết Đỏ Lớn của Sao Mộc là một cơn bão khổng lồ đã hoành hành hơn 350 năm.',
    moons: [
      {
        name: 'Europa',
        size: 0.35,
        distance: 9,
        speed: 0.012,
        color: '#D9C9A3',
        funFact: 'Europa được cho là ẩn chứa một đại dương nước lỏng khổng lồ dưới lớp vỏ băng.',
      },
      {
        name: 'Ganymede',
        size: 0.55,
        distance: 12,
        speed: 0.008,
        color: '#A67C52',
        funFact: 'Ganymede là mặt trăng lớn nhất Hệ Mặt Trời, thậm chí to hơn cả Sao Thủy.',
      },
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
    funFact: 'Sao Thổ có tỷ trọng thấp đến mức nó có thể nổi trên mặt nước, nếu có một đại dương đủ lớn.',
  },
  {
    name: 'Thiên Vương',
    size: 3.2,
    distance: 130,
    speed: 0.0005,
    color: '#AFDBF5',
    type: 'Hành tinh băng khổng lồ',
    funFact: 'Trục quay của Sao Thiên Vương nghiêng gần 98°, khiến nó gần như "lăn" quanh Mặt Trời.',
  },
  {
    name: 'Hải Vương',
    size: 3.0,
    distance: 155,
    speed: 0.0004,
    color: '#5B7FE0',
    type: 'Hành tinh băng khổng lồ',
    funFact: 'Sao Hải Vương có gió mạnh nhất Hệ Mặt Trời, đạt tốc độ hơn 2.000 km/h.',
  },
]

export default function SolarSystem({ onSelectBody, selectedBody, timeSpeed = 1 }) {
  // Tên của thiên thể đang được chọn (có thể là hành tinh hoặc mặt trăng).
  // Truyền xuống dạng string để Planet/Moon tự so khớp và tự quyết định isSelected.
  const selectedName = selectedBody?.name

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
      onPointerMissed={() => onSelectBody(null)}
    >
      {/* Lighting */}
      <ambientLight intensity={0.18} />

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
            selectedName={selectedName}
            onClick={() => onSelectBody(planet)}
            onMoonClick={(moon) =>
              onSelectBody({
                ...moon,
                type: moon.type || 'Vệ tinh tự nhiên',
                parentName: planet.name,
              })
            }
          />
        ))}
      </Suspense>

      {/* Controls - xoay, zoom và di chuyển tự do (pan) */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        enableZoom
        enablePan={true}
        panSpeed={0.8}
        screenSpacePanning={true}
        autoRotate={false}
        minDistance={15}
        maxDistance={700}
      />
    </Canvas>
  )
}

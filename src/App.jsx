import { useState } from 'react'
import SolarSystem from './components/SolarSystem'
import InfoPanel from './components/InfoPanel'

export default function App() {
  const [selectedBody, setSelectedBody] = useState(null)
  const [timeSpeed, setTimeSpeed] = useState(1)

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      <SolarSystem
        onSelectBody={setSelectedBody}
        selectedBody={selectedBody}
        timeSpeed={timeSpeed}
      />

      {selectedBody && (
        <InfoPanel body={selectedBody} onClose={() => setSelectedBody(null)} />
      )}

      {/* Hướng dẫn điều khiển camera */}
      <div className="absolute top-6 left-6 z-10 bg-black/60 backdrop-blur-md border border-cyan-400/20 rounded-lg px-4 py-2.5 text-[11px] text-gray-300 leading-relaxed shadow-lg shadow-cyan-500/10 max-w-xs">
        <p>
          <span className="text-cyan-300 font-semibold">Chuột trái</span> để xoay •{' '}
          <span className="text-cyan-300 font-semibold">Chuột phải</span> (hoặc giữ{' '}
          <span className="text-cyan-300 font-semibold">Shift</span> + kéo chuột) để di chuyển tự do góc nhìn
        </p>
      </div>

      {/* Thanh điều chỉnh tốc độ thời gian */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 bg-black/60 backdrop-blur-md border border-cyan-400/20 rounded-xl px-5 py-3 shadow-lg shadow-cyan-500/10">
        <div className="flex items-center justify-between w-64 text-xs text-cyan-300 font-semibold tracking-wide">
          <span>Tốc độ thời gian</span>
          <span>{timeSpeed.toFixed(1)}x</span>
        </div>

        <input
          type="range"
          min={0}
          max={50}
          step={0.5}
          value={timeSpeed}
          onChange={(e) => setTimeSpeed(parseFloat(e.target.value))}
          className="w-64 h-1.5 accent-cyan-400 bg-gray-700 rounded-full appearance-none cursor-pointer"
        />

        <div className="flex justify-between w-64 text-[10px] text-gray-500">
          <span>Dừng</span>
          <span>Bình thường</span>
          <span>Siêu nhanh</span>
        </div>
      </div>
    </div>
  )
}

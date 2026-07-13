import { useState } from 'react'
import SolarSystem from './components/SolarSystem'
import InfoPanel from './components/InfoPanel'

export default function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(null)
  const [timeSpeed, setTimeSpeed] = useState(1)

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      <SolarSystem
        onPlanetClick={setSelectedPlanet}
        selectedPlanet={selectedPlanet}
        timeSpeed={timeSpeed}
      />

      {selectedPlanet && (
        <InfoPanel
          planet={selectedPlanet}
          onClose={() => setSelectedPlanet(null)}
        />
      )}

      {/* Thanh điều chỉnh tốc độ thời gian */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 bg-black/60 backdrop-blur-md border border-cyan-400/20 rounded-xl px-5 py-3 shadow-lg shadow-cyan-500/10">
        <div className="flex items-center justify-between w-64 text-xs text-cyan-300 font-semibold tracking-wide">
          <span>Tốc độ thời gian</span>
          <span>{timeSpeed.toFixed(1)}x</span>
        </div>

        <input
          type="range"
          min={0}
          max={5}
          step={0.1}
          value={timeSpeed}
          onChange={(e) => setTimeSpeed(parseFloat(e.target.value))}
          className="w-64 h-1.5 accent-cyan-400 bg-gray-700 rounded-full appearance-none cursor-pointer"
        />

        <div className="flex justify-between w-64 text-[10px] text-gray-500">
          <span>Dừng</span>
          <span>Bình thường</span>
          <span>Nhanh</span>
        </div>
      </div>
    </div>
  )
}

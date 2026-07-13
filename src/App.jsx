import { useState } from 'react'
import SolarSystem from './components/SolarSystem'
import InfoPanel from './components/InfoPanel'

export default function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(null)

  return (
    <div className="w-full h-screen bg-black">
      <SolarSystem
        onPlanetClick={setSelectedPlanet}
        selectedPlanet={selectedPlanet}
      />
      {selectedPlanet && (
        <InfoPanel
          planet={selectedPlanet}
          onClose={() => setSelectedPlanet(null)}
        />
      )}
    </div>
  )
}

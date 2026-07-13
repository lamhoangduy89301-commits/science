# Solar System 3D

An interactive 3D Solar System web application built with React, Vite, and React Three Fiber.

## Features

- **3D Space Visualization**: Interactive 3D scene with stars background
- **Planets**: Sun at the center and 4 planets (Mercury, Venus, Earth, Mars) orbiting with realistic speeds
- **Camera Controls**: Zoom and rotate using mouse with OrbitControls
- **Planet Information**: Click on any planet to view details (name, type, distance from Sun)
- **Responsive Design**: Works on different screen sizes

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for Three.js
- **Tailwind CSS** - Styling

## Project Structure

```
src/
├── components/
│   ├── Sun.jsx           # Sun component with lighting
│   ├── Planet.jsx        # Reusable planet component
│   ├── SolarSystem.jsx   # Main 3D scene
│   └── InfoPanel.jsx     # Planet info display
├── App.jsx               # Main app component
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Usage

- **Rotate**: Click and drag to rotate the view
- **Zoom**: Scroll to zoom in/out
- **Pan**: Right-click and drag to pan (if enabled)
- **Inspect**: Click on any planet to see its information

## Planet Data

The simulation includes:
- **Thủy (Mercury)**: Small, fast-orbiting planet
- **Kim (Venus)**: Medium-sized planet
- **Trái Đất (Earth)**: Reference planet (size 1x)
- **Hỏa (Mars)**: Reddish planet

## Customization

You can modify planet properties in [SolarSystem.jsx](src/components/SolarSystem.jsx):
- Adjust orbit distances
- Change rotation speeds
- Modify planet sizes and colors
- Add more planets

## License

MIT

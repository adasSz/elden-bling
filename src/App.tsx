import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import './items'
import './App.css'


function App() {
  return (
    <div id="canvas-container">
    <Canvas>
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <OrbitControls />
      <mesh>
        <sphereGeometry />
        <meshStandardMaterial />
      </mesh>
    </Canvas>
    </div>
  )
}

export default App

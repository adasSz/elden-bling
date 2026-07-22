import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useState } from 'react'
import type { Loadout } from './types.ts'
import { itemArray } from './items.ts'
import './App.css'

function App() {
  const [loadout, setLoadout] = useState<Loadout>({head: null, chest: null, arms: null, legs: null, weaponRight: null, weaponLeft: null})
  const headItems = itemArray.filter(item => item.slotType === 'head')
  // ===== Loadout Check ===== //
  // console.log(loadout)

  return (
    <div>
      <div id="buttons-container">
      {headItems.map(item => (
        <button key={item.itemID} onClick={() => setLoadout({...loadout, head: item})}>{item.displayName}</button>
      ))}
      </div>
      <div id="canvas-container">
      <Canvas>
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <OrbitControls />
        <mesh>
          <sphereGeometry />
          <meshStandardMaterial color={loadout.head?.colour ?? "red"} />
        </mesh>
      </Canvas>
      </div>
    </div>
  )
}

export default App

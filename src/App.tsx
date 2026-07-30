import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useState } from 'react'
import type { Loadout } from './types'
import { SlotPicker } from './slotPicker'
import './App.css'

function App() {
  const [loadout, setLoadout] = useState<Loadout>({head: null, chest: null, arms: null, legs: null, weaponRight: null, weaponLeft: null})
  // const headItems = itemArray.filter(item => item.slotType === 'head')
  // ===== Loadout Check ===== //
  console.log(loadout)

  return (
    <div>
      <div id="buttons-container">
      <SlotPicker slot="head" onSelect={(item) => setLoadout({...loadout, head: item})} />
      <SlotPicker slot="chest" onSelect={(item) => setLoadout({...loadout, chest: item})} />
      <SlotPicker slot="arms" onSelect={(item) => setLoadout({...loadout, arms: item})} />
      <SlotPicker slot="legs" onSelect={(item) => setLoadout({...loadout, legs: item})} />
      <SlotPicker slot="weaponRight" onSelect={(item) => setLoadout({...loadout, weaponRight: item})} />
      <SlotPicker slot="weaponLeft" onSelect={(item) => setLoadout({...loadout, weaponLeft: item})} />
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

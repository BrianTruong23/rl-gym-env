
'use client'

import { Canvas } from '@react-three/fiber'
import { KeyboardControls } from '@react-three/drei'
import { Experience } from '@/components/Experience'
import { Leva } from 'leva'

const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW', 'w'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS', 's'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA', 'a'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD', 'd'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'run', keys: ['Shift'] },
]

export default function Scene() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <KeyboardControls map={keyboardMap}>
        <Leva collapsed />
        <Canvas
          shadows
          camera={{ position: [0, 5, 10], fov: 45 }}
        >
          <color attach="background" args={['#111']} />
          <Experience />
        </Canvas>
      </KeyboardControls>
    </div>
  )
}

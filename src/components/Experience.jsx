
import { Character } from './Character'
import { Maze } from './Maze'
import { Environment } from '@react-three/drei'

export const Experience = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
      >
        <orthographicCamera attach="shadow-camera" args={[-20, 20, 20, -20]} />
      </directionalLight>
      
      <Environment preset="city" />
      
      <Character />
      <Maze />
      
      {/* Floor is handled by Maze or we can add infinite grid below if desired, but Maze has floor */}
    </>
  )
}

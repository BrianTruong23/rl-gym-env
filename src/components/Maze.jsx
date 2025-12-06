
import React from 'react'
import { gameMap, MAP_SIZE, CELL_SIZE } from '../data/gameMap'
import { useGameStore } from '../store/useGameStore'

export const Maze = () => {
  const walls = []
  const goals = []
  const cones = []
  
  const collectedCones = useGameStore((state) => state.collectedCones)

  gameMap.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      const x = colIndex * CELL_SIZE
      const z = rowIndex * CELL_SIZE
      const id = `${rowIndex}-${colIndex}`
      
      if (cell === 1) { // Wall
        walls.push(
          <mesh key={`wall-${id}`} position={[x, 1, z]} receiveShadow castShadow>
            <boxGeometry args={[CELL_SIZE, 2, CELL_SIZE]} />
            <meshStandardMaterial color="#555" />
          </mesh>
        )
      } else if (cell === 2) { // Goal
         goals.push(
            <group key={`goal-${id}`} position={[x, 0.5, z]}>
                <mesh position={[0, 0.5, 0]}>
                    <cylinderGeometry args={[0.5, 0.5, 0.2, 16]} />
                    <meshStandardMaterial color="gold" emissive="orange" intensity={2} />
                </mesh>
                <pointLight distance={3} intensity={2} color="gold" />
            </group>
         )
      } else if (cell === 3) { // Door / Exit
         // Render a frame or just an open space with visual cue
         goals.push(
            <group key={`door-${id}`} position={[x, 1, z]}>
                 <mesh position={[0, 0, 0]}>
                    <boxGeometry args={[CELL_SIZE, 2.5, 0.2]} />
                    <meshStandardMaterial color="green" transparent opacity={0.3} />
                 </mesh>
                 <pointLight distance={2} intensity={1} color="green" />
            </group>
         )
      } else if (cell === 4) { // Cone
          if (!collectedCones.includes(id)) {
            cones.push(
                <mesh key={`cone-${id}`} position={[x, 0.5, z]}>
                    <coneGeometry args={[0.3, 0.8, 16]} />
                    <meshStandardMaterial color="orange" />
                </mesh>
            )
          }
      } else if (cell === 5) { // Start
          // Floor marker
          walls.push(
            <mesh key={`start-${id}`} position={[x, 0.05, z]} rotation={[-Math.PI/2, 0, 0]}>
               <planeGeometry args={[1, 1]} />
               <meshBasicMaterial color="blue" />
            </mesh>
          )
      }
    })
  })

  return (
    <group position={[- (MAP_SIZE * CELL_SIZE)/2, 0, - (MAP_SIZE * CELL_SIZE)/2]}>
      {walls}
      {goals}
      {cones}
      <mesh rotation-x={-Math.PI / 2} position={[ (MAP_SIZE * CELL_SIZE)/2 - 1, -0.01, (MAP_SIZE * CELL_SIZE)/2 - 1]} receiveShadow>
        <planeGeometry args={[MAP_SIZE * CELL_SIZE, MAP_SIZE * CELL_SIZE]} />
        <meshStandardMaterial color="#222" />
      </mesh>
    </group>
  )
}

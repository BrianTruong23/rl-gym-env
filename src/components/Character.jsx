
import { useFrame, useThree } from '@react-three/fiber'
import { useKeyboardControls } from '@react-three/drei'
import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'
import { useGameStore } from '../store/useGameStore'
import { gameMap, MAP_SIZE, CELL_SIZE, getStartPosition } from '../data/gameMap'

const MOVEMENT_SPEED = 5
const JUMP_FORCE = 12
const GRAVITY = 30
const CAMERA_OFFSET = new THREE.Vector3(0, 10, 10) // Higher angle for maze
const LERP_FACTOR = 0.1

// Helpers
const getGridPos = (worldX, worldZ) => {
    const offset = -(MAP_SIZE * CELL_SIZE) / 2
    const col = Math.round((worldX - offset) / CELL_SIZE)
    const row = Math.round((worldZ - offset) / CELL_SIZE)
    return { col, row }
}

export const Character = () => {
  const ref = useRef()
  const velocity = useRef(new THREE.Vector3(0, 0, 0))
  const isGrounded = useRef(true)
  const setCharacterPosition = useGameStore((state) => state.setCharacterPosition)
  const setReward = useGameStore((state) => state.setReward)
  const setDone = useGameStore((state) => state.setDone)
  const collectCone = useGameStore((state) => state.collectCone)
  const resetGame = useGameStore((state) => state.resetGame)
  const characterPosition = useGameStore((state) => state.characterPosition) // Keep track for reset
  
  const [showEyes, setShowEyes] = useState(false)
  
  const [, getKeys] = useKeyboardControls()
  const { camera } = useThree()

  // Initial Placement
  useEffect(() => {
      const start = getStartPosition()
      const offset = -(MAP_SIZE * CELL_SIZE) / 2
      if (ref.current) {
         ref.current.position.x = offset + start.x
         ref.current.position.z = offset + start.z
      }
  }, [])
  
  // Handle Reset from Store by checking if position is back to 0,0 (logic simplified)
  // Actually, better to subscribe to the reset action or just rely on the store's position if we were syncing purely from store.
  // But since we use ref for physics, we need to manually reset the ref when game resets.
  // A simple way is to check if 'done' became false from true, but simpler: let's just re-run the placement effect if we want.
  // OR: explicitly handle reset in the collision logic.

  useFrame((state, delta) => {
    if (!ref.current) return

    const { forward, backward, left, right, jump } = getKeys()

    // --- Movement Logic ---
    const inputDir = new THREE.Vector3(0, 0, 0)
    if (forward) inputDir.z -= 1
    if (backward) inputDir.z += 1
    if (left) inputDir.x -= 1
    if (right) inputDir.x += 1

    if (inputDir.length() > 0) inputDir.normalize()
    
    // Eyes Visibility Logic: Show eyes if moving backward (facing camera roughly)
    // Actually, 'backward' key means character moves towards camera (+Z).
    // The character mesh faces the movement direction.
    // If moving +Z (Backward key), character faces +Z (Camera). Eyes should be visible.
    // If moving -Z (Forward key), character faces -Z (Away). Eyes hidden.
    if (backward) setShowEyes(true)
    else if (forward) setShowEyes(false)
    
    // Predicted Next Position
    const displacement = inputDir.clone().multiplyScalar(MOVEMENT_SPEED * delta)
    const nextPos = ref.current.position.clone().add(displacement)

    // --- Collision Detection ---
    const { col, row } = getGridPos(nextPos.x, nextPos.z)
    
    let canMove = true
    let reward = -0.01 // Time penalty

    // Check bounds
    if (col < 0 || col >= MAP_SIZE || row < 0 || row >= MAP_SIZE) {
        canMove = false
    } else {
        const cell = gameMap[row][col]
        const id = `${row}-${col}`
        
        if (cell === 1) { // Wall
            canMove = false
        } else if (cell === 2) { // Goal
            reward = 10
            setDone(true)
        } else if (cell === 3) { // Door/Exit
            // Massive Reward and Reset
            reward = 50
            setDone(true)
            resetGame() 
            
            // Teleport back to start immediately
            const start = getStartPosition()
            const offset = -(MAP_SIZE * CELL_SIZE) / 2
            ref.current.position.x = offset + start.x
            ref.current.position.z = offset + start.z
            
            canMove = false // Do not move into the door cell, just reset
        } else if (cell === 4) { // Cone
             collectCone(id)
             // Reward is handled in the store action (+5) but we can add minor feedback here if needed
        } else if (cell === 5) { // Start
             // Do nothing special, just walk
        }
    }

    if (canMove) {
        ref.current.position.x += displacement.x
        ref.current.position.z += displacement.z
        
        // Face direction
        if (inputDir.length() > 0) {
            const targetRotation = Math.atan2(inputDir.x, inputDir.z)
            ref.current.rotation.y = targetRotation
        }
    }
    
    // Update RL State
    setReward(reward)

    // --- Physics / Jump Logic ---
    velocity.current.y -= GRAVITY * delta
    if (jump && isGrounded.current) {
        velocity.current.y = JUMP_FORCE
        isGrounded.current = false
    }
    ref.current.position.y += velocity.current.y * delta

    if (ref.current.position.y < 0) {
        ref.current.position.y = 0
        velocity.current.y = 0
        isGrounded.current = true
    }

    // --- Camera Follow ---
    const targetCameraPos = ref.current.position.clone().add(CAMERA_OFFSET)
    state.camera.position.lerp(targetCameraPos, LERP_FACTOR)
    state.camera.lookAt(ref.current.position)

    // Update Global Store
    setCharacterPosition({ x: ref.current.position.x, z: ref.current.position.z })
  })

  return (
    <group ref={ref}>
       {/* Visuals: 'Person' */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[0.8, 1.2, 0.4]} />
        <meshStandardMaterial color="#335588" />
      </mesh>
      <group position={[0, 2.4, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color="#ffccaa" />
        </mesh>
        {/* Eyes - Only visible if showEyes is true */}
        {showEyes && (
            <>
                <mesh position={[-0.15, 0.1, 0.31]}>
                    <sphereGeometry args={[0.05, 16, 16]} />
                    <meshStandardMaterial color="black" />
                </mesh>
                <mesh position={[0.15, 0.1, 0.31]}>
                    <sphereGeometry args={[0.05, 16, 16]} />
                    <meshStandardMaterial color="black" />
                </mesh>
            </>
        )}
      </group>
      {/* Limbs (Simplified) */}
      <mesh position={[-0.6, 1.5, 0]} castShadow>
        <boxGeometry args={[0.3, 1.0, 0.3]} />
        <meshStandardMaterial color="#335588" />
      </mesh>
      <mesh position={[0.6, 1.5, 0]} castShadow>
        <boxGeometry args={[0.3, 1.0, 0.3]} />
        <meshStandardMaterial color="#335588" />
      </mesh>
    </group>
  )
}

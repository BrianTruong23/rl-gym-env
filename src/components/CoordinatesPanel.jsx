
'use client'

import { useGameStore } from '../store/useGameStore'

export const CoordinatesPanel = () => {
  const { x, z } = useGameStore((state) => state.characterPosition)
  const reward = useGameStore((state) => state.reward)
  const done = useGameStore((state) => state.done)

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '15px',
        borderRadius: '8px',
        fontFamily: 'monospace',
        fontSize: '16px',
        zIndex: 1000,
        pointerEvents: 'none',
        minWidth: '150px'
      }}
    >
      <h3 style={{ margin: '0 0 10px 0', textDecoration: 'underline' }}>RL Agent Status</h3>
      <div>X: {x.toFixed(2)}</div>
      <div>Z: {z.toFixed(2)}</div>
      <div style={{ marginTop: '10px', color: reward > 0 ? '#4caf50' : '#ff9800' }}>
        Reward: {reward.toFixed(2)}
      </div>
      <div style={{ marginTop: '5px', color: done ? '#4caf50' : '#ccc' }}>
        Done: {done ? 'TRUE' : 'FALSE'}
      </div>
    </div>
  )
}


import { create } from 'zustand'

export const useGameStore = create((set) => ({
  characterPosition: { x: 0, z: 0 },
  reward: 0,
  done: false,
  collectedCones: [],
  
  setCharacterPosition: (pos) => set({ characterPosition: pos }),
  setReward: (reward) => set({ reward }),
  setDone: (done) => set({ done }),
  collectCone: (id) => set((state) => {
      if (state.collectedCones.includes(id)) return {}
      return { collectedCones: [...state.collectedCones, id], reward: state.reward + 5 }
  }),
  resetGame: () => set({ 
    characterPosition: { x: 0, z: 0 }, 
    reward: 0, 
    done: false,
    collectedCones: []
  }),
}))

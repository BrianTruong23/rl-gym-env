
// 0 = Emtpy, 1 = Wall, 2 = Goal, 3 = Exit(Door), 4 = Cone, 5 = Start
export const MAP_SIZE = 10;
export const CELL_SIZE = 2; // Each cell is 2x2 units

export const gameMap = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 5, 0, 4, 1, 0, 4, 0, 0, 1], // 5 is Start
  [1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 4, 0, 3], // 3 is Exit (Door)
  [1, 0, 1, 1, 1, 1, 1, 0, 1, 1],
  [1, 0, 4, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 4, 1, 2, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

// Helper to get start position in World Coordinates
export const getStartPosition = () => {
    for(let z=0; z<MAP_SIZE; z++) {
        for(let x=0; x<MAP_SIZE; x++) {
            if (gameMap[z][x] === 5) {
                // Center of cell
                return { 
                    x: x * CELL_SIZE, 
                    z: z * CELL_SIZE 
                };
            }
        }
    }
    return { x: 0, z: 0 };
}

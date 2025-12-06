
import { Grid } from '@react-three/drei'

export const Floor = () => {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.01} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#202020" />
      </mesh>
      <Grid
        infiniteGrid
        fadeDistance={30}
        cellColor="#6f6f6f"
        sectionColor="#9d4b4b"
        sectionSize={3}
        cellSize={1}
      />
    </group>
  )
}

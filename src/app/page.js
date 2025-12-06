
'use client'

import dynamic from 'next/dynamic'
import { CoordinatesPanel } from '@/components/CoordinatesPanel'

const Scene = dynamic(() => import('@/components/Scene'), {
  ssr: false,
  loading: () => <div className="loading">Loading 3D Scene...</div>
})

export default function Home() {
  return (
    <main style={{ width: '100vw', height: '100vh' }}>
      <CoordinatesPanel />
      <Scene />
    </main>
  );
}

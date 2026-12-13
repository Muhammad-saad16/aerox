'use client';
import dynamic from 'next/dynamic';
const SceneCanvas = dynamic(() => import('./three/SceneCanvas'), { ssr: false });
export default function Canvas() {
  return <SceneCanvas />;
}

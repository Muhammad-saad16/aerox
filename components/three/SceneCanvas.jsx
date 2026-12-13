'use client';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import * as THREE from 'three';

/* One fixed WebGL canvas for the whole site; each <Stage> draws into its own DOM box. */
export default function SceneCanvas() {
  return (
    <Canvas
      className="scene-canvas"
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 3 }}
    >
      <View.Port />
    </Canvas>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { View, PerspectiveCamera, ContactShadows, Environment, Lightformer, Line } from '@react-three/drei';
import * as THREE from 'three';
import { Dish, SarSat, Bsorc, Robot } from './Models';
import { TEAL, progressOf, explodeCurve, reducedMotion } from './parts';

/* Studio light built from local lightformers: no HDR download. */
function Studio() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 9, 6]} intensity={1.6} />
      <directionalLight position={[-6, 4, -3]} intensity={0.45} color="#d8efe9" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 6, 4]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[-6, 2, 0]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#bfe9df" position={[6, 1, -2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
      </Environment>
    </>
  );
}

/* Teal datum circle on the ground plane: the drawing's reference line. */
function Datum({ r = 2.2 }) {
  const pts = [];
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    pts.push([Math.cos(a) * r, 0.003, Math.sin(a) * r]);
  }
  return (
    <>
      <Line points={pts} color={TEAL} lineWidth={1} dashed dashSize={0.18} gapSize={0.1} />
      <Line points={[[-r - 0.4, 0.003, 0], [r + 0.4, 0.003, 0]]} color={TEAL} lineWidth={0.8} dashed dashSize={0.5} gapSize={0.08} />
      <Line points={[[0, 0.003, -r - 0.4], [0, 0.003, r + 0.4]]} color={TEAL} lineWidth={0.8} dashed dashSize={0.5} gapSize={0.08} />
    </>
  );
}

function Rig({ track, children, camera, target, drift = 0.25, fixed }) {
  const cam = useRef();
  const explode = useRef(fixed ?? 0);
  const look = useRef(new THREE.Vector3(...target));
  useFrame((state, dt) => {
    const rm = reducedMotion();
    const el = track.current;
    const p = progressOf(el?.closest('[data-sheet]') || el);
    const goal = fixed ?? (rm ? 0.55 : explodeCurve(p));
    explode.current = THREE.MathUtils.damp(explode.current, goal, rm ? 20 : 3.2, dt);
    // camera orbits gently with scroll and pointer (damped, never snapped)
    const px = rm ? 0 : state.pointer.x;
    const py = rm ? 0 : state.pointer.y;
    const a = Math.atan2(camera[0], camera[2]) + (p - 0.5) * drift + px * 0.08;
    const rad = Math.hypot(camera[0], camera[2]);
    const tx = Math.sin(a) * rad;
    const tz = Math.cos(a) * rad;
    const c = cam.current;
    c.position.x = THREE.MathUtils.damp(c.position.x, tx, 3, dt);
    c.position.z = THREE.MathUtils.damp(c.position.z, tz, 3, dt);
    c.position.y = THREE.MathUtils.damp(c.position.y, camera[1] + py * 0.3, 3, dt);
    c.lookAt(look.current);
  });
  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={camera} fov={30} near={0.1} far={100} />
      <Studio />
      {children(explode)}
    </>
  );
}

/* Satellite crossing the sky above the hero terminal, with the live link. */
function Pass({ aim }) {
  const sat = useRef();
  const link = useRef();
  useFrame((state) => {
    const t = reducedMotion() ? 0.6 : state.clock.elapsedTime * 0.09;
    const ph = (t % 1) * Math.PI;
    const x = Math.cos(ph) * 3.6;
    const y = 3.9 + Math.sin(ph) * 1.3;
    const z = -1.2 + Math.sin(ph) * 0.6;
    sat.current.position.set(x, y, z);
    sat.current.rotation.set(0.3, ph * 0.4, 0.15);
    aim.current.set(x, y, z);
    const g = link.current?.geometry;
    if (g?.setPositions) g.setPositions([0, 3.4, 0, x, y - 0.2, z]);
  });
  const orbit = [];
  for (let i = 0; i <= 80; i++) {
    const ph = (i / 80) * Math.PI;
    orbit.push([Math.cos(ph) * 3.6, 3.9 + Math.sin(ph) * 1.3, -1.2 + Math.sin(ph) * 0.6]);
  }
  return (
    <>
      <Line points={orbit} color="#0D1B1A" lineWidth={0.8} dashed dashSize={0.12} gapSize={0.12} transparent opacity={0.45} />
      <Line ref={link} points={[[0, 3.4, 0], [1, 5, 0]]} color={TEAL} lineWidth={1.6} dashed dashSize={0.2} gapSize={0.12} />
      <group ref={sat}>
        <SarSat spin={false} scale={0.32} />
      </group>
    </>
  );
}

const SCENES = {
  hero: { camera: [8.6, 4.6, 12.2], target: [0.2, 2.75, 0], datum: 2.2 },
  dish: { camera: [9.6, 5.2, 11.4], target: [0, 2.9, 0], datum: 2.2 },
  sar: { camera: [6.6, 4.8, 8.2], target: [0, 0.75, 0], datum: 0, floor: -0.9 },
  bsorc: { camera: [9.2, 5.6, 10.6], target: [0.35, 2.3, 0], datum: 2.4 },
  robot: { camera: [5.4, 3, 6.6], target: [0, 1.0, 0], datum: 1.6 },
};

export default function Stage({ model, className, label }) {
  const track = useRef();
  const aim = useRef(new THREE.Vector3());
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const s = SCENES[model];

  return (
    <div ref={track} className={className} role="img" aria-label={label}>
      {ready && (
        <View className="stage-view">
          <Rig track={track} camera={s.camera} target={s.target} fixed={model === 'hero' ? 0 : undefined} drift={model === 'hero' ? 0.5 : 0.3}>
            {(explode) => (
              <>
                {model === 'hero' && (
                  <>
                    <Dish explode={explode} aim={aim} />
                    <Pass aim={aim} />
                  </>
                )}
                {model === 'dish' && <Dish explode={explode} />}
                {model === 'sar' && (
                  <group position={[0, 0.2, 0]}>
                    <SarSat explode={explode} />
                  </group>
                )}
                {model === 'bsorc' && <Bsorc explode={explode} />}
                {model === 'robot' && <Robot explode={explode} />}
              </>
            )}
          </Rig>
          {s.datum > 0 && <Datum r={s.datum} />}
          <ContactShadows position={[0, s.floor ?? -0.01, 0]} opacity={0.3} scale={10} blur={2.4} far={3} resolution={512} color="#0D1B1A" frames={model === 'robot' ? 1 : Infinity} />
        </View>
      )}
    </div>
  );
}

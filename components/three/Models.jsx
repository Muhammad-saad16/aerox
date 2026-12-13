'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { INK, mats, strut, paraboloid } from './parts';

const ink = (t = 18) => <Edges threshold={t} color={INK} />;
const damp = THREE.MathUtils.damp;

/* ---------------- MSCTT: 3 m two-axis tracking terminal ---------------- */
export function Dish({ explode, aim, scale = 1 }) {
  const turntable = useRef();
  const yoke = useRef();
  const head = useRef();
  const feed = useRef();
  const az = useRef();
  const el = useRef();

  const reflector = useMemo(() => paraboloid(1.5, 0.95), []);
  const rimY = (1.5 * 1.5) / (4 * 0.95);
  const struts = useMemo(
    () =>
      [0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
        return strut([Math.cos(a) * 1.42, rimY + 0.18, Math.sin(a) * 1.42], [0, 1.08, 0], 0.022);
      }),
    [rimY]
  );

  useFrame((state, dt) => {
    const e = explode?.current ?? 0;
    turntable.current.position.y = damp(turntable.current.position.y, 1.5 + e * 0.28, 6, dt);
    yoke.current.position.y = damp(yoke.current.position.y, 1.62 + e * 0.6, 6, dt);
    head.current.position.y = damp(head.current.position.y, 0.62 + e * 0.5, 6, dt);
    feed.current.position.y = damp(feed.current.position.y, 0.18 + e * 0.5, 6, dt);

    // tracking: azimuth + elevation follow the target, damped like a real servo
    let tAz = Math.sin(state.clock.elapsedTime * 0.15) * 0.5;
    let tEl = -0.62;
    if (aim?.current) {
      tAz = Math.atan2(aim.current.x, aim.current.z) * 0.9;
      tEl = -0.35 - (1 - Math.min(1, aim.current.y / 6)) * 0.45;
    }
    az.current.rotation.y = damp(az.current.rotation.y, tAz, 1.6, dt);
    el.current.rotation.x = damp(el.current.rotation.x, tEl * (1 - e * 0.6), 1.6, dt);
  });

  return (
    <group scale={scale}>
      {/* foundation + pedestal: fixed datum */}
      <mesh material={mats.graphite} position={[0, 0.05, 0]}>
        <boxGeometry args={[1.7, 0.1, 1.7]} />
        {ink()}
      </mesh>
      <mesh material={mats.alu} position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.26, 0.42, 1.36, 24]} />
        {ink(30)}
      </mesh>
      <group ref={az}>
        <group ref={turntable} position={[0, 1.5, 0]}>
          <mesh material={mats.teal}>
            <cylinderGeometry args={[0.5, 0.5, 0.14, 32]} />
            {ink()}
          </mesh>
        </group>
        <group ref={yoke} position={[0, 1.62, 0]}>
          <mesh material={mats.alu} position={[0, 0.06, 0]}>
            <boxGeometry args={[1.3, 0.12, 0.42]} />
            {ink()}
          </mesh>
          {[-0.58, 0.58].map((x) => (
            <mesh key={x} material={mats.alu} position={[x, 0.42, 0]}>
              <boxGeometry args={[0.12, 0.72, 0.36]} />
              {ink()}
            </mesh>
          ))}
          <group ref={head} position={[0, 0.62, 0]}>
            <group ref={el}>
              <mesh material={mats.graphite} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.07, 0.07, 1.24, 16]} />
              </mesh>
              <mesh material={mats.graphite} position={[0, 0.02, 0]}>
                <cylinderGeometry args={[0.3, 0.24, 0.26, 24]} />
                {ink()}
              </mesh>
              <mesh geometry={reflector} material={mats.paint} position={[0, 0.16, 0]}>
                {ink(40)}
              </mesh>
              <mesh material={mats.alu} position={[0, 0.16 + rimY, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.5, 0.025, 8, 96]} />
              </mesh>
              <group ref={feed} position={[0, 0.18, 0]}>
                {struts.map((s, i) => (
                  <mesh key={i} geometry={s.geo} material={mats.graphite} position={s.position} quaternion={s.quaternion} />
                ))}
                <mesh material={mats.teal} position={[0, 1.02, 0]} rotation={[Math.PI, 0, 0]}>
                  <coneGeometry args={[0.1, 0.24, 20, 1, true]} />
                  {ink()}
                </mesh>
                <mesh material={mats.alu} position={[0, 1.18, 0]}>
                  <cylinderGeometry args={[0.13, 0.13, 0.08, 20]} />
                  {ink()}
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

/* ---------------- SAR payload: 8x8 dual-pol patch array on a microsat ---------------- */
export function SarSat({ explode, spin = true, scale = 1 }) {
  const root = useRef();
  const ground = useRef();
  const sub = useRef();
  const patches = useRef();
  const wingL = useRef();
  const wingR = useRef();

  const patchGeo = useMemo(() => new THREE.BoxGeometry(0.135, 0.018, 0.135), []);
  const grid = useMemo(() => {
    const out = [];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) out.push([(i - 3.5) * 0.2, (j - 3.5) * 0.2]);
    return out;
  }, []);

  useFrame((state, dt) => {
    const e = explode?.current ?? 0;
    if (spin) root.current.rotation.y = damp(root.current.rotation.y, 0.62 + Math.sin(state.clock.elapsedTime * 0.2) * 0.22, 2, dt);
    ground.current.position.y = damp(ground.current.position.y, 0.5 + e * 0.35, 6, dt);
    sub.current.position.y = damp(sub.current.position.y, 0.54 + e * 0.8, 6, dt);
    patches.current.position.y = damp(patches.current.position.y, 0.585 + e * 1.3, 6, dt);
    wingL.current.position.x = damp(wingL.current.position.x, -1.55 - e * 0.5, 6, dt);
    wingR.current.position.x = damp(wingR.current.position.x, 1.55 + e * 0.5, 6, dt);
  });

  const wing = (
    <>
      <mesh material={mats.cell}>
        <boxGeometry args={[1.5, 0.03, 0.8]} />
        {ink()}
      </mesh>
      {[-0.375, 0, 0.375].map((x) => (
        <mesh key={x} material={mats.alu} position={[x, 0.018, 0]}>
          <boxGeometry args={[0.012, 0.006, 0.8]} />
        </mesh>
      ))}
    </>
  );

  return (
    <group ref={root} scale={scale} rotation={[0, 0.62, 0]}>
      {/* bus */}
      <mesh material={mats.alu} position={[0, 0, 0]}>
        <boxGeometry args={[0.95, 0.95, 0.95]} />
        {ink()}
      </mesh>
      <mesh material={mats.graphite} position={[0, -0.56, 0]}>
        <cylinderGeometry args={[0.18, 0.24, 0.18, 20]} />
        {ink()}
      </mesh>
      <group ref={wingL} position={[-1.55, 0, 0]}>{wing}</group>
      <group ref={wingR} position={[1.55, 0, 0]}>{wing}</group>
      {[-1, 1].map((s) => (
        <mesh key={s} material={mats.graphite} position={[s * 0.62, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
        </mesh>
      ))}
      {/* array stack-up: ground plane, dielectric, radiating patches */}
      <group ref={ground} position={[0, 0.5, 0]}>
        <mesh material={mats.alu}>
          <boxGeometry args={[1.7, 0.03, 1.7]} />
          {ink()}
        </mesh>
      </group>
      <group ref={sub} position={[0, 0.54, 0]}>
        <mesh material={mats.dielectric}>
          <boxGeometry args={[1.7, 0.05, 1.7]} />
          {ink()}
        </mesh>
      </group>
      <group ref={patches} position={[0, 0.585, 0]}>
        {grid.map(([x, z], i) => (
          <mesh key={i} geometry={patchGeo} material={mats.teal} position={[x, 0, z]}>
            {ink()}
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------------- BSORC: radome research node on a lattice tower ---------------- */
export function Bsorc({ explode, scale = 1 }) {
  const radome = useRef();
  const inner = useRef();
  const deck = useRef();
  const roofDish = useMemo(() => paraboloid(0.42, 0.3, 48), []);
  const roofAz = useRef();

  const lattice = useMemo(() => {
    const H = 2.4;
    const b = 0.55;
    const t = 0.28;
    const corners = (w, y) => [[-w, y, -w], [w, y, -w], [w, y, w], [-w, y, w]];
    const bars = [];
    const levels = 5;
    for (let k = 0; k < levels; k++) {
      const y0 = (H * k) / levels;
      const y1 = (H * (k + 1)) / levels;
      const w0 = b + (t - b) * (k / levels);
      const w1 = b + (t - b) * ((k + 1) / levels);
      const c0 = corners(w0, y0);
      const c1 = corners(w1, y1);
      for (let i = 0; i < 4; i++) {
        bars.push(strut(c0[i], c1[i], 0.03));
        bars.push(strut(c0[i], c1[(i + 1) % 4], 0.012));
        bars.push(strut(c1[i], c1[(i + 1) % 4], 0.014));
      }
    }
    return bars;
  }, []);

  useFrame((state, dt) => {
    const e = explode?.current ?? 0;
    radome.current.position.y = damp(radome.current.position.y, 3.15 + e * 1.25, 6, dt);
    deck.current.position.y = damp(deck.current.position.y, 2.52 + e * 0.25, 6, dt);
    inner.current.position.y = damp(inner.current.position.y, 3.1 + e * 0.35, 6, dt);
    inner.current.rotation.y += dt * 0.25;
    roofAz.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.8;
  });

  return (
    <group scale={scale}>
      {/* operations building */}
      <mesh material={mats.paint} position={[1.25, 0.32, 0]}>
        <boxGeometry args={[1.6, 0.64, 1.3]} />
        {ink()}
      </mesh>
      <mesh material={mats.graphite} position={[1.25, 0.66, 0]}>
        <boxGeometry args={[1.66, 0.05, 1.36]} />
        {ink()}
      </mesh>
      {[0.75, 1.15, 1.55].map((x) => (
        <mesh key={x} material={mats.cell} position={[x, 0.36, 0.652]}>
          <boxGeometry args={[0.22, 0.26, 0.01]} />
        </mesh>
      ))}
      <group ref={roofAz} position={[1.6, 0.7, 0]}>
        <mesh material={mats.alu} position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.04, 0.06, 0.24, 12]} />
        </mesh>
        <mesh geometry={roofDish} material={mats.paint} position={[0, 0.3, 0]} rotation={[-0.8, 0, 0]}>
          {ink(40)}
        </mesh>
      </group>
      {/* lattice tower */}
      <group position={[-0.6, 0, 0]}>
        <mesh material={mats.graphite} position={[0, 0.03, 0]}>
          <boxGeometry args={[1.3, 0.06, 1.3]} />
          {ink()}
        </mesh>
        {lattice.map((s, i) => (
          <mesh key={i} geometry={s.geo} material={mats.alu} position={s.position} quaternion={s.quaternion} />
        ))}
        <group ref={deck} position={[0, 2.52, 0]}>
          <mesh material={mats.alu}>
            <cylinderGeometry args={[0.62, 0.62, 0.08, 32]} />
            {ink()}
          </mesh>
        </group>
        <group ref={inner} position={[0, 3.1, 0]}>
          <mesh geometry={roofDish} material={mats.teal} rotation={[-0.5, 0, 0]} scale={1.05}>
            {ink(40)}
          </mesh>
        </group>
        <group ref={radome} position={[0, 3.15, 0]}>
          <mesh material={mats.paint}>
            <icosahedronGeometry args={[0.66, 2]} />
            {ink(8)}
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ---------------- Quadruped + LiDAR ---------------- */
function Leg({ x, z, phase, explode, walk }) {
  const hip = useRef();
  const knee = useRef();
  const root = useRef();
  useFrame((state, dt) => {
    const e = explode?.current ?? 0;
    const t = state.clock.elapsedTime * 3.2 + phase;
    const w = walk ? 1 : 0;
    hip.current.rotation.z = 0.5 + Math.sin(t) * 0.32 * w * (1 - e);
    knee.current.rotation.z = -1.05 + Math.max(0, Math.cos(t)) * 0.45 * w * (1 - e);
    root.current.position.x = damp(root.current.position.x, x * (1 + e * 0.45), 6, dt);
    root.current.position.z = damp(root.current.position.z, z * (1 + e * 1.1), 6, dt);
    
  });
  return (
    <group ref={root} position={[x, 0, z]}>
      <mesh material={mats.graphite} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.14, 18]} />
        {ink()}
      </mesh>
      <group ref={hip}>
        <mesh material={mats.alu} position={[0, -0.24, 0]}>
          <boxGeometry args={[0.1, 0.48, 0.1]} />
          {ink()}
        </mesh>
        <group ref={knee} position={[0, -0.48, 0]}>
          <mesh material={mats.graphite} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.11, 14]} />
          </mesh>
          <mesh material={mats.graphite} position={[0, -0.23, 0]}>
            <boxGeometry args={[0.06, 0.46, 0.06]} />
            {ink()}
          </mesh>
          <mesh material={mats.graphite} position={[0, -0.47, 0]}>
            <sphereGeometry args={[0.05, 12, 12]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function Robot({ explode, scale = 1 }) {
  const body = useRef();
  const mount = useRef();
  const lidar = useRef();
  const head = useRef();
  useFrame((state, dt) => {
    const e = explode?.current ?? 0;
    const t = state.clock.elapsedTime;
    body.current.position.y = 0.92 + Math.sin(t * 6.4) * 0.012 * (1 - e);
    mount.current.position.y = damp(mount.current.position.y, 0.2 + e * 0.45, 6, dt);
    lidar.current.position.y = damp(lidar.current.position.y, 0.42 + e * 0.95, 6, dt);
    lidar.current.rotation.y += dt * 4;
    head.current.position.x = damp(head.current.position.x, 0.78 + e * 0.35, 6, dt);
  });
  return (
    <group scale={scale}>
      <group ref={body} position={[0, 0.92, 0]}>
        <mesh material={mats.alu}>
          <boxGeometry args={[1.3, 0.28, 0.5]} />
          {ink()}
        </mesh>
        <mesh material={mats.graphite} position={[0, -0.16, 0]}>
          <boxGeometry args={[1.1, 0.06, 0.42]} />
        </mesh>
        <group ref={head} position={[0.78, 0, 0]}>
          <mesh material={mats.graphite}>
            <boxGeometry args={[0.24, 0.22, 0.42]} />
            {ink()}
          </mesh>
          {[-0.1, 0.1].map((z) => (
            <mesh key={z} material={mats.cell} position={[0.125, 0.02, z]}>
              <boxGeometry args={[0.01, 0.07, 0.09]} />
            </mesh>
          ))}
        </group>
        {/* custom sensor mount + LiDAR */}
        <group ref={mount} position={[0.15, 0.2, 0]}>
          <mesh material={mats.teal}>
            <boxGeometry args={[0.5, 0.1, 0.36]} />
            {ink()}
          </mesh>
          {[-0.18, 0.18].map((x) => (
            <mesh key={x} material={mats.teal} position={[x, -0.08, 0]}>
              <boxGeometry args={[0.06, 0.1, 0.3]} />
            </mesh>
          ))}
        </group>
        <group ref={lidar} position={[0.15, 0.42, 0]}>
          <mesh material={mats.graphite}>
            <cylinderGeometry args={[0.13, 0.14, 0.2, 28]} />
            {ink(40)}
          </mesh>
          <mesh material={mats.cell} position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.135, 0.135, 0.07, 28]} />
          </mesh>
          <mesh material={mats.teal} position={[0.135, 0.02, 0]}>
            <boxGeometry args={[0.01, 0.05, 0.04]} />
          </mesh>
        </group>
        <Leg x={0.5} z={0.3} phase={0} explode={explode} walk />
        <Leg x={-0.5} z={-0.3} phase={0} explode={explode} walk />
        <Leg x={0.5} z={-0.3} phase={Math.PI} explode={explode} walk />
        <Leg x={-0.5} z={0.3} phase={Math.PI} explode={explode} walk />
      </group>
    </group>
  );
}

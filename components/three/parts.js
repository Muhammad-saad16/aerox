import * as THREE from 'three';

export const INK = '#0D1B1A';
export const TEAL = '#2F8F7E';

/* One shared material set: the whole drawing set reads as one family. */
export const mats = {
  alu: new THREE.MeshStandardMaterial({ color: '#cfd6d3', metalness: 0.55, roughness: 0.36 }),
  paint: new THREE.MeshStandardMaterial({ color: '#eef1ee', metalness: 0.05, roughness: 0.55, side: THREE.DoubleSide }),
  graphite: new THREE.MeshStandardMaterial({ color: '#2a3433', metalness: 0.45, roughness: 0.48 }),
  dielectric: new THREE.MeshStandardMaterial({ color: '#8fd3c2', metalness: 0.1, roughness: 0.3, transparent: true, opacity: 0.72 }),
  teal: new THREE.MeshStandardMaterial({ color: TEAL, metalness: 0.35, roughness: 0.32, emissive: '#0f3a33', emissiveIntensity: 0.25 }),
  cell: new THREE.MeshStandardMaterial({ color: '#1d2a33', metalness: 0.7, roughness: 0.25 }),
};

/* Cylinder spanning two points (struts, braces, tower legs). */
export function strut(a, b, r = 0.025) {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const len = A.distanceTo(B);
  const geo = new THREE.CylinderGeometry(r, r, len, 8);
  const mid = A.clone().add(B).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  return { geo, position: mid.toArray(), quaternion: q.toArray() };
}

/* Paraboloid reflector surface, opening along +y. */
export function paraboloid(radius, focal, segs = 72) {
  const pts = [];
  const n = 28;
  for (let i = 0; i <= n; i++) {
    const r = Math.max(0.0001, (radius * i) / n);
    pts.push(new THREE.Vector2(r, (r * r) / (4 * focal)));
  }
  return new THREE.LatheGeometry(pts, segs);
}

export const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* Scroll progress of a DOM element through the viewport: 0 entering, 1 leaving. */
export function progressOf(el) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
}

/* Exploded while the sheet is being read, assembled as it enters and leaves. */
export const explodeCurve = (p) => smooth(0.2, 0.4, p) * (1 - smooth(0.66, 0.84, p));

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

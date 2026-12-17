"use client";

/**
 * Procedural, low-poly scene parts for the energy ecosystem.
 * These are CONCEPTUAL illustrations of asset classes, not engineering models.
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type Lit = { night: number }; // 0 = day, 1 = night (animated)

const mat = {
  ground: new THREE.MeshStandardMaterial({ color: "#C9D3DB", roughness: 1 }),
  pad: new THREE.MeshStandardMaterial({ color: "#AEBBC6", roughness: 0.95 }),
  white: new THREE.MeshStandardMaterial({ color: "#EEF2F5", roughness: 0.55, metalness: 0.05 }),
  offwhite: new THREE.MeshStandardMaterial({ color: "#D8E0E7", roughness: 0.6 }),
  steel: new THREE.MeshStandardMaterial({ color: "#8A97A3", roughness: 0.45, metalness: 0.6 }),
  dark: new THREE.MeshStandardMaterial({ color: "#1E2A36", roughness: 0.7 }),
  navy: new THREE.MeshStandardMaterial({ color: "#0C2A44", roughness: 0.5, metalness: 0.2 }),
  panel: new THREE.MeshStandardMaterial({ color: "#24557F", roughness: 0.3, metalness: 0.35 }),
  glass: new THREE.MeshStandardMaterial({ color: "#5E7D95", roughness: 0.15, metalness: 0.8 }),
  tree: new THREE.MeshStandardMaterial({ color: "#7F9C78", roughness: 1 }),
  road: new THREE.MeshStandardMaterial({ color: "#9AA7B2", roughness: 1 }),
};

export const windowMat = new THREE.MeshStandardMaterial({ color: "#2B4A63", emissive: new THREE.Color("#FFD9A0"), emissiveIntensity: 0, roughness: 0.3 });
export const ledMat = new THREE.MeshBasicMaterial({ color: "#76C442", toneMapped: false });
export const ledOffMat = new THREE.MeshBasicMaterial({ color: "#3A4754", toneMapped: false });
export const warnMat = new THREE.MeshBasicMaterial({ color: "#E2574C", toneMapped: false });

/* ------------------------------------------------------------------ ground */
export function Ground() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow material={mat.ground}>
        <planeGeometry args={[140, 110]} />
      </mesh>
      {/* roads */}
      <mesh rotation-x={-Math.PI / 2} position={[2, 0.01, 0.5]} receiveShadow material={mat.road}>
        <planeGeometry args={[52, 1.4]} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[8.5, 0.012, -3]} receiveShadow material={mat.road}>
        <planeGeometry args={[1.2, 14]} />
      </mesh>
    </group>
  );
}

export function Pad({ position, size }: { position: [number, number, number]; size: [number, number] }) {
  return (
    <mesh position={[position[0], 0.06, position[2]]} receiveShadow castShadow material={mat.pad}>
      <boxGeometry args={[size[0], 0.12, size[1]]} />
    </mesh>
  );
}

export function Trees({ seed = 1, count = 30, area }: { seed?: number; count?: number; area: [number, number, number, number] }) {
  const items = useMemo(() => {
    let s = seed * 9301;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: count }, () => ({
      x: area[0] + rnd() * (area[2] - area[0]),
      z: area[1] + rnd() * (area[3] - area[1]),
      h: 0.8 + rnd() * 0.9,
    }));
  }, [seed, count, area]);
  return (
    <group>
      {items.map((t, i) => (
        <mesh key={i} position={[t.x, t.h * 0.75, t.z]} castShadow material={mat.tree}>
          <coneGeometry args={[t.h * 0.42, t.h * 1.5, 6]} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ solar */
export function SolarArray({ position, rows = 5, cols = 8 }: { position: [number, number, number]; rows?: number; cols?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const legRef = useRef<THREE.InstancedMesh>(null);
  const count = rows * cols;
  useLayoutEffect(() => {
    {
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.42, 0, 0));
      let i = 0;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const p = new THREE.Vector3(c * 1.75 - (cols * 1.75) / 2, 0.75, r * 2.2 - (rows * 2.2) / 2);
          m.compose(p, q, new THREE.Vector3(1, 1, 1));
          ref.current?.setMatrixAt(i, m);
          m.compose(new THREE.Vector3(p.x, 0.36, p.z + 0.2), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1));
          legRef.current?.setMatrixAt(i, m);
          i++;
        }
      if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
      if (legRef.current) legRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [rows, cols]);
  return (
    <group position={position}>
      <instancedMesh ref={ref} args={[undefined, undefined, count]} castShadow receiveShadow material={mat.panel}>
        <boxGeometry args={[1.65, 0.05, 1.3]} />
      </instancedMesh>
      <instancedMesh ref={legRef} args={[undefined, undefined, count]} material={mat.steel}>
        <boxGeometry args={[0.06, 0.72, 0.06]} />
      </instancedMesh>
    </group>
  );
}

/* ------------------------------------------------------------------ wind */
export function WindTurbine({ position, scale = 1, phase = 0, active = true }: { position: [number, number, number]; scale?: number; phase?: number; active?: boolean }) {
  const rotor = useRef<THREE.Group>(null);
  const speed = useRef(0.6);
  useFrame((_, dt) => {
    speed.current += ((active ? 0.9 : 0.12) - speed.current) * Math.min(1, dt * 0.8);
    if (rotor.current) rotor.current.rotation.z += dt * speed.current;
  });
  const H = 9;
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, H / 2, 0]} castShadow material={mat.white}>
        <cylinderGeometry args={[0.09, 0.2, H, 10]} />
      </mesh>
      <mesh position={[0, H, 0.15]} castShadow material={mat.white}>
        <boxGeometry args={[0.34, 0.34, 0.95]} />
      </mesh>
      <group ref={rotor} position={[0, H, 0.66]} rotation-z={phase}>
        <mesh material={mat.offwhite}>
          <sphereGeometry args={[0.16, 12, 12]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation-z={(i * Math.PI * 2) / 3}>
            <mesh position={[0, 1.85, 0]} castShadow material={mat.white}>
              <boxGeometry args={[0.18, 3.6, 0.04]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ BESS */
export function Container({ position, rotation = 0, on = true }: { position: [number, number, number]; rotation?: number; on?: boolean }) {
  const ribs = useMemo(() => Array.from({ length: 13 }, (_, i) => -2.7 + i * 0.45), []);
  return (
    <group position={position} rotation-y={rotation}>
      <mesh position={[0, 1.3, 0]} castShadow receiveShadow material={mat.white}>
        <boxGeometry args={[6, 2.6, 2.44]} />
      </mesh>
      {ribs.map((x) => (
        <mesh key={x} position={[x, 1.3, 1.225]} material={mat.offwhite}>
          <boxGeometry args={[0.05, 2.4, 0.02]} />
        </mesh>
      ))}
      {/* HVAC / liquid cooling unit */}
      <mesh position={[3.04, 1.6, 0]} castShadow material={mat.offwhite}>
        <boxGeometry args={[0.1, 1.6, 1.6]} />
      </mesh>
      <mesh position={[-2.6, 2.25, 1.24]} material={on ? ledMat : ledOffMat}>
        <boxGeometry args={[0.22, 0.06, 0.02]} />
      </mesh>
      <mesh position={[0, 0.06, 0]} material={mat.dark}>
        <boxGeometry args={[6.05, 0.12, 2.5]} />
      </mesh>
    </group>
  );
}

export function Cabinet({ position, wide = false, on = true }: { position: [number, number, number]; wide?: boolean; on?: boolean }) {
  const w = wide ? 2 : 1.05;
  return (
    <group position={position}>
      <mesh position={[0, 1.225, 0]} castShadow receiveShadow material={mat.white}>
        <boxGeometry args={[w, 2.45, 1.4]} />
      </mesh>
      {wide && (
        <mesh position={[0, 1.2, 0.705]} material={mat.offwhite}>
          <boxGeometry args={[0.03, 2.2, 0.01]} />
        </mesh>
      )}
      <mesh position={[-w / 2 + 0.2, 2.15, 0.71]} material={on ? ledMat : ledOffMat}>
        <boxGeometry args={[0.12, 0.05, 0.01]} />
      </mesh>
    </group>
  );
}

export function PCS({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.1, 0]} castShadow material={mat.navy}>
        <boxGeometry args={[3, 2.2, 2.2]} />
      </mesh>
      <mesh position={[2.4, 0.9, 0]} castShadow material={mat.steel}>
        <boxGeometry args={[1.4, 1.8, 1.6]} />
      </mesh>
      {[-0.4, 0, 0.4].map((z) => (
        <mesh key={z} position={[2.4, 2.0, z]} material={mat.dark}>
          <cylinderGeometry args={[0.07, 0.07, 0.5, 8]} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ loads */
export function CommercialBuildings({ position }: { position: [number, number, number] }) {
  const towers: [number, number, number, number, number][] = [
    [0, 0, 3, 7.5, 3],
    [4, -1, 2.6, 5, 2.6],
    [1.5, 4, 3.4, 4, 2.4],
    [5, 3.2, 2, 3, 2],
  ];
  return (
    <group position={position}>
      {towers.map(([x, z, w, h, d], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, h / 2, 0]} castShadow receiveShadow material={mat.offwhite}>
            <boxGeometry args={[w, h, d]} />
          </mesh>
          {/* window bands */}
          {Array.from({ length: Math.floor(h / 0.8) }, (_, k) => (
            <group key={k}>
              <mesh position={[0, 0.55 + k * 0.8, d / 2 + 0.01]} material={windowMat}>
                <boxGeometry args={[w * 0.86, 0.36, 0.02]} />
              </mesh>
              <mesh position={[w / 2 + 0.01, 0.55 + k * 0.8, 0]} material={windowMat}>
                <boxGeometry args={[0.02, 0.36, d * 0.86]} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, h + 0.15, 0]} material={mat.steel}>
            <boxGeometry args={[w * 0.4, 0.3, d * 0.4]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Factory({ position }: { position: [number, number, number] }) {
  const teeth = [0, 1, 2, 3, 4];
  return (
    <group position={position}>
      <mesh position={[0, 1.6, 0]} castShadow receiveShadow material={mat.offwhite}>
        <boxGeometry args={[10, 3.2, 6]} />
      </mesh>
      {teeth.map((i) => (
        <group key={i} position={[-4 + i * 2, 3.2, 0]}>
          <mesh rotation-z={0.5} position={[-0.3, 0.45, 0]} castShadow material={mat.white}>
            <boxGeometry args={[2.1, 0.1, 6]} />
          </mesh>
          <mesh position={[0.6, 0.45, 0]} material={windowMat}>
            <boxGeometry args={[0.06, 0.9, 5.8]} />
          </mesh>
        </group>
      ))}
      <mesh position={[4, 0.9, 3.01]} material={mat.dark}>
        <boxGeometry args={[1.6, 1.8, 0.02]} />
      </mesh>
      {Array.from({ length: 6 }, (_, k) => (
        <mesh key={k} position={[-4.4 + k * 1.3, 2.1, 3.01]} material={windowMat}>
          <boxGeometry args={[0.9, 0.5, 0.02]} />
        </mesh>
      ))}
      <mesh position={[-3.5, 3.4, -2]} castShadow material={mat.steel}>
        <cylinderGeometry args={[0.3, 0.38, 6.8, 12]} />
      </mesh>
      {/* tanks */}
      {[0, 1].map((i) => (
        <mesh key={i} position={[6.4, 1.3, -1.5 + i * 2.6]} castShadow material={mat.white}>
          <cylinderGeometry args={[1, 1, 2.6, 16]} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ grid */
export function Substation({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <Pad position={[0, 0, 0]} size={[8, 6]} />
      {/* transformers */}
      {[-2, 1.2].map((x) => (
        <group key={x} position={[x, 0.12, 0.8]}>
          <mesh position={[0, 0.9, 0]} castShadow material={mat.steel}>
            <boxGeometry args={[1.8, 1.8, 1.4]} />
          </mesh>
          {[-0.5, 0, 0.5].map((dx) => (
            <mesh key={dx} position={[dx, 2.1, 0]} material={mat.dark}>
              <cylinderGeometry args={[0.06, 0.09, 0.7, 8]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* gantry */}
      {[-3, 0, 3].map((x) => (
        <group key={x} position={[x, 0, -1.8]}>
          <mesh position={[0, 2, 0]} castShadow material={mat.steel}>
            <boxGeometry args={[0.14, 4, 0.14]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 4, -1.8]} material={mat.steel}>
        <boxGeometry args={[6.4, 0.14, 0.14]} />
      </mesh>
      {/* fence */}
      <mesh position={[0, 0.6, 3]} material={mat.steel}>
        <boxGeometry args={[8, 1.2, 0.02]} />
      </mesh>
    </group>
  );
}

export function Pylon({ position, rotation = 0, scale = 1 }: { position: [number, number, number]; rotation?: number; scale?: number }) {
  const H = 7;
  return (
    <group position={position} rotation-y={rotation} scale={scale}>
      {[[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([x, z], i) => (
        <mesh key={i} position={[x * 0.5, H / 2, z * 0.5]} rotation={[z * -0.08, 0, x * 0.08]} castShadow material={mat.steel}>
          <boxGeometry args={[0.07, H, 0.07]} />
        </mesh>
      ))}
      {[0.55, 0.75].map((f) => (
        <mesh key={f} position={[0, H * f, 0]} material={mat.steel}>
          <boxGeometry args={[0.06, 0.06, f === 0.75 ? 3.2 : 2.4]} />
        </mesh>
      ))}
      <mesh position={[0, H, 0]} material={mat.steel}>
        <coneGeometry args={[0.25, 0.8, 4]} />
      </mesh>
    </group>
  );
}

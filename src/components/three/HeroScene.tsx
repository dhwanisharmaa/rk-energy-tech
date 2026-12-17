"use client";

/**
 * Conceptual dusk visualisation of a containerised BESS yard. Used as the
 * hero background ONLY until the RK facility photograph is placed at
 * /public/images/brand/RK_Mockup_2_HD.webp.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { Container, Pylon } from "./parts";

function Pulses({ points, color, count = 10, speed = 0.08, offset = 0 }: { points: THREE.Vector3[]; color: string; count?: number; speed?: number; offset?: number }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 60, 0.03, 5, false), [curve]);
  const ref = useRef<THREE.InstancedMesh>(null);
  const halo = useRef<THREE.InstancedMesh>(null);
  const m = useMemo(() => new THREE.Matrix4(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const s = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => () => tube.dispose(), [tube]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    for (let i = 0; i < count; i++) {
      const u = (i / count + t) % 1;
      curve.getPointAt(u, p);
      const f = Math.min(1, u * 8, (1 - u) * 8);
      s.setScalar(f);
      m.compose(p, q, s);
      ref.current?.setMatrixAt(i, m);
      s.setScalar(f * 3);
      m.compose(p, q, s);
      halo.current?.setMatrixAt(i, m);
    }
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
    if (halo.current) halo.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      <mesh geometry={tube}>
        <meshBasicMaterial color={color} transparent opacity={0.35} toneMapped={false} />
      </mesh>
      <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#E9FFD9" toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={halo} args={[undefined, undefined, count]} frustumCulled={false}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

function Rig({ reduced }: { reduced: boolean }) {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);
  useFrame(({ clock }, dt) => {
    const t = reduced ? 0 : clock.elapsedTime;
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const tx = -14 + Math.sin(t * 0.05) * 2 + pointer.current.x * 1.5;
    const ty = 4.2 + scroll * 3 - pointer.current.y * 0.6;
    const tz = 20 + Math.sin(t * 0.04) * 1.5 - scroll * 4;
    camera.position.x += (tx - camera.position.x) * Math.min(1, dt * 1.5);
    camera.position.y += (ty - camera.position.y) * Math.min(1, dt * 1.5);
    camera.position.z += (tz - camera.position.z) * Math.min(1, dt * 1.5);
    camera.lookAt(6, 1.6, -18);
  });
  return null;
}

function Horizon() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 4;
    c.height = 256;
    const g = c.getContext("2d")!;
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, "#0B1E30");
    gr.addColorStop(0.55, "#12304A");
    gr.addColorStop(0.82, "#3B4256");
    gr.addColorStop(1, "#6B5A5E");
    g.fillStyle = gr;
    g.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh position={[-10, 22, -140]}>
      <planeGeometry args={[420, 60]} />
      <meshBasicMaterial map={tex} fog={false} toneMapped={false} />
    </mesh>
  );
}

function Yard() {
  const rows = useMemo(() => {
    const r: [number, number, number][] = [];
    for (let row = 0; row < 3; row++)
      for (let i = 0; i < 9; i++) r.push([row * 4.2 - 2, 0, 4 - i * 7.2]);
    return r;
  }, []);
  const cables = useMemo(
    () => [0, 1, 2].map((row) => [new THREE.Vector3(row * 4.2 - 2 + 1.9, 0.15, 6), new THREE.Vector3(row * 4.2 - 2 + 1.9, 0.15, -30), new THREE.Vector3(row * 4.2 - 2 + 1.9, 0.15, -60)]),
    [],
  );
  const overhead = useMemo(
    () => [new THREE.Vector3(28, 9.2, 10), new THREE.Vector3(26, 8, -10), new THREE.Vector3(24, 9.2, -30), new THREE.Vector3(22, 8, -50), new THREE.Vector3(20, 9.2, -70)],
    [],
  );
  return (
    <group>
      <Horizon />
      <mesh rotation-x={-Math.PI / 2}>
        <planeGeometry args={[220, 220]} />
        <meshStandardMaterial color="#1A2C3D" roughness={1} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[2.2, 0.01, -25]} receiveShadow>
        <planeGeometry args={[14, 80]} />
        <meshStandardMaterial color="#2A3D50" roughness={0.9} />
      </mesh>
      {rows.map((p, i) => (
        <Container key={i} position={p} rotation={-Math.PI / 2} />
      ))}
      {[10, -10, -30, -50, -70].map((z, i) => (
        <Pylon key={z} position={[28 - i * 2, 0, z]} scale={1.35} rotation={Math.PI / 2 + 0.1} />
      ))}
      {cables.map((c, i) => (
        <Pulses key={i} points={c} color="#76C442" count={9} speed={0.035} offset={i * 0.3} />
      ))}
      <Pulses points={overhead} color="#4FA3D9" count={12} speed={0.025} />
    </group>
  );
}

export default function HeroScene({ active }: { active: boolean }) {
  const [dpr, setDpr] = useState(1.5);
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return (
    <Canvas
      shadows
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 38, position: [-14, 4.2, 20], near: 0.5, far: 260 }}
      gl={{ antialias: true }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
        scene.background = new THREE.Color("#0B1E30");
        scene.fog = new THREE.Fog("#13283D", 30, 120);
      }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <hemisphereLight args={["#6E93B8", "#0B1E30", 0.7]} />
      <directionalLight position={[-30, 12, -40]} intensity={1.6} color="#FFB98A" castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={40} shadow-camera-bottom={-40} shadow-bias={-0.0005} shadow-normalBias={0.04} />
      <directionalLight position={[20, 30, 20]} intensity={0.5} color="#9EC3E6" />
      <Rig reduced={reduced} />
      <Yard />
    </Canvas>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import {
  Cabinet, CommercialBuildings, Container, Factory, Ground, Pad, PCS, Pylon, SolarArray, Substation, Trees, WindTurbine, windowMat, warnMat,
} from "./parts";
import { EdgeId, HOTSPOTS, HotspotId, Mode, targetFlows } from "./sim";

export type SceneProps = {
  mode: Mode;
  night: boolean;
  selected: HotspotId | null;
  onSelect: (id: HotspotId | null) => void;
  progress: React.MutableRefObject<number>; // 0..1 scroll progress for camera drift
  active: boolean; // pause rendering when off-screen
  reducedMotion: boolean;
};

/* -------------------------------------------------------- geometry layout */
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const PYLONS: [number, number][] = [[-40, -17], [-32, -13.5], [-24, -10], [-17, -6.6]];

function arc(a: THREE.Vector3, b: THREE.Vector3, h = 1.6, segs = 2) {
  const pts = [a];
  for (let i = 1; i < segs; i++) {
    const t = i / segs;
    const p = a.clone().lerp(b, t);
    p.y += Math.sin(t * Math.PI) * h;
    pts.push(p);
  }
  pts.push(b);
  return pts;
}

const EDGES: { id: EdgeId; color: string; points: THREE.Vector3[] }[] = [
  { id: "solar-sub", color: "#76C442", points: [V(-2, 0.9, 6.2), V(-2, 0.35, 2.2), V(-6, 0.35, 1.2), V(-10, 0.35, 0.6), V(-11, 1.6, -1.6)] },
  { id: "wind-sub", color: "#76C442", points: [V(-21, 0.6, 7), V(-19, 0.35, 3), V(-15, 0.35, 0.8), V(-12.5, 1.6, -1.6)] },
  {
    id: "grid-sub",
    color: "#4FA3D9",
    points: [
      ...PYLONS.flatMap(([x, z], i) => {
        const top = V(x, 6.6, z);
        if (i === PYLONS.length - 1) return [top];
        const [nx, nz] = PYLONS[i + 1];
        const mid = V((x + nx) / 2, 5.4, (z + nz) / 2);
        return [top, mid];
      }),
      V(-13.5, 4, -4.8),
    ],
  },
  { id: "sub-pcs", color: "#76C442", points: arc(V(-8.5, 1.8, -3.4), V(-1.4, 1.8, -6), 1.2, 3) },
  { id: "pcs-bess", color: "#76C442", points: [V(1.6, 1.6, -6.4), V(3.2, 1.2, -7.6), V(5, 1.4, -8.6)] },
  { id: "sub-com", color: "#76C442", points: [V(-8, 1.6, -1.2), V(-4, 0.35, 0.2), V(6, 0.35, 0.2), V(13, 0.35, 0.9), V(15.4, 1.2, 3.2)] },
  { id: "sub-ind", color: "#76C442", points: [V(-8, 1.6, -2.6), V(-3, 0.35, -2.2), V(4, 0.35, -2.4), V(16, 0.35, -2.6), V(19.6, 1.2, -5.6)] },
];

const HOTSPOT_POS: Record<HotspotId, [number, number, number]> = {
  solar: [-2, 3.2, 11],
  wind: [-19, 12.5, 10],
  bess: [9.5, 4.4, -9.6],
  pcs: [0.6, 4, -6],
  sub: [-11, 6, -3],
  grid: [-32, 9.8, -13.5],
  com: [17, 9.6, 6],
  ind: [25, 7, -9],
};

/* -------------------------------------------------------- energy flow */
const PULSES = 16;

function EnergyEdge({ id, color, points, flows, reduced }: { id: EdgeId; color: string; points: THREE.Vector3[]; flows: React.MutableRefObject<ReturnType<typeof targetFlows>>; reduced: boolean }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points, false, "centripetal"), [points]);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 80, 0.045, 6, false), [curve]);
  const core = useRef<THREE.InstancedMesh>(null);
  const halo = useRef<THREE.InstancedMesh>(null);
  const lineMat = useMemo(() => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.25, toneMapped: false }), [color]);
  const coreMat = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).lerp(new THREE.Color("#ffffff"), 0.3), transparent: true, toneMapped: false }), [color]);
  const haloMat = useMemo(() => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), [color]);
  const cur = useRef({ strength: 0, dir: 1, phase: Math.random() });
  const m = useMemo(() => new THREE.Matrix4(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const s = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => () => { tube.dispose(); lineMat.dispose(); coreMat.dispose(); haloMat.dispose(); }, [tube, lineMat, coreMat, haloMat]);

  useFrame((_, dt) => {
    const t = flows.current[id];
    const c = cur.current;
    const target = t.dir === 0 ? 0 : t.strength;
    c.strength += (target - c.strength) * Math.min(1, dt * 2.4);
    if (t.dir !== 0 && t.dir !== c.dir) {
      // fade out before reversing
      if (c.strength < 0.08) c.dir = t.dir;
      else c.strength += (0 - c.strength) * Math.min(1, dt * 6);
    }
    const speed = reduced ? 0.03 : 0.12 + c.strength * 0.16;
    c.phase = (c.phase + dt * speed * c.dir + 1) % 1;
    lineMat.opacity = 0.12 + c.strength * 0.55;
    coreMat.opacity = Math.min(1, c.strength * 1.6);
    haloMat.opacity = c.strength * 0.38;
    const len = curve.getLength();
    const scale = 0.55 + c.strength * 0.75;
    for (let i = 0; i < PULSES; i++) {
      const u = (i / PULSES + c.phase) % 1;
      curve.getPointAt(u, p);
      const edgeFade = Math.min(1, u * len * 0.6, (1 - u) * len * 0.6);
      s.setScalar(scale * edgeFade);
      m.compose(p, q, s);
      core.current?.setMatrixAt(i, m);
      s.setScalar(scale * edgeFade * 2.6);
      m.compose(p, q, s);
      halo.current?.setMatrixAt(i, m);
    }
    if (core.current) core.current.instanceMatrix.needsUpdate = true;
    if (halo.current) halo.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh geometry={tube} material={lineMat} />
      <instancedMesh ref={core} args={[undefined, undefined, PULSES]} material={coreMat} frustumCulled={false}>
        <sphereGeometry args={[0.11, 10, 10]} />
      </instancedMesh>
      <instancedMesh ref={halo} args={[undefined, undefined, PULSES]} material={haloMat} frustumCulled={false}>
        <sphereGeometry args={[0.11, 8, 8]} />
      </instancedMesh>
    </group>
  );
}

/* -------------------------------------------------------- environment */
const DAY_BG = new THREE.Color("#DCE5EC");
const NIGHT_BG = new THREE.Color("#0A1B2B");

function Environment({ night, progress }: { night: boolean; progress: React.MutableRefObject<number> }) {
  const { scene, camera, size } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const amb = useRef<THREE.AmbientLight>(null);
  const n = useRef(night ? 1 : 0);
  const pointer = useRef({ x: 0, y: 0 });
  const look = useMemo(() => new THREE.Vector3(-10, 0, 2), []);

  useEffect(() => {
    scene.background = (night ? NIGHT_BG : DAY_BG).clone();
    scene.fog = new THREE.Fog(scene.background as THREE.Color, 70, 150);
    const onMove = (e: PointerEvent) => {
      pointer.current.x = e.clientX / window.innerWidth - 0.5;
      pointer.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((_, dt) => {
    const narrow = size.width < 1024;
    n.current += ((night ? 1 : 0) - n.current) * Math.min(1, dt * 1.6);
    const k = n.current;
    (scene.background as THREE.Color).copy(DAY_BG).lerp(NIGHT_BG, k);
    if (scene.fog) (scene.fog as THREE.Fog).color.copy(scene.background as THREE.Color);
    if (sun.current) {
      sun.current.intensity = THREE.MathUtils.lerp(2.6, 0.35, k);
      sun.current.color.set("#FFF4E0").lerp(new THREE.Color("#8FB4D9"), k);
    }
    if (hemi.current) hemi.current.intensity = THREE.MathUtils.lerp(0.9, 0.35, k);
    if (amb.current) amb.current.intensity = THREE.MathUtils.lerp(0.35, 0.22, k);
    windowMat.emissiveIntensity = k * 1.25;

    // camera: slow orbit driven by scroll progress + subtle pointer parallax
    const lx = narrow ? -2 : look.x, lz = narrow ? -1 : look.z;
    const az = THREE.MathUtils.degToRad(38 + progress.current * 16 + pointer.current.x * 3);
    const el = THREE.MathUtils.degToRad(31 - progress.current * 4 - pointer.current.y * 2);
    const r = (narrow ? 128 : 120) - progress.current * 10;
    const tx = lx + Math.sin(az) * Math.cos(el) * r;
    const ty = Math.sin(el) * r;
    const tz = lz + Math.cos(az) * Math.cos(el) * r;
    camera.position.x += (tx - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (ty - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (tz - camera.position.z) * Math.min(1, dt * 2);
    camera.lookAt(lx, 0, lz);
  });

  return (
    <>
      <ambientLight ref={amb} intensity={0.35} />
      <hemisphereLight ref={hemi} args={["#EAF2F8", "#8C9AA6", 0.9]} />
      <directionalLight
        ref={sun}
        position={[30, 40, 18]}
        intensity={2.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
        shadow-bias={-0.0004}
      />
    </>
  );
}

function OutageMarker({ visible }: { visible: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.visible = visible;
    const s = 1 + (Math.sin(clock.elapsedTime * 4) + 1) * 0.25;
    ref.current.scale.setScalar(s);
  });
  return (
    <mesh ref={ref} position={[-17, 7.4, -6.6]} material={warnMat}>
      <octahedronGeometry args={[0.35, 0]} />
    </mesh>
  );
}

/* -------------------------------------------------------- hotspots */
function Hotspots({ selected, onSelect }: { selected: HotspotId | null; onSelect: (id: HotspotId | null) => void }) {
  return (
    <>
      {HOTSPOTS.map((h, i) => (
        <Html key={h.id} position={HOTSPOT_POS[h.id]} center zIndexRange={[9, 0]}>
          <button
            type="button"
            onClick={() => onSelect(selected === h.id ? null : h.id)}
            aria-pressed={selected === h.id}
            aria-label={`${h.label}: show details`}
            className={`group relative flex items-center gap-2 whitespace-nowrap rounded-full border p-1 font-mono text-[10px] uppercase tracking-[0.14em] shadow-lg backdrop-blur transition-colors ${
              selected === h.id ? "border-volt bg-volt text-navy" : "border-white/40 bg-navy/80 text-ice hover:border-volt"
            }`}
          >
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[9px] ${selected === h.id ? "bg-navy text-volt" : "bg-volt text-navy"}`}>{i + 1}</span>
            <span className={`max-w-0 overflow-hidden transition-[max-width] duration-500 group-hover:max-w-[220px] group-focus-visible:max-w-[220px] ${selected === h.id ? "max-w-[220px]" : ""}`}>{h.label}</span>
          </button>
        </Html>
      ))}
    </>
  );
}

/* -------------------------------------------------------- scene */
function World({ mode, night, selected, onSelect, progress, reducedMotion }: Omit<SceneProps, "active">) {
  const flows = useRef(targetFlows(mode, night));
  useEffect(() => {
    flows.current = targetFlows(mode, night);
  }, [mode, night]);
  const outage = mode === "backup";

  return (
    <>
      <Environment night={night} progress={progress} />
      <Ground />
      <Trees seed={3} count={36} area={[-46, 14, 30, 26]} />
      <Trees seed={7} count={24} area={[-46, -26, -20, -18]} />
      <Trees seed={11} count={14} area={[22, 10, 34, 20]} />

      {/* Generation */}
      <SolarArray position={[-2, 0, 11]} rows={4} cols={9} />
      <WindTurbine position={[-21, 0, 8]} phase={0.3} />
      <WindTurbine position={[-16, 0, 14]} phase={1.4} scale={0.9} />
      <WindTurbine position={[-27, 0, 14]} phase={2.2} scale={1.05} />

      {/* Grid */}
      {PYLONS.map(([x, z], i) => (
        <Pylon key={i} position={[x, 0, z]} rotation={-0.42} />
      ))}
      <OutageMarker visible={outage} />
      <Substation position={[-11, 0, -3]} />

      {/* Storage */}
      <PCS position={[-0.8, 0.12, -6]} />
      <Pad position={[9.5, 0, -9.6]} size={[15, 8]} />
      <Container position={[6, 0.12, -8]} />
      <Container position={[13, 0.12, -8]} />
      <Container position={[6, 0.12, -11.2]} />
      <Container position={[13, 0.12, -11.2]} />

      {/* Loads */}
      <CommercialBuildings position={[16, 0, 6]} />
      <Cabinet position={[12.6, 0, 4.4]} />
      <Cabinet position={[12.6, 0, 6.4]} wide />
      <Factory position={[25, 0, -9]} />

      {EDGES.map((e) => (
        <EnergyEdge key={e.id} {...e} flows={flows} reduced={reducedMotion} />
      ))}
      <Hotspots selected={selected} onSelect={onSelect} />
    </>
  );
}

export default function EcosystemScene(props: SceneProps) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      shadows
      dpr={dpr}
      frameloop={props.active ? "always" : "never"}
      camera={{ fov: 26, near: 1, far: 300, position: [55, 42, 60] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(Math.min(2, window.devicePixelRatio))} />
      <World {...props} />
    </Canvas>
  );
}

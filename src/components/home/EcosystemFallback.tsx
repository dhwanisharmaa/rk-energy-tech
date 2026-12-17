"use client";

import { Mode, targetFlows, EdgeId } from "@/components/three/sim";

/** Static/2D schematic used when WebGL is unavailable. Still animated via CSS. */
const NODES: Record<string, { x: number; y: number; label: string }> = {
  solar: { x: 140, y: 90, label: "Solar PV" },
  wind: { x: 140, y: 230, label: "Wind" },
  grid: { x: 140, y: 370, label: "Utility grid" },
  sub: { x: 380, y: 230, label: "Substation" },
  pcs: { x: 560, y: 360, label: "PCS" },
  bess: { x: 760, y: 360, label: "BESS" },
  com: { x: 760, y: 110, label: "Commercial" },
  ind: { x: 760, y: 230, label: "Industrial" },
};
const PATHS: Record<EdgeId, [string, string]> = {
  "solar-sub": ["solar", "sub"],
  "wind-sub": ["wind", "sub"],
  "grid-sub": ["grid", "sub"],
  "sub-pcs": ["sub", "pcs"],
  "pcs-bess": ["pcs", "bess"],
  "sub-com": ["sub", "com"],
  "sub-ind": ["sub", "ind"],
};

export default function EcosystemFallback({ mode, night }: { mode: Mode; night: boolean }) {
  const flows = targetFlows(mode, night);
  return (
    <svg viewBox="0 0 900 460" className="h-full w-full" role="img" aria-label={`Energy flow schematic, ${mode} mode`}>
      {(Object.keys(PATHS) as EdgeId[]).map((id) => {
        const [a, b] = PATHS[id];
        const A = NODES[a], B = NODES[b];
        const f = flows[id];
        const d = `M${A.x},${A.y} C${(A.x + B.x) / 2},${A.y} ${(A.x + B.x) / 2},${B.y} ${B.x},${B.y}`;
        const color = id === "grid-sub" ? "#4FA3D9" : "#76C442";
        return (
          <g key={id}>
            <path d={d} fill="none" stroke={color} strokeOpacity={0.15 + f.strength * 0.4} strokeWidth={2} />
            {f.dir !== 0 && (
              <path d={d} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" className="energy-dash" pathLength={200} style={{ animationDirection: f.dir < 0 ? "reverse" : "normal", opacity: 0.4 + f.strength * 0.6 }} />
            )}
          </g>
        );
      })}
      {Object.entries(NODES).map(([k, n]) => (
        <g key={k} transform={`translate(${n.x},${n.y})`}>
          <rect x={-58} y={-22} width={116} height={44} fill="#081D30" stroke={k === "grid" && mode === "backup" ? "#E2574C" : "#ffffff33"} />
          <text textAnchor="middle" y={5} fill="#F5F8FA" fontSize={13} fontFamily="IBM Plex Mono, monospace">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Isometric line-art scenes for each application. Generated graphics —
 * deliberately illustrative, never presented as photographs of real projects.
 */
type Box = [x: number, y: number, w: number, d: number, h: number, kind?: "bess" | "glass" | "plain" | "panel" | "tank"];
const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6);
const P = (x: number, y: number, z: number) => `${((x - y) * C).toFixed(1)},${((x + y) * S - z).toFixed(1)}`;

const SCENES: Record<string, { boxes: Box[]; flow: [number, number, number][]; turbines?: [number, number][] }> = {
  commercial: {
    boxes: [
      [0, 0, 60, 60, 210, "glass"], [80, -10, 50, 50, 150, "glass"], [10, 80, 70, 40, 110, "glass"], [100, 70, 40, 40, 80, "glass"],
      [170, 10, 22, 30, 50, "bess"], [170, 50, 40, 28, 50, "bess"], [-60, 20, 40, 30, 4, "panel"],
    ],
    flow: [[190, 25, 2], [150, 30, 2], [140, 30, 2], [130, 20, 2]],
  },
  industrial: {
    boxes: [
      [0, 0, 200, 110, 70, "plain"], [0, 0, 200, 110, 4, "plain"], [215, 0, 30, 30, 70, "tank"], [215, 45, 30, 30, 70, "tank"],
      [-80, 0, 60, 26, 52, "bess"], [-80, 40, 60, 26, 52, "bess"], [30, -60, 140, 40, 4, "panel"],
    ],
    flow: [[-50, 33, 2], [-10, 33, 2], [0, 40, 2]],
  },
  utility: {
    boxes: [
      [0, 0, 120, 48, 58, "bess"], [0, 64, 120, 48, 58, "bess"], [140, 0, 120, 48, 58, "bess"], [140, 64, 120, 48, 58, "bess"],
      [-70, 20, 40, 40, 50, "plain"], [-70, 70, 30, 30, 40, "plain"],
    ],
    flow: [[60, 56, 2], [-30, 56, 2], [-50, 40, 2]],
  },
  renewable: {
    boxes: [
      [0, 0, 60, 30, 5, "panel"], [0, 40, 60, 30, 5, "panel"], [0, 80, 60, 30, 5, "panel"], [70, 0, 60, 30, 5, "panel"], [70, 40, 60, 30, 5, "panel"], [70, 80, 60, 30, 5, "panel"],
      [170, 30, 120, 48, 58, "bess"],
    ],
    flow: [[130, 55, 2], [170, 55, 2]],
    turbines: [[-90, -30], [-40, -90]],
  },
  microgrid: {
    boxes: [
      [0, 0, 70, 50, 60, "plain"], [90, 10, 40, 40, 40, "plain"], [-70, 0, 50, 24, 50, "bess"], [0, 80, 60, 30, 5, "panel"], [70, 80, 60, 30, 5, "panel"],
    ],
    flow: [[-45, 12, 2], [0, 25, 2]],
    turbines: [[180, -40]],
  },
};

export default function SolutionArt({ scene, className = "" }: { scene: keyof typeof SCENES; className?: string }) {
  const s = SCENES[scene];
  const flowD = "M " + s.flow.map((p) => P(...p)).join(" L ");
  return (
    <svg viewBox="-260 -300 560 420" className={className} role="img" aria-label={`Illustration: ${scene} energy storage application`}>
      <defs>
        <pattern id={`g-${scene}`} width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="skewX(-30) scale(1,0.58)">
          <path d="M24 0H0V24" fill="none" stroke="#ffffff" strokeOpacity="0.05" />
        </pattern>
      </defs>
      <rect x="-260" y="-300" width="560" height="420" fill={`url(#g-${scene})`} />
      {[...s.boxes]
        .sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
        .map(([x, y, w, d, h, kind = "plain"], i) => {
          const top = [P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)].join(" ");
          const left = [P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)].join(" ");
          const right = [P(x + w, y, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x + w, y, h)].join(" ");
          const fill = kind === "panel" ? "#0E3A5E" : kind === "bess" ? "#E9EEF2" : "#10304C";
          const fillL = kind === "bess" ? "#C8D3DC" : kind === "panel" ? "#0A2C49" : "#0C2740";
          const fillR = kind === "bess" ? "#A9B8C5" : kind === "panel" ? "#082339" : "#0A2238";
          const lines: string[] = [];
          if (kind === "glass")
            for (let z = 12; z < h; z += 14) lines.push(`M ${P(x, y + d, z)} L ${P(x + w, y + d, z)} M ${P(x + w, y, z)} L ${P(x + w, y + d, z)}`);
          if (kind === "bess") for (let k = 6; k < w; k += 6) lines.push(`M ${P(x + k, y + d, 4)} L ${P(x + k, y + d, h - 4)}`);
          return (
            <g key={i} stroke="#9FB4C6" strokeOpacity={0.35} strokeWidth={0.6}>
              <polygon points={left} fill={fillL} />
              <polygon points={right} fill={fillR} />
              <polygon points={top} fill={fill} />
              {lines.length > 0 && <path d={lines.join(" ")} stroke={kind === "glass" ? "#FFD9A0" : "#5B6876"} strokeOpacity={kind === "glass" ? 0.35 : 0.4} fill="none" />}
              {kind === "bess" && <circle cx={P(x + 4, y + d, h - 8).split(",")[0]} cy={P(x + 4, y + d, h - 8).split(",")[1]} r={1.6} fill="#76C442" stroke="none" />}
            </g>
          );
        })}
      {s.turbines?.map(([x, y], i) => {
        const [bx, by] = P(x, y, 0).split(",").map(Number);
        return (
          <g key={i} stroke="#DDE6EE" strokeOpacity={0.7} strokeWidth={1.2} strokeLinecap="round">
            <line x1={bx} y1={by} x2={bx} y2={by - 150} />
            <g transform={`translate(${bx} ${by - 150})`}>
              <g>
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="14s" repeatCount="indefinite" />
                {[0, 120, 240].map((a) => (
                  <line key={a} x1={0} y1={0} x2={0} y2={-55} transform={`rotate(${a})`} />
                ))}
              </g>
            </g>
          </g>
        );
      })}
      <path d={flowD} fill="none" stroke="#76C442" strokeOpacity={0.3} strokeWidth={1.5} />
      <path d={flowD} fill="none" stroke="#B8F08F" strokeWidth={3} strokeLinecap="round" pathLength={200} className="energy-dash" />
    </svg>
  );
}

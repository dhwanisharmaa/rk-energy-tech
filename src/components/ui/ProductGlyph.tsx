import type { Product } from "@/lib/products";

/**
 * Isometric line illustration of each enclosure format, drawn to the
 * datasheet's external proportions (W × D × H). Used as a thumbnail and as a
 * fallback until the original product photographs are extracted from the PDFs.
 * It depicts external form only — never internals.
 */
const C = Math.cos(Math.PI / 6);
const S = Math.sin(Math.PI / 6);
const iso = (x: number, y: number, z: number): [number, number] => [(x - y) * C, (x + y) * S - z];
const pts = (arr: [number, number, number][]) => arr.map((p) => iso(...p).map((n) => n.toFixed(2)).join(",")).join(" ");

const DIMS: Record<string, [number, number, number]> = {
  "261-kwh-energy-storage-system": [1050, 1420, 2450],
  "522-kwh-energy-storage-system": [2000, 1350, 2450],
  "5-mwh-energy-storage-system": [6058, 2438, 2896],
};

export default function ProductGlyph({ product, className = "", tone = "auto" }: { product: Product; className?: string; tone?: "auto" | "light" }) {
  const [W, D, H] = DIMS[product.slug] ?? [1000, 1000, 2000];
  const k = 100 / Math.max(W + D, H * 1.25);
  const w = W * k, d = D * k, h = H * k;
  const container = product.category === "Container";

  // Faces: front = y=0 plane (x along W), side = x=w plane (y along D), top
  const front = pts([[0, d, 0], [w, d, 0], [w, d, h], [0, d, h]]);
  const side = pts([[w, 0, 0], [w, d, 0], [w, d, h], [w, 0, h]]);
  const top = pts([[0, 0, h], [w, 0, h], [w, d, h], [0, d, h]]);

  const lines: [number, number, number][][] = [];
  if (container) {
    const n = 26;
    for (let i = 1; i < n; i++) lines.push([[(w / n) * i, d, h * 0.04], [(w / n) * i, d, h * 0.96]]);
    for (let i = 1; i < 9; i++) lines.push([[w, (d / 9) * i, h * 0.04], [w, (d / 9) * i, h * 0.96]]);
  } else {
    const doors = product.slug.startsWith("522") ? 2 : 1;
    for (let i = 1; i < doors; i++) lines.push([[(w / doors) * i, d, h * 0.06], [(w / doors) * i, d, h * 0.94]]);
    // vent slats on side
    for (let i = 0; i < 7; i++) lines.push([[w, d * 0.22, h * (0.62 + i * 0.035)], [w, d * 0.78, h * (0.62 + i * 0.035)]]);
    // plinth
    lines.push([[0, d, h * 0.05], [w, d, h * 0.05]]);
    lines.push([[w, 0, h * 0.05], [w, d, h * 0.05]]);
  }

  const handles: [number, number, number][][] = container
    ? []
    : Array.from({ length: product.slug.startsWith("522") ? 2 : 1 }, (_, i) => {
        const n = product.slug.startsWith("522") ? 2 : 1;
        const x = (w / n) * (i + 1) - w * 0.08;
        return [[x, d, h * 0.44], [x, d, h * 0.56]] as [number, number, number][];
      });

  const led = container ? iso(w * 0.06, d, h * 0.88) : iso(w * 0.14, d, h * 0.86);
  const minX = iso(0, d, 0)[0], maxX = iso(w, 0, 0)[0];
  const minY = iso(0, 0, h)[1], maxY = iso(w, d, 0)[1];
  const pad = 6;
  const light = tone === "light";

  return (
    <svg viewBox={`${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`} className={className} role="img" aria-label={`${product.name} — external form illustration`}>
      <polygon points={front} fill={light ? "#0E2B45" : "#FFFFFF"} stroke={light ? "#9FB4C6" : "#19232D"} strokeOpacity={0.6} strokeWidth={0.4} />
      <polygon points={side} fill={light ? "#0A2238" : "#C3D0DB"} stroke={light ? "#9FB4C6" : "#19232D"} strokeOpacity={0.6} strokeWidth={0.4} />
      <polygon points={top} fill={light ? "#1A3A57" : "#E3EAF0"} stroke={light ? "#9FB4C6" : "#19232D"} strokeOpacity={0.55} strokeWidth={0.4} />
      {lines.map((l, i) => (
        <polyline key={i} points={pts(l)} fill="none" stroke={light ? "#9FB4C6" : "#19232D"} strokeOpacity={0.3} strokeWidth={0.3} />
      ))}
      {handles.map((l, i) => (
        <polyline key={`h${i}`} points={pts(l)} fill="none" stroke={light ? "#C9D5DF" : "#19232D"} strokeOpacity={0.7} strokeWidth={0.8} strokeLinecap="round" />
      ))}
      <circle cx={led[0]} cy={led[1]} r={0.9} fill="#76C442" />
    </svg>
  );
}

"use client";

import { useId, useMemo, useState } from "react";

/**
 * Interactive, ILLUSTRATIVE load curve. A synthetic 24-hour commercial
 * profile is shaved above a threshold and the battery recharges overnight.
 */
const BASE = [42, 40, 38, 37, 38, 44, 58, 72, 84, 90, 94, 96, 92, 95, 98, 97, 93, 88, 86, 80, 70, 60, 52, 46];

export default function LoadCurve({ dark = false }: { dark?: boolean }) {
  const [battery, setBattery] = useState(18); // % of peak
  const id = useId();
  const { shaved, threshold, energyOut, energyIn } = useMemo(() => {
    const peak = Math.max(...BASE);
    const threshold = peak - battery;
    const shaved = BASE.map((v) => Math.min(v, threshold));
    const out = BASE.reduce((a, v) => a + Math.max(0, v - threshold), 0);
    // recharge in lowest hours (00–05) at equal rate
    const nightIdx = [0, 1, 2, 3, 4, 5];
    const per = out / 0.9 / nightIdx.length; // includes illustrative losses
    nightIdx.forEach((h) => (shaved[h] = BASE[h] + per));
    return { shaved, threshold, energyOut: out, energyIn: out / 0.9 };
  }, [battery]);

  const W = 720, H = 300, px = (h: number) => 40 + (h / 23) * (W - 60), py = (v: number) => H - 30 - (v / 110) * (H - 50);
  const line = (arr: number[]) => arr.map((v, h) => `${h ? "L" : "M"}${px(h).toFixed(1)},${py(v).toFixed(1)}`).join(" ");
  const area = (top: number[], bottom: number[]) => `${line(top)} ${bottom.map((v, h) => `L${px(23 - h).toFixed(1)},${py(bottom[23 - h]).toFixed(1)}`).join(" ")} Z`;
  const fg = dark ? "#F5F8FA" : "#19232D";
  const peakCut = Math.round(battery / Math.max(...BASE) * 100);

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-labelledby={`${id}-t`}>
        <title id={`${id}-t`}>Illustrative 24-hour load curve showing peak shaving with battery storage</title>
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={40} x2={W - 20} y1={py(v)} y2={py(v)} stroke={fg} strokeOpacity={0.08} />
          </g>
        ))}
        {[0, 6, 12, 18, 23].map((h) => (
          <text key={h} x={px(h)} y={H - 8} textAnchor="middle" fontSize="11" fill={fg} opacity={0.5} fontFamily="IBM Plex Mono">{String(h).padStart(2, "0")}:00</text>
        ))}
        <path d={area(BASE, BASE.map((v, h) => Math.min(v, shaved[h])))} fill="#2B8BC0" opacity={0.35} />
        <path d={area(shaved.map((v, h) => Math.max(v, BASE[h])), BASE)} fill="#76C442" opacity={0.28} />
        <path d={line(BASE)} fill="none" stroke={fg} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="4 4" />
        <path d={line(shaved)} fill="none" stroke="#76C442" strokeWidth={2.5} style={{ transition: "d 0.4s" }} />
        <line x1={40} x2={W - 20} y1={py(threshold)} y2={py(threshold)} stroke="#2B8BC0" strokeDasharray="2 4" />
        <text x={W - 22} y={py(threshold) - 6} textAnchor="end" fontSize="11" fill="#2B8BC0" fontFamily="IBM Plex Mono">Grid import limit</text>
      </svg>
      <div className={`mt-6 grid gap-6 border-t pt-6 sm:grid-cols-[1.4fr_1fr_1fr] ${dark ? "border-white/10" : "border-graphite/10"}`}>
        <label className="block">
          <span className={`font-mono text-[11px] uppercase tracking-[0.16em] ${dark ? "text-ice/55" : "text-graphite-500"}`}>Battery dispatch (illustrative)</span>
          <input type="range" min={0} max={40} value={battery} onChange={(e) => setBattery(Number(e.target.value))} className="mt-3 w-full accent-[#76C442]" aria-valuetext={`Peak reduced by ${peakCut} percent`} />
        </label>
        <div>
          <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${dark ? "text-ice/55" : "text-graphite-500"}`}>Peak reduction</p>
          <p className="mt-1 font-display text-[32px] tabular-nums tracking-[-0.02em]">{peakCut}%</p>
        </div>
        <div>
          <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${dark ? "text-ice/55" : "text-graphite-500"}`}>Energy shifted</p>
          <p className="mt-1 font-display text-[32px] tabular-nums tracking-[-0.02em]">{Math.round(energyOut)}<span className="text-[15px] opacity-50"> units</span></p>
        </div>
      </div>
      <div className={`mt-5 flex flex-wrap gap-5 text-[12px] ${dark ? "text-ice/55" : "text-graphite-500"}`}>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-[#2B8BC0]/60" /> Discharged to cut peak</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-volt/60" /> Recharged off-peak (~{Math.round(energyIn)} units incl. losses)</span>
        <span>Synthetic profile · illustrative only</span>
      </div>
    </div>
  );
}

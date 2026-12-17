"use client";

import { useEffect, useRef, useState } from "react";
import { Mode, targetMetrics } from "@/components/three/sim";

type Shown = { solar: number; wind: number; grid: number; demand: number; battery: number; soc: number };

/** Animated, explicitly SIMULATED metrics. Never represents real telemetry. */
export default function SimMetrics({ mode, night }: { mode: Mode; night: boolean }) {
  const [v, setV] = useState<Shown>({ ...targetMetrics(mode, night), soc: 46 });
  const target = useRef(targetMetrics(mode, night));
  target.current = targetMetrics(mode, night);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      acc += dt;
      if (acc > 0.08) {
        const k = Math.min(1, acc * 3);
        acc = 0;
        setV((s) => {
          const t = target.current;
          const lerp = (a: number, b: number) => a + (b - a) * k;
          const battery = lerp(s.battery, t.battery);
          let soc = s.soc + (battery / 700) * 0.9 * 0.08 * 1.6;
          soc = Math.max(12, Math.min(96, soc));
          return { solar: lerp(s.solar, t.solar), wind: lerp(s.wind, t.wind), grid: lerp(s.grid, t.grid), demand: lerp(s.demand, t.demand), battery, soc };
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const status = Math.abs(v.battery) < 15 ? "Standby" : v.battery > 0 ? (v.soc >= 95.5 ? "Full · standby" : "Charging") : v.soc <= 12.5 ? "Reserve limit" : "Discharging";
  const outage = mode === "backup";

  return (
    <div className="bg-navy/95 p-5 text-ice shadow-2xl backdrop-blur">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ice/55">System overview</p>
        <span className="border border-volt/50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-volt">Simulated</span>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <div>
          <p className="text-[11px] text-ice/55">Battery state of charge</p>
          <p className="font-display text-[44px] leading-none tracking-[-0.03em] tabular-nums">
            {v.soc.toFixed(0)}
            <span className="text-[20px] text-ice/50">%</span>
          </p>
        </div>
        <p className={`mb-1 font-mono text-[11px] uppercase tracking-[0.12em] ${v.battery >= 0 ? "text-volt" : "text-energy-300"}`}>{status}</p>
      </div>
      <div className="mt-3 h-1.5 w-full bg-white/10" role="meter" aria-valuenow={Math.round(v.soc)} aria-valuemin={0} aria-valuemax={100} aria-label="Simulated state of charge">
        <div className="h-full bg-volt transition-[width] duration-300" style={{ width: `${v.soc}%` }} />
      </div>

      <dl className="mt-5 divide-y divide-white/10 font-mono text-[12px]">
        <Row label="Solar generation" value={v.solar} />
        <Row label="Wind generation" value={v.wind} />
        <Row label="Grid contribution" value={v.grid} note={outage ? "Outage" : undefined} />
        <Row label="Site demand" value={v.demand} note={outage ? "Critical" : undefined} />
        <Row label={v.battery >= 0 ? "Battery charging" : "Battery discharging"} value={Math.abs(v.battery)} accent />
      </dl>
      <p className="mt-4 text-[10px] leading-snug text-ice/40">Illustrative values for explanation only. Not live data from any installation.</p>
    </div>
  );
}

function Row({ label, value, note, accent }: { label: string; value: number; note?: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2">
      <dt className="text-ice/60">{label}</dt>
      <dd className={`tabular-nums ${accent ? "text-volt" : ""}`}>
        {note ? <span className="mr-2 text-[10px] uppercase text-[#E8857C]">{note}</span> : null}
        {Math.round(value).toLocaleString("en-IN")} <span className="text-ice/40">kW</span>
      </dd>
    </div>
  );
}

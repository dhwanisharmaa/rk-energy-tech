/**
 * Illustrative energy-flow model for the ecosystem visualisation.
 * Every number here is SIMULATED for explanation only. It does not
 * represent any real installation, product performance or telemetry.
 */
export type Mode = "solar" | "peak" | "backup";
export type EdgeId = "solar-sub" | "wind-sub" | "grid-sub" | "sub-pcs" | "pcs-bess" | "sub-com" | "sub-ind";
export type Flow = { dir: 1 | -1 | 0; strength: number };

export const MODES: { id: Mode; label: string; short: string; day: string; night: string }[] = [
  {
    id: "solar",
    label: "Solar Charging",
    short: "Charge",
    day: "Solar and wind supply the site. Surplus generation flows into the battery system and state of charge rises.",
    night: "With no solar output, wind and low-cost off-peak grid energy supply the site and recharge the battery.",
  },
  {
    id: "peak",
    label: "Peak Demand",
    short: "Discharge",
    day: "Demand spikes. Stored energy flows from the BESS to commercial and industrial loads, so less is drawn from the grid.",
    night: "During the evening peak, the battery discharges the energy it stored earlier, reducing grid import.",
  },
  {
    id: "backup",
    label: "Backup Power",
    short: "Island",
    day: "A grid interruption is simulated. In an appropriately configured system, storage and on-site generation supply designated critical loads.",
    night: "Grid interruption at night. The battery carries designated critical loads until the grid returns.",
  },
];

export type Metrics = { solar: number; wind: number; grid: number; demand: number; battery: number };

export function targetMetrics(mode: Mode, night: boolean): Metrics {
  let solar = night ? 0 : 820;
  let wind = 380;
  let grid = 0;
  let demand = 0;
  if (mode === "solar") {
    grid = night ? 900 : 60;
    demand = night ? 700 : 900;
  } else if (mode === "peak") {
    grid = night ? 220 : 180;
    demand = night ? 1300 : 1900;
  } else {
    solar = night ? 0 : 640;
    wind = 300;
    grid = 0;
    demand = night ? 900 : 1340;
  }
  return { solar, wind, grid, demand, battery: solar + wind + grid - demand }; // +charge / −discharge
}

export function targetFlows(mode: Mode, night: boolean): Record<EdgeId, Flow> {
  const m = targetMetrics(mode, night);
  const n = (v: number, max = 1000) => Math.min(1, Math.abs(v) / max);
  const bessDir: 1 | -1 | 0 = m.battery > 0 ? 1 : m.battery < 0 ? -1 : 0;
  return {
    "solar-sub": { dir: m.solar > 0 ? 1 : 0, strength: n(m.solar) },
    "wind-sub": { dir: 1, strength: Math.max(0.35, n(m.wind)) },
    "grid-sub": { dir: m.grid > 0 ? 1 : 0, strength: m.grid > 0 ? Math.max(0.18, n(m.grid)) : 0 },
    "sub-pcs": { dir: bessDir, strength: Math.max(0.3, n(m.battery, 700)) },
    "pcs-bess": { dir: bessDir, strength: Math.max(0.3, n(m.battery, 700)) },
    "sub-com": { dir: 1, strength: mode === "backup" ? 0.85 : Math.max(0.35, n(m.demand * 0.45)) },
    "sub-ind": { dir: 1, strength: mode === "backup" ? 0.3 : Math.max(0.35, n(m.demand * 0.6)) },
  };
}

export const HOTSPOTS = [
  { id: "solar", label: "Solar PV array", body: "Photovoltaic generation. Output follows sunlight and drops to zero at night — the core reason storage adds value." },
  { id: "wind", label: "Wind turbines", body: "Wind generation varies with weather rather than demand, often peaking at night." },
  { id: "bess", label: "Battery energy storage", body: "Liquid-cooled LFP storage absorbs surplus energy and releases it on demand. Shown here as containerised systems." },
  { id: "pcs", label: "Power conversion system", body: "Converts between the battery's DC and the site's AC network, controlling the direction and rate of power flow." },
  { id: "sub", label: "Electrical substation", body: "Steps voltage up or down and connects generation, storage, loads and the utility grid." },
  { id: "grid", label: "Utility grid", body: "The transmission network. Storage can reduce peak import and keep critical loads running during an interruption." },
  { id: "com", label: "Commercial buildings", body: "Offices and campuses with daytime peaks and time-of-day tariffs. Includes cabinet-scale storage on site." },
  { id: "ind", label: "Industrial facility", body: "Large, spiky process loads where demand charges and power quality matter." },
] as const;

export type HotspotId = (typeof HOTSPOTS)[number]["id"];

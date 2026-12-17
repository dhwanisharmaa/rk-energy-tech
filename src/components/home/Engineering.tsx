"use client";

import { useState } from "react";

/**
 * Conceptual cabinet illustration. It explains subsystems by function and does
 * NOT depict the actual internal layout of any specific product.
 */
export const TOPICS = [
  {
    id: "lfp",
    title: "Lithium iron phosphate chemistry",
    body: "LFP cells offer strong thermal stability and long cycle life, and contain no cobalt or nickel. All systems in the RK portfolio use LFP.",
    region: { x: 70, y: 110, w: 260, h: 330 },
  },
  {
    id: "cooling",
    title: "Intelligent liquid cooling",
    body: "Coolant flows through cold plates beneath the modules and returns through a chiller unit, holding cells within a narrow temperature band.",
    region: { x: 340, y: 110, w: 90, h: 330 },
  },
  {
    id: "bms",
    title: "Battery management system",
    body: "A BMS supervises cell voltages, currents and temperatures, balances cells and acts to keep the system within its safe operating limits.",
    region: { x: 70, y: 40, w: 170, h: 56 },
  },
  {
    id: "thermal",
    title: "Thermal management",
    body: "Temperature sensing across modules feeds the cooling control loop. Uniform temperatures support efficiency, safety margins and capacity retention.",
    region: { x: 70, y: 110, w: 360, h: 330 },
  },
  {
    id: "protection",
    title: "Electrical protection",
    body: "DC protection and isolation devices disconnect the battery circuit in fault conditions. Exact configuration is defined in each product datasheet.",
    region: { x: 250, y: 40, w: 180, h: 56 },
  },
  {
    id: "fire",
    title: "Fire detection & protection",
    body: "Detection and suppression provisions are integrated at enclosure level. Refer to the official datasheet for the specific detection and suppression method.",
    region: { x: 70, y: 16, w: 360, h: 18 },
  },
  {
    id: "comms",
    title: "Communication & monitoring",
    body: "System data is made available to site controllers and energy management systems for monitoring and dispatch.",
    region: { x: 340, y: 452, w: 90, h: 28 },
  },
  {
    id: "scale",
    title: "Scalable architecture",
    body: "From a 261 kWh cabinet to a 5.015 MWh container, the same building blocks scale to the needs of the site.",
    region: { x: 20, y: 6, w: 460, h: 488 },
  },
] as const;

type TopicId = (typeof TOPICS)[number]["id"];

export function CabinetDiagram({ active }: { active: TopicId }) {
  const r = TOPICS.find((t) => t.id === active)!.region;
  const modules = Array.from({ length: 8 }, (_, i) => i);
  const showHeat = active === "thermal" || active === "cooling";
  return (
    <svg viewBox="0 0 500 500" className="h-full w-full" role="img" aria-label="Conceptual battery cabinet illustration">
      <defs>
        <linearGradient id="heat" x1="0" x2="1">
          <stop offset="0" stopColor="#2B8BC0" />
          <stop offset="0.6" stopColor="#76C442" />
          <stop offset="1" stopColor="#F2C14E" />
        </linearGradient>
      </defs>
      {/* enclosure */}
      <rect x="40" y="10" width="420" height="480" fill="#0C2A44" stroke="#ffffff" strokeOpacity="0.2" />
      {/* fire detection strip */}
      <rect x="70" y="18" width="360" height="12" fill="#13324F" />
      {[100, 180, 260, 340, 410].map((x) => (
        <circle key={x} cx={x} cy={24} r="3.5" fill={active === "fire" ? "#E2574C" : "#ffffff44"} />
      ))}
      {/* BMS + protection */}
      <rect x="70" y="42" width="170" height="52" fill="#081D30" stroke="#ffffff22" />
      <text x="84" y="73" fill="#F5F8FA" opacity="0.7" fontSize="12" fontFamily="IBM Plex Mono">BMS</text>
      {[0, 1, 2, 3].map((k) => <rect key={k} x={160 + k * 18} y="62" width="10" height="12" fill={k === 1 ? "#76C442" : "#ffffff30"} />)}
      <rect x="250" y="42" width="180" height="52" fill="#081D30" stroke="#ffffff22" />
      <text x="264" y="73" fill="#F5F8FA" opacity="0.7" fontSize="12" fontFamily="IBM Plex Mono">DC PROTECTION</text>
      {/* modules */}
      {modules.map((m) => {
        const y = 112 + m * 41;
        return (
          <g key={m}>
            <rect x="70" y={y} width="260" height="34" fill="#16395A" stroke="#ffffff1f" />
            {Array.from({ length: 12 }, (_, c) => (
              <rect key={c} x={78 + c * 20.5} y={y + 5} width="16" height="24" rx="1.5" fill={active === "lfp" ? "#76C442" : "#24506F"} opacity={active === "lfp" ? 0.4 + ((c + m) % 4) * 0.12 : 1} />
            ))}
            {showHeat && <rect x="70" y={y + 31} width="260" height="3" fill="url(#heat)" opacity="0.85" />}
          </g>
        );
      })}
      {/* coolant loop */}
      <rect x="344" y="112" width="82" height="326" fill="#081D30" stroke="#ffffff22" />
      <text x="355" y="132" fill="#F5F8FA" opacity="0.6" fontSize="10" fontFamily="IBM Plex Mono">CHILLER</text>
      {[0, 1, 2].map((k) => <circle key={k} cx="385" cy={170 + k * 34} r="12" fill="none" stroke="#ffffff25" />)}
      <path id="loop" d="M 360 420 L 360 270 Q 360 255 345 255 L 70 255 L 50 255 L 50 438 L 345 438 Q 360 438 360 420" fill="none" stroke="#2B8BC0" strokeOpacity="0.35" strokeWidth="3" />
      <path d="M 360 420 L 360 270 Q 360 255 345 255 L 70 255 L 50 255 L 50 438 L 345 438 Q 360 438 360 420" fill="none" stroke={active === "cooling" || active === "thermal" ? "#5BAAD6" : "#2B8BC0"} strokeWidth="4" strokeLinecap="round" pathLength={200} className="energy-dash" style={{ strokeDasharray: "10 14", animationDuration: "6s" }} />
      {/* comms */}
      <rect x="344" y="452" width="82" height="26" fill="#081D30" stroke="#ffffff22" />
      <text x="356" y="469" fill="#F5F8FA" opacity="0.6" fontSize="10" fontFamily="IBM Plex Mono">COMMS</text>
      <circle cx="414" cy="465" r="3" fill="#76C442" />
      {/* electrical pathway */}
      <path d="M 200 112 L 200 94 M 300 94 L 300 104 L 200 104" stroke="#76C442" strokeWidth="2" fill="none" opacity={active === "protection" || active === "bms" ? 1 : 0.35} />
      {/* highlight */}
      <rect x={r.x - 4} y={r.y - 4} width={r.w + 8} height={r.h + 8} fill="none" stroke="#76C442" strokeWidth="1.5" strokeDasharray="4 4" style={{ transition: "all 0.6s cubic-bezier(0.16,1,0.3,1)" }} />
    </svg>
  );
}

export default function Engineering() {
  const [active, setActive] = useState<TopicId>("lfp");
  const t = TOPICS.find((x) => x.id === active)!;
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-ice lg:py-40" aria-labelledby="eng-title">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container-site relative">
        <p data-reveal className="eyebrow-dark">05 — Engineering intelligence</p>
        <h2 id="eng-title" data-reveal className="mt-6 max-w-[14ch] text-display-lg">
          Intelligence Behind Every <span className="text-volt">Watt.</span>
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <ul className="lg:col-span-5" role="tablist" aria-label="Technology topics" aria-orientation="vertical">
            {TOPICS.map((x, i) => (
              <li key={x.id}>
                <button
                  role="tab"
                  aria-selected={x.id === active}
                  onClick={() => setActive(x.id)}
                  onMouseEnter={() => setActive(x.id)}
                  onFocus={() => setActive(x.id)}
                  className="group flex w-full items-baseline gap-5 border-t border-white/10 py-4 text-left"
                >
                  <span className={`font-mono text-[11px] ${x.id === active ? "text-volt" : "text-ice/35"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={`font-display text-[19px] tracking-[-0.01em] transition-[opacity,transform] duration-500 ease-expo ${x.id === active ? "translate-x-1 opacity-100" : "opacity-50 group-hover:opacity-80"}`}>{x.title}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-7">
            <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end">
              <div className="relative aspect-square border border-white/10 bg-navy-950/40 p-4">
                <CabinetDiagram active={active} />
                <p className="absolute bottom-2 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-ice/35">Conceptual illustration — not an engineering drawing</p>
              </div>
              <div aria-live="polite">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-volt">{t.title}</p>
                <p className="mt-4 text-[16px] leading-relaxed text-ice/75">{t.body}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

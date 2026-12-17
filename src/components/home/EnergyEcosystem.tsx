"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Moon, Sun, X, Zap } from "lucide-react";
import { HOTSPOTS, HotspotId, MODES, Mode } from "@/components/three/sim";
import SimMetrics from "./SimMetrics";
import EcosystemFallback from "./EcosystemFallback";

gsap.registerPlugin(ScrollTrigger);

const EcosystemScene = dynamic(() => import("@/components/three/EcosystemScene"), {
  ssr: false,
  loading: () => <SceneLoading />,
});

function SceneLoading() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-graphite-500">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" /> Loading energy model
      </div>
    </div>
  );
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function EnergyEcosystem() {
  const section = useRef<HTMLElement>(null);
  const pinEl = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [mode, setMode] = useState<Mode>("solar");
  const [night, setNight] = useState(false);
  const [selected, setSelected] = useState<HotspotId | null>(null);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [inView, setInView] = useState(false);
  const [mounted3d, setMounted3d] = useState(false);
  const [reduced, setReduced] = useState(false);
  const stRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    setWebgl(hasWebGL());
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Lazy mount + pause when off-screen
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setMounted3d(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Desktop: pinned, scroll-driven sequence through the three modes
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      if (!pinEl.current) return;
      const st = ScrollTrigger.create({
        trigger: pinEl.current,
        start: "top top",
        end: "+=220%",
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          progress.current = self.progress;
          const idx = Math.min(2, Math.floor(self.progress * 3));
          setMode((m) => (m === MODES[idx].id ? m : MODES[idx].id));
        },
      });
      stRef.current = st;
      return () => {
        stRef.current = null;
        st.kill();
      };
    });
    return () => mm.revert();
  }, []);

  const chooseMode = useCallback((m: Mode) => {
    const st = stRef.current;
    if (st) {
      const idx = MODES.findIndex((x) => x.id === m);
      const y = st.start + (st.end - st.start) * ((idx + 0.5) / 3);
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y, { duration: 1.2 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    }
    setMode(m);
  }, []);

  const current = MODES.find((m) => m.id === mode)!;
  const sel = HOTSPOTS.find((h) => h.id === selected);
  const dark = night;

  return (
    <section ref={section} id="ecosystem" aria-labelledby="eco-title" className="relative">
      <div
        ref={pinEl}
        className={`relative flex min-h-[100svh] flex-col overflow-hidden transition-colors duration-1000 lg:h-[100svh] ${dark ? "bg-[#0A1B2B] text-ice" : "bg-[#DCE5EC] text-graphite"}`}
      >
        {/* Canvas */}
        <div className="relative order-2 h-[62svh] min-h-[380px] w-full lg:absolute lg:inset-0 lg:order-none lg:h-full">
          {webgl === false ? (
            <EcosystemFallback mode={mode} night={night} />
          ) : mounted3d && webgl ? (
            <EcosystemScene mode={mode} night={night} selected={selected} onSelect={setSelected} progress={progress} active={inView} reducedMotion={reduced} />
          ) : (
            <SceneLoading />
          )}
          {/* edge vignettes for legibility */}
          <div className={`pointer-events-none absolute inset-x-0 top-0 hidden h-48 lg:block ${dark ? "bg-gradient-to-b from-[#0A1B2B]" : "bg-gradient-to-b from-[#DCE5EC]"}`} />
          <div className={`pointer-events-none absolute inset-y-0 left-0 hidden w-[36%] lg:block ${dark ? "bg-gradient-to-r from-[#0A1B2B]/90" : "bg-gradient-to-r from-[#DCE5EC]/90"}`} />
        </div>

        {/* Copy + controls */}
        <div className="container-site relative z-20 order-1 pt-24 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:h-full lg:pb-10 lg:pt-[calc(var(--nav-h)+40px)]">
          <div className="flex h-full flex-col lg:max-w-[420px]">
            <p className={dark ? "eyebrow-dark" : "eyebrow"}>02 — Energy ecosystem</p>
            <h2 id="eco-title" className="mt-4 text-display-md">
              One system.
              <br />
              Every flow of energy.
            </h2>
            <p className={`mt-5 max-w-[38ch] text-[15px] leading-relaxed ${dark ? "text-ice/70" : "text-graphite-600"}`}>
              Follow how electricity moves between generation, storage, loads and the grid as operating conditions change.
            </p>

            <div className="pointer-events-auto mt-8" role="tablist" aria-label="Operating mode">
              {MODES.map((m, i) => {
                const on = m.id === mode;
                return (
                  <button
                    key={m.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => chooseMode(m.id)}
                    className={`group flex w-full items-start gap-4 border-t py-4 text-left transition-colors ${dark ? "border-white/12" : "border-graphite/12"}`}
                  >
                    <span className={`mt-1 font-mono text-[11px] ${on ? "text-volt" : dark ? "text-ice/40" : "text-graphite-400"}`}>0{i + 1}</span>
                    <span className="flex-1">
                      <span className={`flex items-center gap-2 font-display text-[20px] tracking-[-0.01em] transition-opacity ${on ? "opacity-100" : "opacity-55 group-hover:opacity-90"}`}>
                        {m.label}
                        {on && <Zap size={15} className="text-volt" fill="currentColor" />}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-700 ease-expo ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                      >
                        <span className={`overflow-hidden text-[14px] leading-relaxed ${dark ? "text-ice/70" : "text-graphite-600"}`}>
                          <span className="block pt-2">{night ? m.night : m.day}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pointer-events-auto mt-6 flex items-center gap-4 pb-6 lg:mt-auto lg:pb-0">
              <button
                type="button"
                onClick={() => setNight((n) => !n)}
                aria-pressed={night}
                className={`flex items-center gap-1 rounded-full border p-1 text-[12px] ${dark ? "border-white/20" : "border-graphite/20 bg-white/50"}`}
              >
                <span className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${!night ? "bg-navy text-ice" : "opacity-60"}`}>
                  <Sun size={13} /> Day
                </span>
                <span className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${night ? "bg-volt text-navy" : "opacity-60"}`}>
                  <Moon size={13} /> Night
                </span>
                <span className="sr-only">Toggle day or night</span>
              </button>
              <span className={`hidden font-mono text-[10px] uppercase tracking-[0.18em] lg:inline ${dark ? "text-ice/45" : "text-graphite-500"}`}>
                Scroll or select a mode
              </span>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="container-site relative z-20 order-3 py-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-10 lg:flex lg:justify-end lg:py-0">
          <div className="lg:pointer-events-auto lg:w-[290px]">
            <SimMetrics mode={mode} night={night} />
          </div>
        </div>

        {/* Hotspot detail */}
        <div
          className={`absolute bottom-6 right-5 z-30 w-[min(340px,calc(100%-2.5rem))] bg-navy p-5 text-ice shadow-2xl transition-[opacity,transform] duration-500 ease-expo sm:right-8 lg:bottom-auto lg:right-12 lg:top-[calc(var(--nav-h)+40px)] ${
            sel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
          }`}
          role="dialog"
          aria-live="polite"
          aria-label={sel?.label}
        >
          {sel && (
            <>
              <div className="flex items-start justify-between gap-4">
                <p className="font-display text-[18px]">{sel.label}</p>
                <button onClick={() => setSelected(null)} aria-label="Close details" className="-m-1 p-1 text-ice/60 hover:text-ice">
                  <X size={16} />
                </button>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-ice/70">{sel.body}</p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ice/40">Conceptual illustration</p>
            </>
          )}
        </div>

        {/* Mode progress (desktop) */}
        <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 lg:flex" aria-hidden>
          {MODES.map((m) => (
            <span key={m.id} className={`h-[3px] w-14 transition-colors duration-500 ${m.id === mode ? "bg-volt" : dark ? "bg-white/20" : "bg-graphite/20"}`} />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Current mode: {current.label}, {night ? "night" : "day"}.
        </p>
      </div>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

/**
 * Perspective energy lines drawn over the facility photograph.
 * Coordinates are in a 1600×900 viewBox matched to the image's
 * object-position. Adjust these once the final photo is in place so
 * the lines follow real cable trays / busbars in the image.
 */
const HERO_LINES = [
  "M -20 760 C 300 700, 520 640, 760 600",
  "M 1620 720 C 1320 670, 1080 630, 860 605",
  "M 760 600 C 790 560, 820 540, 860 520",
];

export default function Hero({ image }: { image: string | null }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    const reduce = document.documentElement.classList.contains("reduced-motion");
    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.from("[data-hero-line]", { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.12, delay: 0.15 });
      gsap.from("[data-hero-fade]", { opacity: 0, y: 18, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.55 });
      gsap.from("[data-hero-media]", { scale: 1.12, duration: 2.6, ease: "expo.out" });
      gsap.to("[data-hero-media]", { yPercent: 12, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-hero-copy]", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
    }, el);
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-navy text-ice" aria-label="Introduction">
      <div data-hero-media className="absolute inset-0 will-change-transform">
        {image ? (
          <>
            <Image src={image} alt="RK Energy Tech battery energy storage facility" fill priority sizes="100vw" className="object-cover object-[50%_60%]" />
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full mix-blend-screen" aria-hidden>
              {HERO_LINES.map((d, i) => (
                <g key={i}>
                  <path d={d} fill="none" stroke="#76C442" strokeOpacity="0.18" strokeWidth="1.5" />
                  <path d={d} fill="none" stroke="#B8F08F" strokeWidth="3" strokeLinecap="round" pathLength={200} className="energy-dash" style={{ animationDelay: `${i * -1.1}s` }} />
                </g>
              ))}
            </svg>
          </>
        ) : (
          <HeroScene active={active} />
        )}
      </div>

      {/* Legibility overlay: directional, not a flat tint */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/45 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy/70 to-transparent" />

      <div data-hero-copy className="container-site relative flex h-full flex-col justify-end pb-24 sm:pb-28 lg:pb-32">
        <p data-hero-fade className="eyebrow-dark mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-volt" /> Battery Energy Storage Systems
        </p>
        <h1 className="text-display-xl font-medium">
          <span className="block overflow-hidden pb-[0.06em]"><span data-hero-line className="block">Engineering Energy.</span></span>
          <span className="block overflow-hidden pb-[0.06em]"><span data-hero-line className="block text-ice/90">Empowering <span className="text-volt">Tomorrow.</span></span></span>
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p data-hero-fade className="max-w-[46ch] text-[17px] leading-relaxed text-ice/75 sm:text-[19px]">
            Advanced battery energy storage solutions designed for a smarter, more resilient energy future.
          </p>
          <div data-hero-fade className="flex flex-wrap gap-3">
            <MagneticButton href="/solutions/" className="btn btn-primary">
              Explore Our Solutions <ArrowRight size={16} />
            </MagneticButton>
            <Link href="/technology/" className="btn btn-ghost-light">
              Discover Our Technology <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {!image && (
        <p className="absolute bottom-6 right-5 font-mono text-[9px] uppercase tracking-[0.2em] text-ice/35 sm:right-8 lg:right-12">Conceptual visualisation</p>
      )}

      <a href="#ecosystem" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ice/60 hover:text-ice md:flex" aria-label="Scroll to the energy ecosystem">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-volt" style={{ animation: "scrollcue 2s cubic-bezier(0.65,0,0.35,1) infinite" }} />
        </span>
      </a>
    </section>
  );
}

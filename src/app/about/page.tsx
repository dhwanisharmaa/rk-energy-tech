import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SolutionArt from "@/components/ui/SolutionArt";
import { values } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.legalName} — focused on advanced battery energy storage and intelligent energy infrastructure.`,
  alternates: { canonical: "/about/" },
};

/*
 * DRAFT COPY: Vision, mission and values below are proposed marketing copy and
 * require company approval. Leadership, timeline, certifications and facility
 * sections are intentionally omitted until verified information is supplied.
 */
export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-[90svh] overflow-hidden bg-navy text-ice">
        <div data-parallax="12" className="absolute inset-0 opacity-70"><SolutionArt scene="renewable" className="h-full w-full" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/30" />
        <div className="container-site relative flex min-h-[90svh] flex-col justify-end pb-20 pt-40">
          <p data-reveal className="eyebrow-dark">About {site.shortName}</p>
          <h1 data-reveal className="mt-6 max-w-[15ch] text-display-xl">Energy, Engineered for Tomorrow.</h1>
          <p data-reveal className="mt-8 max-w-[52ch] text-[18px] leading-relaxed text-ice/70">
            {site.legalName} focuses on advanced battery energy storage and intelligent energy infrastructure for a more resilient, renewable-ready future.
          </p>
        </div>
      </section>

      <section className="bg-ice py-24 lg:py-36">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <p data-reveal className="eyebrow lg:col-span-3">Who we are</p>
          <div className="lg:col-span-8">
            <p data-reveal className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.25] tracking-[-0.02em]">
              We bring together energy storage technology, system integration and engineering discipline to help organisations store energy intelligently — and use it where and when it creates the most value.
            </p>
            <p data-reveal className="mt-8 max-w-prose text-[16px] leading-relaxed text-graphite-600">
              Our portfolio spans compact outdoor cabinets for commercial sites through to containerised multi-megawatt-hour systems for utility and renewable projects, all built on liquid-cooled lithium iron phosphate technology.
            </p>
          </div>
        </div>
      </section>

      <section id="vision" className="scroll-mt-24 bg-white py-24 lg:py-32">
        <div className="container-site grid gap-px bg-graphite/10 md:grid-cols-2">
          <div data-reveal className="bg-white p-8 lg:p-14">
            <p className="eyebrow">Our vision</p>
            <p className="mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-snug tracking-[-0.015em]">An energy system where clean power is available whenever it is needed.</p>
          </div>
          <div data-reveal data-delay="0.08" className="bg-white p-8 lg:p-14">
            <p className="eyebrow">Our mission</p>
            <p className="mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-snug tracking-[-0.015em]">To deliver safe, reliable and intelligent energy storage that makes infrastructure more resilient and renewable energy more useful.</p>
          </div>
        </div>
      </section>

      <section className="bg-navy py-24 text-ice lg:py-32">
        <div className="container-site">
          <p data-reveal className="eyebrow-dark">Core values</p>
          <ol className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v.title} data-reveal data-delay={String(i * 0.05)} className="flex min-h-[240px] flex-col bg-navy p-7">
                <span className="font-mono text-[11px] text-volt">0{i + 1}</span>
                <p className="mt-auto font-display text-[22px] tracking-[-0.015em]">{v.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-ice/60">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ice py-24 lg:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-3">
          {[
            { t: "Technology focus", d: "Liquid-cooled LFP storage, from 261 kWh cabinets to 5.015 MWh containers, integrated with power conversion and site controls.", href: "/technology/", l: "Our technology" },
            { t: "Commitment to safety", d: "Safety considered at every layer — cell chemistry, battery management, thermal design, electrical protection and fire detection.", href: "/technology/", l: "Safety architecture" },
            { t: "Sustainability approach", d: "Storage enables more renewable generation to be used locally and reduces curtailment, supporting a lower-carbon energy system.", href: "/solutions/renewable-energy-integration/", l: "Renewable integration" },
          ].map((b) => (
            <div key={b.t} data-reveal className="border-t border-graphite/15 pt-8">
              <p className="font-display text-[26px] tracking-[-0.02em]">{b.t}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-graphite-600">{b.d}</p>
              <Link href={b.href} className="mt-6 inline-flex items-center gap-1.5 text-[14px] text-navy link-underline">{b.l} <ArrowUpRight size={14} /></Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-site grid items-end gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Partnership opportunities</p>
            <h2 className="mt-5 text-display-md">Working with EPCs, developers and enterprises.</h2>
            <p className="mt-6 max-w-prose text-[16px] text-graphite-600">We welcome conversations with EPC contractors, renewable developers, industrial and commercial customers, infrastructure developers and prospective channel partners.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contact/?type=partnership" className="btn btn-dark">Partner with us <ArrowUpRight size={16} /></Link>
            <Link href="/contact/" className="btn btn-ghost-dark">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}

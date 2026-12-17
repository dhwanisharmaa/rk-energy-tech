import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Engineering from "@/components/home/Engineering";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Technology",
  description: "LFP chemistry, intelligent liquid cooling, battery management, protection and scalable architecture behind RK's energy storage systems.",
  alternates: { canonical: "/technology/" },
};

const PILLARS = [
  { t: "Cell chemistry", d: "Lithium iron phosphate (LFP) across the portfolio for thermal stability and long cycle life." },
  { t: "Thermal design", d: "Liquid cooling keeps cell temperatures uniform, supporting efficiency and capacity retention." },
  { t: "Controls", d: "Battery management supervises every cell and coordinates with site-level energy management." },
  { t: "Protection", d: "Electrical protection, fire detection and suppression integrated at enclosure level." },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero eyebrow="Technology" title="Precision at every layer of the system." intro="A battery energy storage system is far more than its cells. Performance, safety and longevity come from how chemistry, thermal management, controls and protection work together." />
      <section className="bg-ice py-24">
        <div className="container-site grid gap-px bg-graphite/10 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <div key={p.t} data-reveal data-delay={String(i * 0.05)} className="bg-ice p-8">
              <p className="font-mono text-[11px] text-volt-600">0{i + 1}</p>
              <p className="mt-6 font-display text-[22px] tracking-[-0.015em]">{p.t}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-graphite-600">{p.d}</p>
            </div>
          ))}
        </div>
      </section>
      <Engineering />
      <section className="bg-white py-24 lg:py-32">
        <div className="container-site">
          <p className="eyebrow">Scalable architecture</p>
          <h2 className="mt-5 max-w-[22ch] text-display-md">The same principles, from 261 kWh to 5.015 MWh.</h2>
          <div className="mt-14 space-y-4">
            {products.map((p) => {
              const pct = Math.max(5.2, (p.capacityKWh / 5015) * 100);
              return (
                <Link key={p.slug} href={`/products/${p.slug}/`} className="group grid items-center gap-4 md:grid-cols-[180px_1fr_160px]">
                  <span className="font-display text-[22px] tracking-[-0.02em]">{p.shortName}</span>
                  <span className="relative h-12 bg-ice">
                    <span data-reveal="fade" className="absolute inset-y-0 left-0 bg-navy transition-colors group-hover:bg-energy" style={{ width: `${pct}%` }} />
                    <span className="absolute inset-y-0 left-0 w-1 bg-volt" />
                  </span>
                  <span className="font-mono text-[12px] text-graphite-500">{p.specs.ratedEnergy} · {p.category}</span>
                </Link>
              );
            })}
          </div>
          <p className="mt-6 text-[12px] text-graphite-400">Bars drawn to scale by rated energy.</p>
          <Link href="/products/compare/" className="btn btn-dark mt-12">Compare all systems <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}

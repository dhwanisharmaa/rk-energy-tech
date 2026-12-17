import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SolutionArt from "@/components/ui/SolutionArt";
import { microgridPanel, solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Energy Storage Solutions",
  description: "Battery energy storage for commercial buildings, industrial facilities, utility-scale infrastructure and renewable energy integration.",
  alternates: { canonical: "/solutions/" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Solutions" title="Energy storage, applied." intro="How battery energy storage can address the energy challenges of different sectors. Illustrations are conceptual and do not depict completed RK projects." />
      <section className="bg-ice py-20 lg:py-28">
        <div className="container-site space-y-6">
          {solutions.map((s, i) => (
            <Link key={s.slug} href={`/solutions/${s.slug}/`} className={`group grid overflow-hidden bg-white md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                <div className="absolute inset-0 transition-transform duration-[1200ms] ease-expo group-hover:scale-105"><SolutionArt scene={s.scene} className="h-full w-full" /></div>
              </div>
              <div className="flex flex-col p-8 lg:p-14">
                <p className="eyebrow">{String(i + 1).padStart(2, "0")} — {s.eyebrow}</p>
                <h2 className="mt-5 text-display-sm">{s.title}</h2>
                <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-graphite-600">{s.challenge}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[14px] font-medium text-navy">Explore <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </div>
            </Link>
          ))}
          <div className="grid overflow-hidden bg-navy text-ice md:grid-cols-2">
            <div className="aspect-[16/10]"><SolutionArt scene="microgrid" className="h-full w-full" /></div>
            <div className="p-8 lg:p-14">
              <p className="eyebrow-dark">{microgridPanel.eyebrow}</p>
              <h2 className="mt-5 text-display-sm">{microgridPanel.title}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ice/70">{microgridPanel.challenge} {microgridPanel.approach}</p>
              <Link href="/contact/" className="mt-8 inline-flex items-center gap-2 text-[14px] text-volt">Discuss your requirements <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

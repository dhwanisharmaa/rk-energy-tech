import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SolutionArt from "@/components/ui/SolutionArt";

export default function CompanyIntro() {
  return (
    <section className="relative bg-ice py-28 lg:py-40" aria-labelledby="intro-title">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pr-10">
          <p data-reveal className="eyebrow">03 — Who we are</p>
          <h2 id="intro-title" data-reveal className="mt-6 text-display-lg">
            Building the Future of Intelligent Energy.
          </h2>
          <p data-reveal data-delay="0.1" className="mt-8 max-w-prose text-[18px] leading-relaxed text-graphite-600">
            RK Energy Tech India Private Limited focuses on advanced battery energy storage technology — liquid-cooled, lithium iron phosphate systems
            that help commercial, industrial and utility-scale users store energy intelligently and use it when it matters most.
          </p>
          <p data-reveal data-delay="0.15" className="mt-5 max-w-prose text-[16px] leading-relaxed text-graphite-500">
            From compact cabinets to containerised multi-megawatt-hour systems, our portfolio is built around one idea: energy infrastructure should be
            resilient, efficient and ready for a renewable future.
          </p>
          <ul data-reveal data-delay="0.2" className="mt-12 border-t border-graphite/10">
            {[
              { label: "About RK Energy Tech", href: "/about/" },
              { label: "Our Vision", href: "/about/#vision" },
              { label: "Our Technology", href: "/technology/" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex items-center justify-between border-b border-graphite/10 py-5 font-display text-[20px] tracking-[-0.01em] transition-colors hover:text-energy">
                  {l.label}
                  <ArrowUpRight size={20} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-6">
          <div data-reveal="fade" className="relative aspect-[4/5] overflow-hidden bg-navy lg:sticky lg:top-28">
            <div data-parallax="10" className="absolute inset-[-6%]">
              <SolutionArt scene="utility" className="h-full w-full" />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-navy to-transparent p-6 pt-24 text-ice">
              <p className="max-w-[26ch] font-display text-[20px] leading-snug">Storage that sits at the centre of the energy system.</p>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ice/40">Illustration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

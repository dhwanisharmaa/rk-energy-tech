import { ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-32 text-ice lg:py-48" aria-labelledby="cta-title">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1600 700" preserveAspectRatio="none" aria-hidden>
        {[0, 1, 2, 3, 4].map((k) => {
          const d = `M -50 ${420 + k * 40} C 400 ${380 + k * 30}, 900 ${560 - k * 50}, 1650 ${300 + k * 45}`;
          return (
            <g key={k}>
              <path d={d} fill="none" stroke="#ffffff" strokeOpacity="0.06" />
              <path d={d} fill="none" stroke="#76C442" strokeWidth="2" strokeLinecap="round" pathLength={200} className="energy-dash" style={{ animationDuration: `${5 + k}s`, animationDelay: `${-k * 0.8}s`, opacity: 0.6 }} />
            </g>
          );
        })}
      </svg>
      <div className="container-site relative">
        <p data-reveal className="eyebrow-dark">10 — Start a conversation</p>
        <h2 id="cta-title" data-reveal className="mt-8 max-w-[14ch] text-display-xl">
          The Future of Energy Starts <span className="text-volt">Here.</span>
        </h2>
        <div data-reveal className="mt-12 flex flex-wrap items-center gap-6">
          <MagneticButton href="/contact/" className="btn btn-primary !px-8 !py-5 text-[15px]">
            Discuss Your Energy Requirements <ArrowUpRight size={18} />
          </MagneticButton>
          <p className="max-w-[34ch] text-[14px] text-ice/55">Tell us about your site, load profile and objectives. We&apos;ll help you scope the right system.</p>
        </div>
      </div>
    </section>
  );
}

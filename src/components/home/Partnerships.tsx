import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const AUDIENCES = ["EPC contractors", "Renewable energy developers", "Industrial customers", "Commercial enterprises", "Infrastructure developers", "Channel partners"];

export default function Partnerships() {
  return (
    <section className="bg-white py-28 lg:py-36" aria-labelledby="partner-title">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p data-reveal className="eyebrow">09 — Partnerships</p>
          <h2 id="partner-title" data-reveal className="mt-6 text-display-md">Let&apos;s build energy infrastructure together.</h2>
          <p data-reveal className="mt-6 max-w-prose text-[16px] leading-relaxed text-graphite-600">
            We work with organisations that design, build, own and operate energy assets. If you are planning a project or exploring a partnership,
            we would like to hear from you.
          </p>
          <Link data-reveal href="/contact/?type=partnership" className="btn btn-dark mt-10">
            Start a business enquiry <ArrowUpRight size={16} />
          </Link>
        </div>
        <ul className="grid self-end sm:grid-cols-2 lg:col-span-7">
          {AUDIENCES.map((a, i) => (
            <li key={a} data-reveal data-delay={String(i * 0.05)} className="group flex items-center justify-between border-t border-graphite/10 py-6 sm:odd:mr-6">
              <span className="font-display text-[21px] tracking-[-0.015em]">{a}</span>
              <span className="font-mono text-[11px] text-graphite-400 transition-colors group-hover:text-volt-600">0{i + 1}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

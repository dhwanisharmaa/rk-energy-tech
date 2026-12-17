import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", robots: { index: true }, alternates: { canonical: "/terms/" } };

/* DRAFT — this page must be replaced with text reviewed by the company's legal advisers before launch. */
export default function Page() {
  return (
    <article className="bg-ice pb-28 pt-[calc(var(--nav-h)+80px)]">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-5 text-display-lg">Terms of Use</h1>
        <div className="mt-10 border border-[#E2B04A]/40 bg-[#FFF7E6] p-5 text-[14px] text-[#6B4E0E]">
          Draft placeholder. The final terms of use for {site.legalName} is pending legal review and will be published here.
        </div>
        <div className="mt-10 space-y-5 text-[16px] leading-relaxed text-graphite-600">
          <p>The content of this website is provided for general information. Product specifications are taken from manufacturer datasheets and may change; the official datasheet prevails in the event of any difference.</p><p>Interactive simulations and load-curve demonstrations are illustrative only and do not constitute a performance guarantee or a quotation.</p>
        </div>
      </div>
    </article>
  );
}

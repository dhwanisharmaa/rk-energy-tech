import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", robots: { index: true }, alternates: { canonical: "/privacy/" } };

/* DRAFT — this page must be replaced with text reviewed by the company's legal advisers before launch. */
export default function Page() {
  return (
    <article className="bg-ice pb-28 pt-[calc(var(--nav-h)+80px)]">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-5 text-display-lg">Privacy Policy</h1>
        <div className="mt-10 border border-[#E2B04A]/40 bg-[#FFF7E6] p-5 text-[14px] text-[#6B4E0E]">
          Draft placeholder. The final privacy policy for {site.legalName} is pending legal review and will be published here.
        </div>
        <div className="mt-10 space-y-5 text-[16px] leading-relaxed text-graphite-600">
          <p>This website collects the information you choose to submit through enquiry forms (such as your name, company, email address, phone number and message) for the purpose of responding to your enquiry.</p><p>Details of data retention, processing partners, your rights and how to contact us about your data will be set out in the final policy.</p>
        </div>
      </div>
    </article>
  );
}

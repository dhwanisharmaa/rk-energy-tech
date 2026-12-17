import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us", description: "Request a quote or discuss your energy storage requirements with RK Energy Tech.", alternates: { canonical: "/contact/" } };

export default function ContactPage() {
  const c = site.contact;
  return (
    <section className="bg-ice pb-28 pt-[calc(var(--nav-h)+80px)]">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Contact us</p>
          <h1 className="mt-6 text-display-lg">Discuss your energy requirements.</h1>
          <p className="mt-8 max-w-[44ch] text-[17px] leading-relaxed text-graphite-600">Tell us about your site, your load profile and what you want to achieve. Our team will help you scope the right system.</p>
          <dl className="mt-12 space-y-6 border-t border-graphite/10 pt-8 text-[15px]">
            <div><dt className="eyebrow">Company</dt><dd className="mt-1">{site.legalName}</dd></div>
            {c.email && <div><dt className="eyebrow">Email</dt><dd className="mt-1"><a className="link-underline" href={`mailto:${c.email}`}>{c.email}</a></dd></div>}
            {c.phone && <div><dt className="eyebrow">Phone</dt><dd className="mt-1"><a className="link-underline" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></dd></div>}
            {c.address && <div><dt className="eyebrow">Office</dt><dd className="mt-1 whitespace-pre-line">{c.address}</dd></div>}
          </dl>
        </div>
        <div className="bg-white p-6 sm:p-10 lg:col-span-7">
          <Suspense fallback={<p className="text-graphite-500">Loading form…</p>}>
            <EnquiryForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { products } from "@/lib/products";
import { solutions } from "@/lib/content";
import Logo from "./Logo";

export default function Footer() {
  const { contact, social } = site;
  const socials = Object.entries(social).filter(([, v]) => !!v) as [string, string][];
  return (
    <footer className="relative bg-navy-950 text-ice">
      <div className="container-site grid gap-12 py-20 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-6 text-[14px] leading-relaxed text-ice/60">{site.legalName}. Advanced energy storage and intelligent energy infrastructure.</p>
          <dl className="mt-8 space-y-3 text-[14px]">
            {contact.email ? (
              <div><dt className="eyebrow-dark">Email</dt><dd><a className="link-underline" href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            ) : null}
            {contact.phone ? (
              <div><dt className="eyebrow-dark">Phone</dt><dd><a className="link-underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></dd></div>
            ) : null}
            {contact.address ? (
              <div><dt className="eyebrow-dark">Office</dt><dd className="text-ice/75">{contact.address}</dd></div>
            ) : null}
            {!contact.email && !contact.phone && !contact.address ? (
              <div>
                <dt className="eyebrow-dark">Contact</dt>
                <dd><Link href="/contact/" className="inline-flex items-center gap-1.5 text-volt hover:underline">Send an enquiry <ArrowUpRight size={14} /></Link></dd>
              </div>
            ) : null}
          </dl>
        </div>

        <FooterCol title="Products" links={[...products.map((p) => ({ label: `${p.shortName} ${p.category}`, href: `/products/${p.slug}/` })), { label: "Compare products", href: "/products/compare/" }]} />
        <FooterCol title="Solutions" links={solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}/` }))} />
        <FooterCol
          title="Company"
          links={[
            { label: "About us", href: "/about/" },
            { label: "Technology", href: "/technology/" },
            { label: "Datasheets", href: "/resources/datasheets/" },
            { label: "FAQ", href: "/resources/faq/" },
            { label: "Insights", href: "/resources/insights/" },
            { label: "Contact", href: "/contact/" },
          ]}
        />
      </div>
      <div className="rule-dark" />
      <div className="container-site flex flex-col gap-4 py-7 text-[12px] text-ice/45 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}.{contact.cin ? ` CIN ${contact.cin}.` : ""}
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <Link href="/privacy/" className="hover:text-ice">Privacy policy</Link>
          <Link href="/terms/" className="hover:text-ice">Terms of use</Link>
          {socials.map(([k, v]) => (
            <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-ice">{k}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="eyebrow-dark">{title}</p>
      <ul className="mt-5 space-y-3 text-[14px]">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="text-ice/75 transition-colors hover:text-volt">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

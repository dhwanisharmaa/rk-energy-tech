/**
 * SITE CONFIGURATION
 * ------------------------------------------------------------------
 * Every company fact shown on the website comes from this file.
 * Fields set to `null` are NOT yet verified and are hidden (or shown
 * as "To be confirmed") everywhere in the UI. Fill them in once the
 * company has approved the information. Never guess these values.
 */
export const site = {
  legalName: "RK Energy Tech India Private Limited",
  shortName: "RK Energy Tech",
  tagline: "Engineering Energy. Empowering Tomorrow.",
  description:
    "Advanced battery energy storage solutions designed for a smarter, more resilient energy future.",

  /** Public production URL — used for canonical links, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",

  /* ---- Contact details: REQUIRED BEFORE LAUNCH (leave null until verified) ---- */
  contact: {
    email: null as string | null, // e.g. "sales@yourdomain.in"
    phone: null as string | null, // e.g. "+91 00000 00000"
    address: null as string | null, // registered / corporate office address
    cin: null as string | null, // Corporate Identification Number
    gstin: null as string | null,
  },

  /* ---- Social links: only add the ones the company actually operates ---- */
  social: {
    linkedin: null as string | null,
    youtube: null as string | null,
    x: null as string | null,
  },

  /**
   * Relationship to the product manufacturer. The supplied datasheets are
   * TRUNHEN-branded. Keep this neutral until the commercial relationship
   * (OEM / distributor / partner) has been formally confirmed.
   */
  manufacturerNote:
    "Product specifications are taken from the manufacturer datasheets for the listed models. Contact RK Energy Tech for availability and project-specific configuration.",

  /**
   * Enquiry endpoint. When null, forms validate locally and clearly tell the
   * visitor that online submission is not yet connected. Set to an HTTPS
   * endpoint (or a Next.js route handler) that accepts JSON POSTs.
   */
  enquiryEndpoint: (process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? null) as string | null,
} as const;

export type NavItem = { label: string; href: string; children?: { label: string; href: string; meta?: string }[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  {
    label: "Products",
    href: "/products/",
    children: [
      { label: "261 kWh Energy Storage System", href: "/products/261-kwh-energy-storage-system/", meta: "125 kW · Cabinet" },
      { label: "522 kWh Energy Storage System", href: "/products/522-kwh-energy-storage-system/", meta: "250 kW · Cabinet" },
      { label: "5 MWh Energy Storage System", href: "/products/5-mwh-energy-storage-system/", meta: "20HC · Container" },
      { label: "Compare Products", href: "/products/compare/" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions/",
    children: [
      { label: "Commercial Energy Storage", href: "/solutions/commercial-energy-storage/" },
      { label: "Industrial Energy Storage", href: "/solutions/industrial-energy-storage/" },
      { label: "Utility-Scale Energy Storage", href: "/solutions/utility-scale-energy-storage/" },
      { label: "Renewable Energy Integration", href: "/solutions/renewable-energy-integration/" },
    ],
  },
  { label: "Technology", href: "/technology/" },
  {
    label: "Resources",
    href: "/resources/",
    children: [
      { label: "Product Datasheets", href: "/resources/datasheets/" },
      { label: "Frequently Asked Questions", href: "/resources/faq/" },
      { label: "Energy Storage Insights", href: "/resources/insights/" },
    ],
  },
  { label: "Contact Us", href: "/contact/" },
];

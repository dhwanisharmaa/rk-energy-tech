"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { site } from "@/lib/site";
import { products } from "@/lib/products";

type Fields = { name: string; company: string; email: string; phone: string; type: string; product: string; capacity: string; message: string; consent: boolean; website: string };
const EMPTY: Fields = { name: "", company: "", email: "", phone: "", type: "quote", product: "", capacity: "", message: "", consent: false, website: "" };

const TYPES = [
  { v: "quote", l: "Request a quote" },
  { v: "product", l: "Product information" },
  { v: "partnership", l: "Partnership / channel" },
  { v: "general", l: "General enquiry" },
];

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.phone && !/^[+()\d\s-]{7,20}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (f.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  if (!f.consent) e.consent = "Please confirm so we can respond to your enquiry.";
  return e;
}

export default function EnquiryForm({ defaultProduct, compact = false }: { defaultProduct?: string; compact?: boolean }) {
  const params = useSearchParams();
  const [f, setF] = useState<Fields>({ ...EMPTY, product: defaultProduct ?? "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "offline">("idle");

  useEffect(() => {
    const type = params.get("type");
    const product = params.get("product");
    setF((s) => ({
      ...s,
      type: type && TYPES.some((t) => t.v === type) ? type : s.type,
      product: product && products.some((p) => p.slug === product) ? product : s.product,
    }));
  }, [params]);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (f.website) return; // honeypot
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (!site.enquiryEndpoint) {
      setState("offline");
      return;
    }
    setState("sending");
    try {
      const { website: _hp, ...payload } = f;
      void _hp;
      const res = await fetch(site.enquiryEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, source: typeof window !== "undefined" ? window.location.pathname : "" }) });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      setF({ ...EMPTY, product: defaultProduct ?? "" });
    } catch {
      setState("error");
    }
  }

  const err = (k: keyof Fields) => (errors[k] ? <p id={`e-${k}`} className="mt-1.5 text-[12px] text-[#C0392B]">{errors[k]}</p> : null);
  const aria = (k: keyof Fields) => ({ id: `f-${k}`, "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      {!site.enquiryEndpoint && (
        <div className="flex gap-3 border border-[#E2B04A]/40 bg-[#FFF7E6] p-4 text-[13px] text-[#6B4E0E]" role="note">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <p>Online submission is not yet connected. You can complete the form to check your details, but it will not be sent until an enquiry service is configured.</p>
        </div>
      )}
      <div className={`grid gap-7 ${compact ? "" : "sm:grid-cols-2"}`}>
        <Field htmlFor="f-name" label="Full name *">{<input {...aria("name")} className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} />}{err("name")}</Field>
        <Field htmlFor="f-company" label="Company">{<input {...aria("company")} className="field" autoComplete="organization" value={f.company} onChange={(e) => set("company", e.target.value)} />}</Field>
        <Field htmlFor="f-email" label="Work email *">{<input {...aria("email")} type="email" className="field" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} />}{err("email")}</Field>
        <Field htmlFor="f-phone" label="Phone">{<input {...aria("phone")} type="tel" className="field" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} />}{err("phone")}</Field>
        <Field htmlFor="f-type" label="Enquiry type">
          <select {...aria("type")} className="field" value={f.type} onChange={(e) => set("type", e.target.value)}>
            {TYPES.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}
          </select>
        </Field>
        <Field htmlFor="f-product" label="Product of interest">
          <select {...aria("product")} className="field" value={f.product} onChange={(e) => set("product", e.target.value)}>
            <option value="">Not sure yet</option>
            {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </select>
        </Field>
        {!compact && (
          <Field htmlFor="f-capacity" label="Approximate capacity requirement" className="sm:col-span-2">
            <input {...aria("capacity")} className="field" placeholder="e.g. 500 kWh / 250 kW, or describe your load" value={f.capacity} onChange={(e) => set("capacity", e.target.value)} />
          </Field>
        )}
        <Field htmlFor="f-message" label="Message *" className={compact ? "" : "sm:col-span-2"}>
          <textarea {...aria("message")} rows={4} className="field resize-y" placeholder="Site, application and objectives" value={f.message} onChange={(e) => set("message", e.target.value)} />
          {err("message")}
        </Field>
      </div>
      <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={f.website} onChange={(e) => set("website", e.target.value)} name="website" />
      <label className="flex items-start gap-3 text-[13px] text-graphite-600">
        <input {...aria("consent")} type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#081D30]" />
        <span>I agree that RK Energy Tech may use these details to respond to my enquiry, as described in the <a href="/privacy/" className="underline">privacy policy</a>.</span>
      </label>
      {err("consent")}
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={state === "sending"} className="btn btn-dark disabled:opacity-60">
          {state === "sending" ? <Loader2 size={16} className="animate-spin" /> : null}
          {state === "sending" ? "Sending" : "Submit enquiry"} {state !== "sending" && <ArrowUpRight size={16} />}
        </button>
        <div aria-live="polite" className="text-[13px]">
          {state === "sent" && <p className="flex items-center gap-2 text-volt-600"><CheckCircle2 size={16} /> Thank you — your enquiry has been received.</p>}
          {state === "error" && <p className="text-[#C0392B]">We couldn&apos;t send your enquiry. Please try again later.</p>}
          {state === "offline" && <p className="text-[#8A6414]">Your details look complete, but online submission is not yet connected, so nothing has been sent.</p>}
        </div>
      </div>
    </form>
  );
}

function Field({ label, htmlFor, children, className = "" }: { label: string; htmlFor: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block font-mono text-[10px] uppercase tracking-[0.18em] text-graphite-500">{label}</label>
      {children}
    </div>
  );
}

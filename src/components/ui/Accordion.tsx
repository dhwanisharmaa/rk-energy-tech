"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <div className="border-t border-graphite/15">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={it.q} className="border-b border-graphite/15">
            <h3>
              <button
                type="button"
                id={`${base}-h${i}`}
                aria-expanded={on}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(1.1rem,1.6vw,1.4rem)] tracking-[-0.015em]"
              >
                {it.q}
                <Plus size={20} className={`shrink-0 transition-transform duration-500 ease-expo ${on ? "rotate-45 text-volt-600" : ""}`} />
              </button>
            </h3>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-h${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-expo ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="max-w-prose pb-7 text-[16px] leading-relaxed text-graphite-600">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

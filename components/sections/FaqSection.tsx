"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionLabel, SectionHeading } from "@/components/ui";
import { faqItems } from "@/lib/data";

function FaqItem({ q, a, idx }: { q: string; a: string; idx: number }) {
  const [open, setOpen] = useState(false);
  const id = `faq-answer-${idx}`;

  return (
    <div className="border-b border-slate-100">
      <button
        type="button"
        id={`faq-btn-${idx}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center justify-between py-4 text-left gap-4 group transition-colors"
      >
        <span className="text-sm font-medium text-slate-800 group-hover:text-indigo-600 transition-colors">{q}</span>
        <span className="flex-shrink-0 text-indigo-600 group-hover:scale-110 transition-transform">
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      <div
        id={id}
        role="region"
        aria-labelledby={`faq-btn-${idx}`}
        className={`overflow-hidden transition-all duration-200 ${
          open ? "max-h-96 pb-4" : "max-h-0"
        }`}
      >
        <p className="text-sm text-slate-500 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export function FaqSection() {
  return (
    <section className="bg-white py-16 sm:py-20" id="faq">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionLabel>Insights</SectionLabel>
        <SectionHeading className="mt-2">
          SEO in the age of AI search
        </SectionHeading>

        <div className="mt-8 max-w-2xl divide-y divide-slate-100 border-t border-slate-100">
          {faqItems.map((item, idx) => (
            <FaqItem key={idx} q={item.q} a={item.a} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

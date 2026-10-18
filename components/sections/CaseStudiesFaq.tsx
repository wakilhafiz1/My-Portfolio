"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SectionLabel, SectionHeading } from "@/components/ui";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How long does it typically take to see measurable results from a technical SEO sprint?",
    answer:
      "Initial indexation recoveries, canonical fixes, and crawl waste elimination typically register within 2 to 4 weeks in Google Search Console. Sustainable search impression expansion and double-digit organic click growth compound significantly between 60 to 90 days as search engines crawl and re-evaluate topical depth and entity relationships.",
  },
  {
    question: "Can you share specific competitor names or sensitive revenue figures from past clients?",
    answer:
      "We operate under strict client confidentiality and NDA agreements. While private domain URLs, client brand names, and financial data are strictly protected, all performance reports, percentage ranking jumps, and Google Search Console metric reports shared here represent 100% verified, authentic client campaign data.",
  },
  {
    question: "What level of internal engineering support is required for the technical implementations?",
    answer:
      "Very minimal. We provide turnkey, production-ready schema markups, robots.txt rules, redirect matrices, and clear developer-friendly briefs. Depending on access, we can implement changes directly into your CMS (WordPress, Webflow, custom Next.js/React setups) or work alongside your development team.",
  },
  {
    question: "How do you ensure search rankings translate into actual inquiries and conversions?",
    answer:
      "We eliminate low-intent vanity keywords. Every campaign maps queries based on intent tiers—capturing prospects actively searching for healthcare services, consultation, or commercial transactions, paired with conversion-optimized landing pages and fast mobile Core Web Vitals.",
  },
];

export function CaseStudiesFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mt-20 pt-12 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <SectionLabel>Common Inquiries</SectionLabel>
        <SectionHeading className="mt-2 text-2xl sm:text-3xl">
          Frequently Asked Questions on Case Studies &amp; KPIs
        </SectionHeading>
        <p className="mt-3 text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Realistic expectations, proof data verification, and technical sprint implementation details.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? "border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 shadow-sm"
                  : "border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 gap-4"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3">
                  <HelpCircle size={18} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>{faq.question}</span>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-indigo-600 dark:text-indigo-400" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100/80 dark:border-slate-800/80 mt-1">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

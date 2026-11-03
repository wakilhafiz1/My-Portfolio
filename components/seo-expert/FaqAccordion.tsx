"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { seoExpertFaqs } from "./faqData";

export { seoExpertFaqs } from "./faqData";
export type { FaqItem } from "./faqData";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3.5">
      {seoExpertFaqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-indigo-600/30 dark:border-indigo-500/40 bg-indigo-50/20 dark:bg-slate-800/60 shadow-sm"
                : "border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-300 dark:hover:border-slate-700"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer transition-colors"
              aria-expanded={isOpen}
            >
              <span className="flex items-center gap-3 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-400 text-xs font-black">
                  {idx + 1}
                </span>
                <span>{faq.question}</span>
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 transition-transform duration-200 ${
                  isOpen ? "rotate-180 bg-indigo-600 text-white dark:bg-indigo-600" : ""
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80">
                <p className="pl-10">{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

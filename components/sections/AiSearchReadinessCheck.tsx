"use client";

import { useState } from "react";
import Link from "next/link";

const CHECKLIST_ITEMS = [
  "The first 2 to 3 sentences answer the main question directly",
  "Headings are written as real questions people ask",
  "Key facts use short paragraphs, lists or tables",
  "The author is named, with relevant experience",
  "Facts have named sources and dates",
  "Suitable structured data (schema) is added",
  "Brand, people and product names are used consistently",
  "The page is crawlable, fast and mobile-friendly",
];

export function AiSearchReadinessCheck() {
  const [checked, setChecked] = useState<boolean[]>(new Array(CHECKLIST_ITEMS.length).fill(false));

  const toggle = (idx: number) => {
    setChecked((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const count = checked.filter(Boolean).length;
  const percentage = (count / CHECKLIST_ITEMS.length) * 100;

  const getFeedback = () => {
    if (count <= 3) {
      return "Early stage. Start with a clear direct answer and better headings.";
    }
    if (count <= 6) {
      return "Good base. A few improvements to structure and trust signals will help.";
    }
    return "Strong. This page is well prepared for AI search and classic SEO.";
  };

  return (
    <div className="rounded-2xl border border-[#E4E8F2] bg-white p-7 shadow-xs">
      <h3 className="text-xl font-bold text-slate-900">AI search readiness check</h3>
      <p className="mt-1 text-sm text-slate-500">
        Tick what is true for your page. Answer engines favour clear, trustworthy, well-structured content.
      </p>

      <div className="mt-6 divide-y divide-[#E4E8F2] border-t border-b border-[#E4E8F2]">
        {CHECKLIST_ITEMS.map((item, idx) => (
          <label
            key={idx}
            className="flex items-start gap-3 py-3 cursor-pointer select-none group"
          >
            <input
              type="checkbox"
              checked={checked[idx]}
              onChange={() => toggle(idx)}
              className="mt-1 h-4.5 w-4.5 rounded border-[#E4E8F2] text-indigo-600 focus:ring-indigo-600 cursor-pointer"
            />
            <span className="text-sm text-slate-700 group-hover:text-slate-900 leading-snug">
              {item}
            </span>
          </label>
        ))}
      </div>

      {/* Progress Bar & Feedback */}
      <div className="mt-6">
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={8}
          aria-valuenow={count}
          className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden"
        >
          <div
            className="h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="mt-3 text-sm font-bold text-slate-900">
          {count} of 8 checks passed
        </p>
        <p className="mt-1 text-sm text-slate-500">
          {getFeedback()}
        </p>

        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
          >
            Ask me to review your page
          </Link>
        </div>
      </div>
    </div>
  );
}

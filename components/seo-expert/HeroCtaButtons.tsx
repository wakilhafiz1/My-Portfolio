"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function HeroCtaButtons() {
  const [hoveredBtn, setHoveredBtn] = useState<"audit" | "case" | null>(null);
  const activeBtn = hoveredBtn || "audit";

  return (
    <div
      className="flex flex-wrap items-center gap-3.5 mb-6"
      onMouseLeave={() => setHoveredBtn(null)}
    >
      <a
        href="#audit-form"
        onMouseEnter={() => setHoveredBtn("audit")}
        className={`inline-flex items-center gap-2 rounded-full px-6 sm:px-7 py-3.5 text-sm sm:text-base font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
          activeBtn === "audit"
            ? "bg-slate-950 text-white shadow-md border border-slate-950 dark:bg-indigo-600 dark:border-indigo-600"
            : "border border-slate-200/90 bg-white text-slate-800 shadow-xs hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        } ${hoveredBtn === "audit" ? "-translate-y-0.5 shadow-lg" : "translate-y-0"}`}
      >
        <span>Get Free SEO Audit</span>
        <ArrowRight className="h-4 w-4" />
      </a>

      <a
        href="#case-studies"
        onMouseEnter={() => setHoveredBtn("case")}
        className={`inline-flex items-center gap-2 rounded-full px-6 sm:px-7 py-3.5 text-sm sm:text-base font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
          activeBtn === "case"
            ? "bg-slate-950 text-white shadow-md border border-slate-950 dark:bg-indigo-600 dark:border-indigo-600"
            : "border border-slate-200/90 bg-white text-slate-800 shadow-xs hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        } ${hoveredBtn === "case" ? "-translate-y-0.5 shadow-lg" : "translate-y-0"}`}
      >
        <span>View Case Studies</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

import { X, Check } from "lucide-react";

export function ComparisonTable() {
  const comparisons = [
    {
      feature: "Search Strategy Core",
      traditional: "Isolated meta-tag checklist and blind keyword stuffing",
      modern: "Engineered search visibility system with semantic entity optimization",
    },
    {
      feature: "Content Methodology",
      traditional: "Generic, thin 500-word articles created solely for search bots",
      modern: "In-depth topical clustering, search intent matching, and AEO answer blocks",
    },
    {
      feature: "Technical Approach",
      traditional: "Automated WordPress plugin installs with ignored Core Web Vitals",
      modern: "Deep crawl forensics, custom JSON-LD graphs, INP/LCP tuning, and indexation controls",
    },
    {
      feature: "Link Building",
      traditional: "Spammy PBNs, cheap directory links, and automated comment blasts",
      modern: "White-hat editorial outreach, contextual brand citations, and digital PR",
    },
    {
      feature: "AI & Generative Search",
      traditional: "Completely ignores AI search; loses traffic to AI Overviews & chatbots",
      modern: "Engineered for Google AI Overviews, ChatGPT Search, Perplexity & Claude citations",
    },
    {
      feature: "Communication & Reporting",
      traditional: "Automated monthly PDF dumps with vanity metrics (impressions with zero revenue)",
      modern: "Direct 1-on-1 strategist communication, GSC forensics, and tangible business ROI",
    },
  ];

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md shadow-slate-100/50 dark:shadow-none">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
            <th className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 w-1/4">
              Search Dimension
            </th>
            <th className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 w-3/8">
              <span className="flex items-center gap-1.5">
                <X className="h-4 w-4" />
                Traditional SEO Tactics
              </span>
            </th>
            <th className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 w-3/8 bg-indigo-50/50 dark:bg-indigo-950/30">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-500" />
                Wakil Hafiz’s Search System
              </span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-sm">
          {comparisons.map((row, idx) => (
            <tr
              key={idx}
              className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
            >
              <td className="py-4 px-5 sm:px-6 font-bold text-slate-900 dark:text-white">
                {row.feature}
              </td>
              <td className="py-4 px-5 sm:px-6 text-slate-600 dark:text-slate-400">
                <div className="flex items-start gap-2">
                  <X className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{row.traditional}</span>
                </div>
              </td>
              <td className="py-4 px-5 sm:px-6 text-slate-800 dark:text-slate-200 font-medium bg-indigo-50/30 dark:bg-indigo-950/20">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{row.modern}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

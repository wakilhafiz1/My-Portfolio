import {
  Search,
  Compass,
  KeyRound,
  Wrench,
  Link2,
  Bot,
  LineChart,
} from "lucide-react";

export function StrategyTimeline() {
  const steps = [
    {
      step: "01",
      title: "Complete Technical & Content Audit",
      description:
        "Forensic analysis of your website’s crawl architecture, indexation status, Core Web Vitals, canonical tags, existing rankings, and competitor backlink gaps.",
      deliverable: "30-Point Actionable Audit & Prioritized Sprint Roadmap",
      icon: Search,
    },
    {
      step: "02",
      title: "Custom High-ROI Search Blueprint",
      description:
        "Developing a bespoke visibility roadmap aligned with your business model—whether local lead generation, e-commerce transactions, or enterprise B2B pipelines.",
      deliverable: "Custom Search Architecture & Competitor Moat Plan",
      icon: Compass,
    },
    {
      step: "03",
      title: "Keyword & Search Intent Architecture",
      description:
        "Mapping high-intent commercial, transactional, and conversational AI search queries into structured topical clusters, preventing internal cannibalization.",
      deliverable: "Full Keyword Cluster Matrix & Content Silo Map",
      icon: KeyRound,
    },
    {
      step: "04",
      title: "Technical & On-Page Optimization",
      description:
        "Hands-on execution: resolving crawl budget waste, optimizing title tags, H1-H3 hierarchy, internal linking graphs, and implementing rich Schema.org JSON-LD.",
      deliverable: "Flawless Technical Health & Semantic Entity Optimization",
      icon: Wrench,
    },
    {
      step: "05",
      title: "Authority & Contextual Content Building",
      description:
        "Publishing authoritative, search-optimized content hubs and acquiring high-trust editorial backlinks from reputable niche publications.",
      deliverable: "Topical Authority Silos & White-Hat Digital PR Links",
      icon: Link2,
    },
    {
      step: "06",
      title: "AEO & Generative AI Search Optimization",
      description:
        "Structuring and formatting your core brand information so Google AI Overviews, ChatGPT Search, Perplexity, and Claude quote you as an authoritative reference.",
      deliverable: "Direct AI Overviews Citations & Answer Box Captures",
      icon: Bot,
    },
    {
      step: "07",
      title: "Tracking, Reporting & Compounding Growth",
      description:
        "Transparent bi-weekly and monthly Google Search Console and GA4 reporting, tracking keyword velocity, impression surges, and actual revenue attribution.",
      deliverable: "Live Dashboard & Ongoing Strategic Optimization",
      icon: LineChart,
    },
  ];

  return (
    <div className="space-y-6">
      {steps.map((item, idx) => {
        const IconComponent = item.icon;
        return (
          <div
            key={idx}
            className="group relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all duration-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 dark:bg-indigo-600 text-white font-extrabold text-sm">
                  {item.step}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-400 self-start sm:self-auto">
                <IconComponent className="h-3.5 w-3.5" />
                <span>Deliverable: {item.deliverable}</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed sm:pl-13">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

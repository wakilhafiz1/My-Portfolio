import {
  TrendingUp,
  Target,
  Sparkles,
  Zap,
  MapPin,
  ShieldCheck,
  Cpu,
  Layers,
  Award,
  HelpCircle,
  Bot,
  Search,
  BarChart3,
  CheckCircle2,
  Lock,
} from "lucide-react";

export interface ResultBenefit {
  title: string;
  description: string;
  category: "Rankings" | "Technical" | "AI & AEO" | "Authority";
  icon: React.ComponentType<{ className?: string }>;
}

export const expectedResults: ResultBenefit[] = [
  {
    title: "Higher Google Rankings on Commercial Keywords",
    description:
      "Systematic positioning of high-intent search queries onto Page 1 and top 3 SERP slots where buying decisions occur.",
    category: "Rankings",
    icon: TrendingUp,
  },
  {
    title: "More Qualified Organic Inbound Leads & Traffic",
    description:
      "Attract decision-makers and ready-to-buy consumers rather than empty vanity traffic, driving measurable conversion growth.",
    category: "Rankings",
    icon: Target,
  },
  {
    title: "Google AI Overviews & Answer Box Inclusions",
    description:
      "Format content and semantic entities so Google’s AI Overviews feature your business as the definitive source citation.",
    category: "AI & AEO",
    icon: Sparkles,
  },
  {
    title: "ChatGPT Search & Perplexity Brand Citations",
    description:
      "Optimize brand presence and entity footprints across modern conversational engines (ChatGPT, Perplexity, Claude, Gemini).",
    category: "AI & AEO",
    icon: Bot,
  },
  {
    title: "Flawless Technical Health & Crawl Efficiency",
    description:
      "Eliminate crawl budget waste, indexation bottlenecks, redirect loops, and broken canonical tags across every URL.",
    category: "Technical",
    icon: ShieldCheck,
  },
  {
    title: "Superior Core Web Vitals & Instant Speeds",
    description:
      "Pass Google’s INP, LCP, and CLS performance benchmarks with 90+ mobile speed scores that delight users and algorithms.",
    category: "Technical",
    icon: Zap,
  },
  {
    title: "Dominant Local SEO & Google Maps 3-Pack",
    description:
      "Capture local searchers in Dhaka and regional markets with optimized Google Business Profile, local citations, and geo-relevance.",
    category: "Rankings",
    icon: MapPin,
  },
  {
    title: "Unshakeable Topical Authority in Your Niche",
    description:
      "Build comprehensive content pillar hubs and semantic silos that prove industry expertise to search evaluation systems.",
    category: "Authority",
    icon: Layers,
  },
  {
    title: "High-Authority Editorial Link Acquisition",
    description:
      "Earn white-hat, contextual backlinks from real industry publications, building long-term domain rating and trust.",
    category: "Authority",
    icon: Award,
  },
  {
    title: "Featured Snippet & FAQ Zero-Click Dominance",
    description:
      "Capture position zero real estate with structured Q&A schema, definition blocks, and semantic answer engineering.",
    category: "AI & AEO",
    icon: HelpCircle,
  },
  {
    title: "Deep Keyword Silo & Category Expansion",
    description:
      "Expand organic reach across hundreds of relevant long-tail, comparative, and transactional keyword permutations.",
    category: "Rankings",
    icon: Search,
  },
  {
    title: "Transparent GSC & GA4 Conversion Reporting",
    description:
      "Track revenue attribution, keyword velocity, and impressions with custom Search Console and GA4 analytics dashboards.",
    category: "Technical",
    icon: BarChart3,
  },
  {
    title: "High-Converting Service & Product Pages",
    description:
      "Optimize UX, clear calls-to-action, and semantic copy to turn organic clicks into inbound calls, bookings, and checkouts.",
    category: "Rankings",
    icon: CheckCircle2,
  },
  {
    title: "Entity Schema Graphs (JSON-LD)",
    description:
      "Implement connected Organization, Medical/Product, Author, and Service schemas directly communicating with knowledge graphs.",
    category: "Technical",
    icon: Cpu,
  },
  {
    title: "Compounding Search Moat Against Competitors",
    description:
      "Build an enduring organic asset that continues generating free, qualified traffic long after ad budgets run dry.",
    category: "Authority",
    icon: Lock,
  },
];

export function ResultsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {expectedResults.map((item, idx) => {
        const IconComponent = item.icon;
        return (
          <div
            key={idx}
            className="group relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-sm hover:shadow-md hover:border-indigo-500/40 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-200">
                <IconComponent className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {item.category}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

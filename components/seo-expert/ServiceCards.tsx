import {
  Search,
  KeyRound,
  FileText,
  Cpu,
  Link2,
  Bot,
  MapPin,
  ShoppingCart,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export function ServiceCards() {
  const servicesList = [
    {
      title: "Comprehensive SEO Audit",
      description:
        "Full-scope forensic audit uncovering crawl waste, broken canonicals, indexation blocks, Core Web Vitals degradation, and keyword cannibalization holding back your rankings.",
      bullets: ["30-Point Technical Checklist", "Crawl Budget & Indexing Analysis", "Prioritized Remediation Roadmap"],
      icon: Search,
    },
    {
      title: "Keyword & Search Intent Strategy",
      description:
        "In-depth research identifying high-intent commercial, transactional, and conversational search phrases that drive real sales rather than empty vanity traffic.",
      bullets: ["Commercial Intent Mapping", "Topical Cluster Modeling", "Competitor Keyword Gap Analysis"],
      icon: KeyRound,
    },
    {
      title: "High-Performance On-Page SEO",
      description:
        "Calibrating title tags, meta descriptions, H1-H3 heading hierarchies, contextual internal linking, and content semantics to maximize relevance for users and Google bots.",
      bullets: ["Semantic Entity Enrichment", "Internal Link Graph Modeling", "Search Intent Heading Structures"],
      icon: FileText,
    },
    {
      title: "Technical SEO & Core Web Vitals",
      description:
        "Engineer-grade technical fixes: JavaScript rendering optimization, XML sitemaps, robots.txt, schema graph deployment, and speed tuning for INP, LCP, and CLS.",
      bullets: ["Speed & Core Web Vitals (90+ Scores)", "Structured Data (Schema.org JSON-LD)", "Server & Crawl Optimization"],
      icon: Cpu,
    },
    {
      title: "High-Authority Link Building & Digital PR",
      description:
        "Strictly 100% white-hat editorial outreach acquiring contextual backlinks, unlinked brand citations, and digital PR placements that boost domain rating.",
      bullets: ["Editorial Guest Contributions", "Niche-Relevant Authority Links", "Toxic Link Auditing & Disavow"],
      icon: Link2,
    },
    {
      title: "AI SEO, AIO & GEO Optimization",
      description:
        "Preparing your digital brand for Generative Engine Optimization (GEO) so your products, services, and content are surfaced by Google AI Overviews and chatbots.",
      bullets: ["Google AI Overviews Formatting", "ChatGPT & Perplexity Mentions", "Entity Authority Calibration"],
      icon: Bot,
    },
    {
      title: "Local SEO & Google Business Profile",
      description:
        "Dominate local Google Maps 3-Pack rankings in Dhaka and across Bangladesh with optimized Google Business Profile, local citations, and geo-targeted service pages.",
      bullets: ["Google Business Profile Setup & Audit", "Local NAP Consistency Citations", "Geo-Targeted Landing Page Silos"],
      icon: MapPin,
    },
    {
      title: "E-Commerce SEO & Product Silos",
      description:
        "Specialized architecture for Shopify, WooCommerce, and custom stores. Optimizing faceted navigation, product schema, category silos, and commercial conversion rates.",
      bullets: ["Category & Subcategory Siloing", "Product Schema with Reviews & Offers", "Faceted Search Crawl Control"],
      icon: ShoppingCart,
    },
    {
      title: "AEO & Direct Answer Optimization",
      description:
        "Engineering concise, authoritative question-and-answer content blocks that win Google Featured Snippets (Position 0) and direct voice search answers.",
      bullets: ["Position Zero Snippet Capture", "Structured FAQ & Q&A Schema", "Direct Definition Engineering"],
      icon: HelpCircle,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {servicesList.map((service, idx) => {
        const IconComponent = service.icon;
        return (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-indigo-500/40 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-200"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 mb-5">
                <IconComponent className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5">
                {service.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                {service.description}
              </p>
            </div>

            <div>
              <ul className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4 mb-5">
                {service.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                <span>Request service details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

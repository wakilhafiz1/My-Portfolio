import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { caseStudiesList, CaseStudyItem } from "@/lib/data";
import { getMdxBySlug, getMdxFiles } from "@/lib/content";
import { BeforeAfterWidget } from "@/components/sections/BeforeAfterWidget";
import {
  ArrowLeft,
  Calendar,
  Building2,
  Award,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  ArrowRight,
  Clock,
  Sparkles,
  Layers,
  Search,
  ShieldCheck,
  Zap,
  Target,
  FileText,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateStaticParams() {
  const mdxItems = getMdxFiles("case-studies");
  const slugs = new Set([
    ...caseStudiesList.map((c) => c.slug),
    ...mdxItems.map((m) => m.slug),
  ]);

  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const staticItem = caseStudiesList.find((c) => c.slug === slug);
  const mdxItem = !staticItem ? getMdxBySlug("case-studies", slug) : null;

  const calibratedTitles: Record<string, string> = {
    "german-healthcare-seo-growth":
      "German Healthcare SEO Case Study — By Sayed Waqilul Hafiz",
    "ecommerce-seo-traffic-revenue-growth":
      "Ecommerce SEO Traffic & Revenue — By Sayed Waqilul Hafiz",
    "aeo-geo-ai-overviews-perplexity-optimization":
      "AEO & GEO Optimization Case Study — By Sayed Waqilul Hafiz",
    "technical-seo-core-web-vitals-recovery":
      "Technical SEO Core Web Vitals Fix — By Sayed Waqilul Hafiz",
  };

  const calibratedDescriptions: Record<string, string> = {
    "german-healthcare-seo-growth":
      "German healthcare SEO case study: +211% organic clicks and +529% impressions within 90 days. Real Google Search Console proof analyzed by Sayed Waqilul Hafiz.",
    "ecommerce-seo-traffic-revenue-growth":
      "Ecommerce SEO case study: +185% organic revenue and +240% non-brand traffic growth achieved through category clustering and indexation by Sayed Waqilul Hafiz.",
    "aeo-geo-ai-overviews-perplexity-optimization":
      "AEO and GEO case study: 38+ brand citations earned in Google AI Overviews and Perplexity search answers through semantic schema models by Sayed Waqilul Hafiz.",
    "technical-seo-core-web-vitals-recovery":
      "Technical SEO audit case study: resolving 1,200+ crawl errors and improving Core Web Vitals (INP, LCP) to restore lost organic traffic by Sayed Waqilul Hafiz.",
  };

  const title =
    calibratedTitles[slug] ||
    staticItem?.title ||
    mdxItem?.title ||
    "SEO Case Study";
  const description =
    calibratedDescriptions[slug] ||
    staticItem?.summary ||
    mdxItem?.description ||
    "SEO Case Study breakdown";

  return {
    title,
    description,
    keywords: [
      "Wakil Hafiz",
      "Sayed Waqilul Hafiz",
      "SEO Expert",
      "Technical SEO",
      "Digital Marketing",
      "Local SEO",
      "Ecommerce SEO",
    ],
    alternates: { canonical: `/case-studies/${slug}` },
    openGraph: {
      type: "article",
      url: `${siteUrl}/case-studies/${slug}`,
      title,
      description,
      siteName: "Sayed Waqilul Hafiz",
      images: [
        {
          url: staticItem?.gscImages?.compare3Months || "/opengraph-image",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [staticItem?.gscImages?.compare3Months || "/opengraph-image"],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const staticItem = caseStudiesList.find((c) => c.slug === slug);
  const mdxItem = !staticItem ? getMdxBySlug("case-studies", slug) : null;

  if (!staticItem && !mdxItem) {
    notFound();
  }

  const isGermanHealthcare = slug === "german-healthcare-seo-growth";
  const title = staticItem?.title || mdxItem!.title;
  const category = staticItem?.category || "SEO Strategy";
  const client = staticItem?.client || "Client Campaign";
  const period = staticItem?.period || staticItem?.date || mdxItem?.date || "Recent";
  const summary = staticItem?.summary || mdxItem?.description || "";
  const metrics = staticItem?.metrics || [];
  const tags = staticItem?.tags || [category, client];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Sayed Waqilul Hafiz",
        alternateName: ["Wakil Hafiz", "Sayed Hafiz", "Waqil Hafiz"],
        jobTitle: ["SEO Expert", "SEO Specialist", "AI-Search Strategist"],
        url: siteUrl,
      },
      {
        "@type": "Article",
        headline: title,
        description: summary,
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
        url: `${siteUrl}/case-studies/${slug}`,
        image: staticItem?.gscImages?.compare3Months
          ? `${siteUrl}${staticItem.gscImages.compare3Months}`
          : `${siteUrl}/opengraph-image`,
        mainEntityOfPage: `${siteUrl}/case-studies/${slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: `${siteUrl}/case-studies` },
          { "@type": "ListItem", position: 3, name: title, item: `${siteUrl}/case-studies/${slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="bg-white dark:bg-slate-950 py-12 sm:py-18 transition-colors">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Navigation Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
            <Link
            href="/case-studies"
            className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft size={13} />
            <span>Case Studies</span>
          </Link>
          <span>/</span>
          <span className="text-slate-700 dark:text-slate-300 truncate max-w-xs sm:max-w-md">
            {client}
          </span>
        </div>

        {/* Category & Region Pill Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-bold text-[11px] bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800"
            >
              <Award size={11} />
              <span>{tag}</span>
            </span>
          ))}
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-semibold text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <Clock size={11} />
            <span>{period}</span>
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
          {title}
        </h1>

        {/* Key Takeaway Callout Box */}
        {summary && (
          <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-800/60 text-cyan-950 dark:text-cyan-200 text-sm sm:text-base leading-relaxed font-medium">
            <div className="flex items-start gap-3">
              <Sparkles size={18} className="text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-xs uppercase tracking-wider text-cyan-800 dark:text-cyan-300 mb-1">
                  SEO &amp; AI-Search Strategist Perspective
                </span>
                <p>{summary}</p>
              </div>
            </div>
          </div>
        )}

        {/* Author Byline & Date */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
              SW
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-slate-200">Sayed Waqilul Hafiz</div>
              <div className="text-[11px] text-slate-400">SEO &amp; AI-Search Strategist</div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11.5px]">
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              <span>Campaign: Oct 2026</span>
            </span>
            <span className="flex items-center gap-1">
              <Clock size={13} />
              <span>6 min read</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-100 dark:border-emerald-800">
              <CheckCircle2 size={11} />
              <span>Verified Search Data</span>
            </span>
          </div>
        </div>

        {/* SEO PERFORMANCE: BEFORE VS AFTER COMPARISON (Dark Navy Card) */}
        {staticItem?.beforeAfter && (
          <div className="mt-8">
            <BeforeAfterWidget
              data={staticItem.beforeAfter}
              subtitle="Verified Google Search Console Performance Data (3-Month Comparative Audit)"
            />
          </div>
        )}

        {/* Quick Specs / Project Overview Card */}
        <div className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-5 sm:p-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-1.5">
            <Layers size={14} className="text-indigo-600 dark:text-indigo-400" />
            <span>Campaign Specifications &amp; Overview</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-slate-400 font-medium">Industry / Niche:</span>
              <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                Healthcare, Senior Care &amp; Nursing Services
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-400 font-medium">Target Market:</span>
              <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                Germany (DE) / German Language (DACH)
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-400 font-medium">Campaign Timeframe:</span>
              <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                3-Month Primary Sprint + 28-Day Ongoing Tracking
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-400 font-medium">Core Scope of Work:</span>
              <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                Technical Crawl Hygiene, Entity Schema, Healthcare Intent Clustering
              </p>
            </div>
            <div className="space-y-1 sm:col-span-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
              <span className="text-slate-400 font-medium">Primary Business Objective:</span>
              <p className="font-semibold text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
                Unlock stagnant medical guides and localized nursing care services to capture high-intent German patient, family, and caregiver inquiries.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Core KPI Highlights */}
        {metrics.length > 0 && (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
            {metrics.map((m, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-2xs"
              >
                <div className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400 flex items-center justify-center gap-1">
                  <span>{m.value}</span>
                  <TrendingUp size={16} className="text-emerald-500" />
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rich Structured Breakdown */}
        {isGermanHealthcare ? (
          <div className="mt-12 space-y-14 text-slate-700 dark:text-slate-300">
            {/* Section 1: The Initial State */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900">
                  Initial Discovery
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  What did the website look like before the work?
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                The platform possessed in-depth medical guides and care consultation resources. However, organic search visibility was stalled below 60 clicks a month. Google&apos;s crawlers were facing severe indexing friction, and the site was failing to capture families urgently searching for nursing care advice across German federal states.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-4 rounded-xl border border-rose-100 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 space-y-1.5">
                  <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs">
                    <AlertCircle size={15} />
                    <span>Crawl Traps &amp; Orphaned Pages</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Important guides on statutory care consultations (§ 7a / § 37.3 SGB XI) were buried 4+ clicks deep without internal link connections.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-rose-100 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 space-y-1.5">
                  <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs">
                    <AlertCircle size={15} />
                    <span>Keyword Cannibalization</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Multiple overlapping URLs targeted the same care degree keywords (*Pflegegrad 1–5*), causing Google to rotate rankings and suppress click-through rates.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-rose-100 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 space-y-1.5">
                  <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs">
                    <AlertCircle size={15} />
                    <span>Missing Medical Schema (E-E-A-T)</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Zero structured data existed to communicate medical authority, author qualifications, or healthcare service categories to Google.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-rose-100 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 space-y-1.5">
                  <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs">
                    <AlertCircle size={15} />
                    <span>Mobile Core Web Vitals Delays</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Over 72% of German users access senior care information via smartphones, yet mobile LCP exceeded 3.8s due to unoptimized assets.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: The 5-Sprint Implementation Roadmap */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900">
                  Strategic Roadmap
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  What did we do, and when?
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                To maximize search engine uptake without disrupting live users, the optimization was structured into five distinct, sequential sprints over 12 weeks:
              </p>

              <div className="space-y-3.5 pt-2">
                {/* Sprint 1 */}
                <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-2xs">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white font-black text-[11px]">
                        1
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        Deep Technical Crawl Audit &amp; Index Cleanup
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">Weeks 1–2</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-8">
                    Removed 404 crawl waste, resolved 301 redirect chains, aligned canonical tags across trailing slash variations, and restructured the XML sitemap to prioritize top-priority medical service pages.
                  </p>
                </div>

                {/* Sprint 2 */}
                <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-2xs">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white font-black text-[11px]">
                        2
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        Topic Clustering &amp; Intent Consolidation
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">Weeks 3–5</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-8">
                    Consolidated 8 fragmented articles into 3 comprehensive pillar hubs for *Pflegeberatung (§ 7a SGB XI)*, *Pflegegrade Einstufung (1–5)*, and *Pflegegeld vs. Pflegesachleistungen*, eliminating internal competition.
                  </p>
                </div>

                {/* Sprint 3 */}
                <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-2xs">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white font-black text-[11px]">
                        3
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        Medical Schema Markup &amp; E-E-A-T Entity Setup
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">Weeks 6–8</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-8">
                    Injected nested JSON-LD schema using <code className="text-indigo-600 dark:text-indigo-400 font-mono text-xs">MedicalBusiness</code>, <code className="text-indigo-600 dark:text-indigo-400 font-mono text-xs">HealthCareService</code>, and <code className="text-indigo-600 dark:text-indigo-400 font-mono text-xs">FAQPage</code> types, securing Google Knowledge Graph validation and rich FAQ snippet eligibility.
                  </p>
                </div>

                {/* Sprint 4 */}
                <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-2xs">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white font-black text-[11px]">
                        4
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        Semantic On-Page &amp; German Keyword Mapping
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">Weeks 9–10</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-8">
                    Re-engineered meta titles, H1-H3 header hierarchies, and contextual anchor texts around exact legal and medical phrases searched by German families (e.g., *Pflegegrad Antrag*, *Pflegedienst Kosten*, *Entlastungsbetrag*).
                  </p>
                </div>

                {/* Sprint 5 */}
                <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-2xs">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white font-black text-[11px]">
                        5
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        Core Web Vitals &amp; Mobile Performance Acceleration
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">Weeks 11–12</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-8">
                    Applied WebP asset compression, deferred non-critical CSS/JS libraries, eliminated layout shifts, and passed Core Web Vitals on 100% of analyzed URLs, boosting Google mobile ranking signals.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Verified Numbers & Evidence (GSC Proof) */}
            <section className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900">
                  Performance Proof
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  What do the numbers show?
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                All data below is captured directly from Google Search Console, demonstrating unequivocal organic growth across every metric: clicks, search impressions, and average keyword ranking positions.
              </p>

              {/* GSC Report 1: 3-Month Compare */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      1. Google Search Console: 3-Month Comparative Audit
                    </h3>
                    <p className="text-xs text-slate-500">
                      Comparing Most Recent 3 Months to Previous 3 Months
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-xs shrink-0 self-start sm:self-auto">
                    <TrendingUp size={13} className="text-emerald-500" />
                    <span>+211% Organic Clicks</span>
                  </span>
                </div>

                {/* Screenshot Container */}
                <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900">
                  <Image
                    src="/images/german-healthcare-gsc-3-months.png"
                    alt="Google Search Console 3-Month Report showing +211% click increase and +529% impressions by Sayed Waqilul Hafiz (Wakil Hafiz)"
                    width={1400}
                    height={700}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 italic text-center">
                  Figure 1: Verified Google Search Console report showing +211% click increase (548 vs 176) and +529% impression growth (18.8K vs 2.99K).
                </p>

                {/* 3-Month Analytical Metrics Breakdown */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-center text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                    <span className="text-slate-400 block font-medium">Total Clicks</span>
                    <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">
                      548 <span className="text-xs text-slate-400 font-normal">vs 176</span>
                    </span>
                    <span className="block text-[10.5px] font-bold text-emerald-600 mt-0.5">+211% Growth</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                    <span className="text-slate-400 block font-medium">Total Impressions</span>
                    <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">
                      18.8K <span className="text-xs text-slate-400 font-normal">vs 2.99K</span>
                    </span>
                    <span className="block text-[10.5px] font-bold text-emerald-600 mt-0.5">+529% Growth</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                    <span className="text-slate-400 block font-medium">Average Position</span>
                    <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">
                      12.8 <span className="text-xs text-slate-400 font-normal">vs 14.8</span>
                    </span>
                    <span className="block text-[10.5px] font-bold text-emerald-600 mt-0.5">+2.0 Pos Advance</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                    <span className="text-slate-400 block font-medium">Average CTR</span>
                    <span className="text-lg font-black text-slate-800 dark:text-slate-200">
                      2.9% <span className="text-xs text-slate-400 font-normal">vs 5.9%</span>
                    </span>
                    <span className="block text-[10.5px] font-medium text-slate-500 mt-0.5">Top-of-Funnel Surge</span>
                  </div>
                </div>

                {/* Analytical Insight on CTR Drop */}
                <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">
                    Understanding the CTR Dynamic:
                  </span>
                  When impressions explode by +529% (from 2,990 to 18,800), Google begins testing the site across thousands of broad, high-volume healthcare search terms. Even with a mathematically lower average CTR (2.9%), total qualified clicks tripled (+211%), while the site achieved a 2-position leap higher across the entire search footprint.
                </div>
              </div>

              {/* GSC Report 2: 28-Day Ongoing Tracking */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      2. Google Search Console: 28-Day Sustained Momentum Report
                    </h3>
                    <p className="text-xs text-slate-500">
                      Performance Window: September 18, 2026 – October 14, 2026
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs shrink-0 self-start sm:self-auto">
                    <CheckCircle2 size={13} />
                    <span>10.8K Impressions in 28 Days</span>
                  </span>
                </div>

                {/* Screenshot Container */}
                <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900">
                  <Image
                    src="/images/german-healthcare-gsc-28-days.png"
                    alt="Google Search Console 28-Day Performance Snapshot showing 186 clicks and 10.8K impressions by Sayed Waqilul Hafiz (Wakil Hafiz)"
                    width={1400}
                    height={700}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 italic text-center">
                  Figure 2: Recent 28-day Search Console snapshot proving ongoing organic acceleration with 186 clicks, 10,800 impressions, and a stable 12.8 average position.
                </p>

                {/* 28-Day Stat Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-center text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                    <span className="text-slate-400 block font-medium">28-Day Clicks</span>
                    <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">186</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                    <span className="text-slate-400 block font-medium">28-Day Impressions</span>
                    <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">10.8K</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                    <span className="text-slate-400 block font-medium">Average CTR</span>
                    <span className="text-xl font-black text-slate-800 dark:text-slate-200">1.7%</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                    <span className="text-slate-400 block font-medium">Average Position</span>
                    <span className="text-xl font-black text-slate-800 dark:text-slate-200">12.8</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Intent Quality & Query Analysis */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-900">
                  Search Intent Quality
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Did that growth attract the right search intent?
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                A common pitfall of rapid SEO expansion is attracting irrelevant informational traffic that fails to convert. For this healthcare platform, the traffic growth was tightly concentrated around high-intent German healthcare queries where family members and patients were looking for direct assistance:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                    <CheckCircle2 size={16} />
                    <span>Pflegeberatung nach § 7a &amp; § 37.3 SGB XI</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Mandatory statutory counseling required by German law for care allowance recipients. Capturing these searches drove direct consultation inquiries to certified care advisors.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                    <CheckCircle2 size={16} />
                    <span>Pflegegrad Beantragen &amp; Höherstufung</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Family members seeking formal assessment to move from Pflegegrad 2 to 3 or 4, looking for professional accompaniment during medical review (MD-Begutachtung).
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                    <CheckCircle2 size={16} />
                    <span>Ambulante Pflegedienste &amp; Sachleistungen</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Local outpatient nursing inquiries connecting users to regional nursing care providers and claiming monthly in-kind care allowances (*Pflegesachleistungen*).
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                    <CheckCircle2 size={16} />
                    <span>Verhinderungspflege &amp; Entlastungsbetrag</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Searches regarding the €125/month supplementary relief budget and substitute caregiver funding, driving high engagement with downloadable guides and intake forms.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5: Which Pages and Queries Brought the Results? (Stacked 7-Day Reports) */}
            <section className="space-y-8 pt-2">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900">
                    Query &amp; Landing Page Breakdown
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    Which pages and queries brought the results?
                  </h2>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Examining the recent 7-day Google Search Console performance data illustrates how traffic is distributed across high-converting service guides, statutory care consultation pages, and transactional queries (domain and brand terms protected for client confidentiality; CTR &amp; position metrics omitted to highlight volume):
                </p>
              </div>

              {/* 1. Top Pages Report (Stacked First) */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      1. Top Landing Pages (7-Day GSC Performance)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Filtered by 7-Day Performance Window • Showing Clicks &amp; Impressions
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-xs shrink-0 self-start sm:self-auto">
                    <FileText size={13} />
                    <span>Domain Masked for Privacy</span>
                  </span>
                </div>

                {/* Screenshot Container */}
                <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900">
                  <Image
                    src="/images/german-healthcare-gsc-7-days-pages.png"
                    alt="Google Search Console 7-Day Landing Pages Report with client domain masked for privacy by Sayed Waqilul Hafiz (Wakil Hafiz)"
                    width={1400}
                    height={700}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 italic text-center">
                  Figure 3: Verified Google Search Console 7-day Pages report showing organic clicks and impressions across top landing pages (domain blurred for client privacy).
                </p>

                {/* Semantic Table for Pages */}
                {staticItem?.topPages7Days && (
                  <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200/90 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200/80 dark:border-slate-700">
                        <tr>
                          <th className="py-2.5 px-3.5">Client Landing Page (Audited Domain)</th>
                          <th className="py-2.5 px-3.5 text-right">Clicks (7 Days)</th>
                          <th className="py-2.5 px-3.5 text-right">Impressions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                        {staticItem.topPages7Days.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="py-2 px-3.5 font-mono text-[11.5px] text-indigo-600 dark:text-indigo-400 truncate max-w-xs sm:max-w-md">
                              {item.page}
                            </td>
                            <td className="py-2 px-3.5 text-right font-bold text-slate-900 dark:text-white">
                              {item.clicks}
                            </td>
                            <td className="py-2 px-3.5 text-right text-slate-600 dark:text-slate-300">
                              {item.impressions.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* 2. Top Queries Report (Stacked Second - Right Below) */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      2. Top Search Queries (7-Day GSC Performance)
                    </h3>
                    <p className="text-xs text-slate-500">
                      High-Intent Healthcare Keywords • Brand Masked • Showing Clicks &amp; Impressions
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs shrink-0 self-start sm:self-auto">
                    <Search size={13} />
                    <span>Targeted Keyword Clusters</span>
                  </span>
                </div>

                {/* Screenshot Container */}
                <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900">
                  <Image
                    src="/images/german-healthcare-gsc-7-days-queries.png"
                    alt="Google Search Console 7-Day Top Search Queries Report with brand queries masked by Sayed Waqilul Hafiz (Wakil Hafiz)"
                    width={1400}
                    height={700}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 italic text-center">
                  Figure 4: Verified Google Search Console 7-day Queries report displaying top organic queries (brand queries masked for client confidentiality).
                </p>

                {/* Semantic Table for Queries */}
                {staticItem?.topQueries7Days && (
                  <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200/90 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200/80 dark:border-slate-700">
                        <tr>
                          <th className="py-2.5 px-3.5">Top Organic Search Query</th>
                          <th className="py-2.5 px-3.5 text-right">Clicks (7 Days)</th>
                          <th className="py-2.5 px-3.5 text-right">Impressions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                        {staticItem.topQueries7Days.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="py-2 px-3.5 font-medium text-slate-800 dark:text-slate-200">
                              {item.query}
                            </td>
                            <td className="py-2 px-3.5 text-right font-bold text-slate-900 dark:text-white">
                              {item.clicks}
                            </td>
                            <td className="py-2 px-3.5 text-right text-slate-600 dark:text-slate-300">
                              {item.impressions.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>

            {/* Section 6: Strategic Lessons Learned */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900">
                  Key Takeaways
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  What did we learn, and what&apos;s different?
                </h2>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                  <ShieldCheck size={18} className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <strong className="text-slate-900 dark:text-white block mb-0.5">
                      Healthcare Demands Uncompromising E-E-A-T:
                    </strong>
                    In Your Money or Your Life (YMYL) health categories, Google requires clear author credentials, medical disclaimers, and structured entity schema before granting top rankings.
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                  <Zap size={18} className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <strong className="text-slate-900 dark:text-white block mb-0.5">
                      Technical Hygiene Unlocks Dormant Content:
                    </strong>
                    The platform already had helpful medical content, but Googlebot couldn&apos;t index it effectively. Resolving crawl bloat unlocked exponential traffic from existing assets.
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                  <Target size={18} className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <strong className="text-slate-900 dark:text-white block mb-0.5">
                      Consolidated Pillars Beat Fragmented Thin Pages:
                    </strong>
                    Merging 8 competing thin articles into authoritative pillar hubs allowed single comprehensive URLs to rank for dozens of long-tail variations simultaneously.
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : staticItem ? (
          /* Standard Case Study Layout for other campaigns */
          <div className="mt-12 space-y-10 text-slate-700 dark:text-slate-300">
            {/* The Challenge */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertCircle className="text-rose-500" size={20} />
                <span>The Challenge &amp; Bottlenecks</span>
              </h2>
              <p className="text-base leading-relaxed bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
                {staticItem.problem}
              </p>
            </section>

            {/* The Strategy */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Lightbulb className="text-amber-500" size={20} />
                <span>The Strategic Implementation</span>
              </h2>
              <div className="space-y-2.5">
                {staticItem.solution.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  >
                    <CheckCircle2 size={18} className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* The Results */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="text-emerald-600" size={20} />
                <span>Impact &amp; Key Business Outcomes</span>
              </h2>
              <div className="space-y-2.5">
                {staticItem.results.map((res, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200 font-medium"
                  >
                    <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{res}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* MDX Body fallback */
          <div className="mt-10 prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
            {mdxItem?.content}
          </div>
        )}

        {/* Bottom CTA Banner (Claim Free Audit) */}
        <div className="mt-16 p-7 sm:p-9 rounded-3xl bg-slate-950 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-slate-800">
          <div className="space-y-1.5 max-w-lg">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-400 uppercase tracking-wider">
              <Sparkles size={12} />
              <span>Complimentary Discovery Audit</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">Want Verified SEO Growth for Your Website?</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Let&apos;s diagnose your crawl bottlenecks, structured data, and high-converting keyword opportunities with a direct technical audit.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all shrink-0 active:scale-95"
          >
            <span>Claim Free Audit</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  </>
  );
}

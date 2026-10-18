import type { Metadata } from "next";
import Link from "next/link";
import { caseStudiesList, CaseStudyItem } from "@/lib/data";
import { getMdxFiles } from "@/lib/content";
import { SectionLabel } from "@/components/ui";
import { BeforeAfterWidget } from "@/components/sections/BeforeAfterWidget";
import { CaseStudiesFaq } from "@/components/sections/CaseStudiesFaq";
import {
  ArrowRight,
  TrendingUp,
  Award,
  Calendar,
  Building2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Search,
} from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Proven SEO Case Studies & AI Growth — Sayed Waqilul Hafiz",
  description:
    "Review data-driven SEO case studies by Sayed Waqilul Hafiz (Wakil Hafiz). Explore verified Google Search Console proof, traffic growth, and AI search impact.",
  keywords: [
    "Wakil Hafiz",
    "Sayed Waqilul Hafiz",
    "SEO Expert",
    "Technical SEO",
    "Digital Marketing",
    "Local SEO",
    "Ecommerce SEO",
  ],
  alternates: { canonical: "/case-studies" },
  openGraph: {
    url: `${siteUrl}/case-studies`,
    title: "Proven SEO Case Studies & AI Growth — Sayed Waqilul Hafiz",
    description:
      "Review data-driven SEO case studies by Sayed Waqilul Hafiz (Wakil Hafiz). Explore verified Google Search Console proof, traffic growth, and AI search impact.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proven SEO Case Studies & AI Growth — Sayed Waqilul Hafiz",
    description:
      "Review data-driven SEO case studies by Sayed Waqilul Hafiz (Wakil Hafiz). Explore verified Google Search Console proof, traffic growth, and AI search impact.",
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Sayed Waqilul Hafiz",
      alternateName: ["Wakil Hafiz", "Sayed Hafiz", "Waqil Hafiz"],
      jobTitle: ["SEO Expert", "SEO Specialist", "AI-Search Strategist"],
      url: `${siteUrl}/case-studies`,
    },
    {
      "@type": "CollectionPage",
      name: "Data-Driven SEO & AI Growth Case Studies",
      url: `${siteUrl}/case-studies`,
      creator: { "@id": `${siteUrl}/#person` },
      description:
        "Review verified Google Search Console SEO case studies by Sayed Waqilul Hafiz (Wakil Hafiz), demonstrating organic click and impression growth.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: `${siteUrl}/case-studies` },
      ],
    },
  ],
};

export default function CaseStudiesPage() {
  const mdxCaseStudies = getMdxFiles("case-studies");

  const combined: CaseStudyItem[] = [
    ...caseStudiesList,
    ...mdxCaseStudies
      .filter((m) => !caseStudiesList.some((c) => c.slug === m.slug))
      .map((m): CaseStudyItem => ({
        slug: m.slug,
        title: m.title,
        client: "Client Campaign",
        category: "SEO Strategy",
        date: m.date || "Recent",
        period: "Ongoing",
        metrics: [{ label: "Growth", value: "Verified" }],
        summary: m.description,
        problem: "",
        solution: [],
        results: [],
      })),
  ];

  // The featured German Healthcare case study
  const featured = combined.find((cs) => cs.slug === "german-healthcare-seo-growth") || combined[0];
  const otherCaseStudies = combined.filter((cs) => cs.slug !== featured.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top Hero Section */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold mb-4">
              <Sparkles size={13} />
              <span>Verified Search &amp; AI-Engine Results</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Proven Organic SEO &amp;<br />
              <span className="text-indigo-600">AI Growth Outcomes</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Real Google Search Console proof, technical indexation turnarounds, and AI answer engine visibility engineered by Sayed Waqilul Hafiz (Wakil Hafiz) — SEO Expert and Technical SEO Specialist.
            </p>

          {/* Top 4 KPI Metrics Row */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-black text-indigo-600 flex items-center justify-center gap-1">
                <span>+211%</span>
                <TrendingUp size={16} className="text-emerald-500" />
              </div>
              <div className="text-[11.5px] font-bold text-slate-600 uppercase tracking-wider mt-1.5">
                Organic Clicks Growth
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-black text-indigo-600 flex items-center justify-center gap-1">
                <span>+529%</span>
                <TrendingUp size={16} className="text-emerald-500" />
              </div>
              <div className="text-[11.5px] font-bold text-slate-600 uppercase tracking-wider mt-1.5">
                Search Impressions Jump
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-black text-indigo-600 flex items-center justify-center gap-1">
                <span>+2.0 Pos</span>
                <TrendingUp size={16} className="text-emerald-500" />
              </div>
              <div className="text-[11.5px] font-bold text-slate-600 uppercase tracking-wider mt-1.5">
                Average Ranking Jump
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs">
              <div className="text-2xl sm:text-3xl font-black text-indigo-600 flex items-center justify-center gap-1">
                <span>90 Days</span>
                <Clock size={16} className="text-indigo-400" />
              </div>
              <div className="text-[11.5px] font-bold text-slate-600 uppercase tracking-wider mt-1.5">
                Sprint Timeframe
              </div>
            </div>
          </div>
        </div>

        {/* Featured Case Study Showcase Card */}
        {featured && (
          <div className="mt-16">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Featured Client Growth Showcase
              </span>
            </div>

            <article className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9 lg:p-11 shadow-md hover:border-indigo-300 transition-all">
              {/* Category Badges Strip */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-5 text-xs">
                {(featured.tags || [featured.category, featured.client]).map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50/80 text-indigo-700 border border-indigo-100/90"
                  >
                    <span>{tag}</span>
                  </span>
                ))}
                <span className="text-slate-400 font-medium ml-auto hidden sm:inline-block">
                  {featured.period}
                </span>
              </div>

              {/* Title & Summary */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                <Link
                  href={`/case-studies/${featured.slug}`}
                  className="hover:text-indigo-600 transition-colors"
                >
                  {featured.title}
                </Link>
              </h2>

              <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                {featured.summary}
              </p>

              {/* Dark Navy Before vs After Comparison Widget */}
              {featured.beforeAfter && (
                <div className="mt-8">
                  <BeforeAfterWidget
                    data={featured.beforeAfter}
                    subtitle="Verified Google Search Console Report • Last 3 Months vs Previous 3 Months"
                  />
                </div>
              )}

              {/* Two-Column Technical Breakdown */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Left: Audit & Discovery */}
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-2.5">
                    <AlertCircle size={15} />
                    <span>Technical Audit &amp; Discovery</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mb-2">
                    Invisible Search Footprint &amp; Entity Bottlenecks
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {featured.problem}
                  </p>
                </div>

                {/* Right: Strategic Resolution */}
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-2.5">
                    <CheckCircle2 size={15} />
                    <span>Strategic Resolution &amp; Architecture</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    {featured.solution.slice(0, 3).map((sol, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-indigo-500 shrink-0 mt-0.5" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 3 Metric Highlight Boxes */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl border border-slate-200/80 bg-white text-center shadow-2xs">
                  <span className="block text-xl sm:text-2xl font-black text-slate-900">+211%</span>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                    Total Clicks (176 to 548)
                  </span>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/80 bg-white text-center shadow-2xs">
                  <span className="block text-xl sm:text-2xl font-black text-slate-900">+529%</span>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                    Impressions (2.99K to 18.8K)
                  </span>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/80 bg-white text-center shadow-2xs">
                  <span className="block text-xl sm:text-2xl font-black text-slate-900">+2.0 Pos</span>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                    Avg Position (14.8 to 12.8)
                  </span>
                </div>
              </div>

              {/* Bottom Quote & CTA Button Row (Matching Reference) */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                {/* Strategist Quote */}
                <div className="flex items-center gap-3.5 max-w-xl">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-400 text-white font-black text-xs shadow-xs">
                    SW
                  </div>
                  <div className="text-xs">
                    <p className="text-slate-700 italic font-medium leading-relaxed">
                      &ldquo;{featured.quote || "A clean technical audit, healthcare entity schema, and targeted medical content moved this platform into striking distance of high-intent patient inquiries."}&rdquo;
                    </p>
                    <p className="text-[11px] text-slate-400 font-semibold mt-0.5">
                      {featured.quoteAuthor || "Sayed Waqilul Hafiz"} • {featured.quoteRole || "Technical SEO Strategist"}
                    </p>
                  </div>
                </div>

                {/* Read Full Case Study Button */}
                <Link
                  href={`/case-studies/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all shrink-0 active:scale-95"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          </div>
        )}

        {/* Additional Case Studies Section */}
        {otherCaseStudies.length > 0 && (
          <div className="mt-20">
            <div className="mb-8">
              <SectionLabel>More Campaigns</SectionLabel>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                Additional Growth Case Studies
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCaseStudies.map((cs) => (
                <article
                  key={cs.slug}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-200 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-semibold text-indigo-600 text-[11px]">
                        {cs.category}
                      </span>
                      <span>{cs.period}</span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors leading-snug">
                      <Link href={`/case-studies/${cs.slug}`}>
                        {cs.title}
                      </Link>
                    </h4>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {cs.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-xs font-bold text-slate-900">
                      {cs.metrics[0]?.value} {cs.metrics[0]?.label}
                    </div>
                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      <span>Read Study</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <CaseStudiesFaq />

        {/* Bottom CTA Box (Matching Reference Image) */}
        <div className="mt-20 rounded-3xl bg-slate-950 text-white p-8 sm:p-14 text-center max-w-4xl mx-auto shadow-xl relative overflow-hidden">
          <div
            className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-400 text-xs font-bold">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Audit Your Site Before Next Algorithm Update
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Claim Your Preliminary Technical &amp; Topical Crawl
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              We diagnose the exact ranking bottlenecks, indexation hurdles, and topical authority gaps preventing your business from capturing high-margin organic search traffic.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 text-xs sm:text-sm font-bold shadow-md hover:shadow-xl transition-all"
              >
                <span>Claim Free Audit</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white px-6 py-3.5 text-xs sm:text-sm font-semibold transition-all"
              >
                <span>View My Track Record</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);
}

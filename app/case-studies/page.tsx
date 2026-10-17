import type { Metadata } from "next";
import Link from "next/link";
import { caseStudiesList } from "@/lib/data";
import { getMdxFiles } from "@/lib/content";
import { SectionLabel } from "@/components/ui";
import { ArrowRight, TrendingUp, CheckCircle2, Award, Calendar, Building2 } from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export const metadata: Metadata = {
  title: "SEO & AI-Search Case Studies — Sayed Waqilul Hafiz",
  description:
    "Real-world SEO case studies, ranking improvements, and technical audit results by Sayed Waqilul Hafiz across E-commerce, AEO/GEO, and Technical SEO.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    url: `${siteUrl}/case-studies`,
    title: "SEO & AI-Search Case Studies — Sayed Waqilul Hafiz",
    description:
      "Real-world SEO case studies, ranking improvements, and technical audit results by Sayed Waqilul Hafiz.",
  },
};

export default function CaseStudiesPage() {
  const mdxCaseStudies = getMdxFiles("case-studies");

  // Merge structured case studies with any additional MDX items
  const combined = [
    ...caseStudiesList,
    ...mdxCaseStudies
      .filter((m) => !caseStudiesList.some((c) => c.slug === m.slug))
      .map((m) => ({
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

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <SectionLabel>Client Results &amp; Proof</SectionLabel>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            SEO &amp; AI-Search Case Studies
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
            Data-backed breakdowns of organic traffic turnarounds, technical indexation recoveries, and AI engine citation wins across competitive markets.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="mt-12 space-y-10">
          {combined.map((cs) => (
            <article
              key={cs.slug}
              className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-xs hover:border-indigo-200 hover:shadow-md transition-all flex flex-col lg:flex-row gap-8 lg:items-center justify-between"
            >
              {/* Left Column: Details */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-bold text-[11px] bg-indigo-50 text-indigo-700 border border-indigo-100">
                    <Award size={12} />
                    <span>{cs.category}</span>
                  </span>
                  <span className="flex items-center gap-1 text-slate-400 font-medium">
                    <Building2 size={12} />
                    <span>{cs.client}</span>
                  </span>
                  <span className="flex items-center gap-1 text-slate-400 font-medium">
                    <Calendar size={12} />
                    <span>{cs.period}</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 hover:text-indigo-600 transition-colors leading-snug">
                  <Link href={`/case-studies/${cs.slug}`}>
                    {cs.title}
                  </Link>
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {cs.summary}
                </p>

                <div>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    <span>Read Full Case Study Breakdown</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Right Column: Key Metrics Showcase */}
              <div className="lg:w-80 grid grid-cols-2 gap-3 p-5 rounded-2xl bg-slate-50 border border-slate-100 shrink-0">
                {cs.metrics.map((metric, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                    <div className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-1">
                      <span>{metric.value}</span>
                      <TrendingUp size={14} className="text-emerald-500 shrink-0" />
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 rounded-3xl bg-slate-950 text-white p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-4">
          <h3 className="text-2xl font-bold">Ready for Similar Growth Results?</h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
            Let's audit your site, resolve crawlability hurdles, and build an organic roadmap that drives qualified leads and revenue.
          </p>
          <div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 text-xs font-semibold shadow-md transition-all"
            >
              <span>Get Your Free SEO Audit</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

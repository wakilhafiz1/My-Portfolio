import Link from "next/link";
import { ArrowRight, TrendingUp, Award, Calendar, Building2 } from "lucide-react";
import { SectionLabel, SectionHeading } from "@/components/ui";
import { caseStudiesList } from "@/lib/data";

export function CaseStudiesSection() {
  return (
    <section className="bg-slate-50/60 border-t border-slate-100 py-16 sm:py-20" id="case-studies">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <SectionLabel>Client Results &amp; Proof</SectionLabel>
            <SectionHeading className="mt-2">SEO &amp; AI Search Case Studies</SectionHeading>
            <p className="mt-3 text-slate-500 text-sm sm:text-base max-w-2xl leading-relaxed">
              Real-world client campaigns detailing organic ranking recoveries, technical crawl overhauls, and citations in generative AI search engines.
            </p>
          </div>
          <div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors whitespace-nowrap"
            >
              <span>View all case studies</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-12 space-y-8">
          {caseStudiesList.map((cs) => (
            <article
              key={cs.slug}
              className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-xs hover:border-indigo-200 hover:shadow-md transition-all flex flex-col lg:flex-row gap-8 lg:items-center justify-between"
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

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 hover:text-indigo-600 transition-colors leading-snug">
                  <Link href={`/case-studies/${cs.slug}`}>
                    {cs.title}
                  </Link>
                </h3>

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
              <div className="lg:w-80 grid grid-cols-2 gap-3 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-100 shrink-0">
                {cs.metrics.map((metric, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                    <div className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-1">
                      <span>{metric.value}</span>
                      <TrendingUp size={14} className="text-emerald-500 shrink-0" />
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1 truncate">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

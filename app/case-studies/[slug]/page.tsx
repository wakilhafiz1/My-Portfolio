import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudiesList, CaseStudyItem } from "@/lib/data";
import { getMdxBySlug, getMdxFiles } from "@/lib/content";
import { SectionLabel } from "@/components/ui";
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

  const title = staticItem?.title || mdxItem?.title || "Case Study";
  const description =
    staticItem?.summary || mdxItem?.description || "SEO Case Study breakdown";

  return {
    title: `${title} | Sayed Waqilul Hafiz`,
    description,
    alternates: { canonical: `/case-studies/${slug}` },
    openGraph: {
      type: "article",
      url: `${siteUrl}/case-studies/${slug}`,
      title,
      description,
      siteName: "Sayed Waqilul Hafiz",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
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

  const title = staticItem?.title || mdxItem!.title;
  const category = staticItem?.category || "SEO Strategy";
  const client = staticItem?.client || "Client Campaign";
  const period = staticItem?.period || staticItem?.date || mdxItem?.date || "Recent";
  const summary = staticItem?.summary || mdxItem?.description || "";
  const metrics = staticItem?.metrics || [];

  return (
    <article className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-wider mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to All Case Studies</span>
        </Link>

        {/* Metadata Badge Strip */}
        <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-bold text-[11px] bg-indigo-50 text-indigo-700 border border-indigo-100">
            <Award size={12} />
            <span>{category}</span>
          </span>
          <span className="flex items-center gap-1 text-slate-400 font-medium">
            <Building2 size={12} />
            <span>{client}</span>
          </span>
          <span className="flex items-center gap-1 text-slate-400 font-medium">
            <Calendar size={12} />
            <span>{period}</span>
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
          {title}
        </h1>

        {/* Executive Summary Callout */}
        {summary && (
          <p className="mt-6 p-5 sm:p-6 rounded-2xl bg-slate-50 border-l-4 border-indigo-600 text-slate-700 text-base leading-relaxed font-medium">
            {summary}
          </p>
        )}

        {/* Results & Metrics Strip */}
        {metrics.length > 0 && (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {metrics.map((m, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/80 text-center"
              >
                <div className="text-2xl sm:text-3xl font-black text-indigo-950 flex items-center justify-center gap-1">
                  <span>{m.value}</span>
                  <TrendingUp size={16} className="text-emerald-500" />
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Structured Case Study Sections */}
        {staticItem ? (
          <div className="mt-12 space-y-10 text-slate-700">
            {/* The Challenge / Problem */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                <AlertCircle className="text-rose-500" size={20} />
                <span>The Challenge &amp; Bottlenecks</span>
              </h2>
              <p className="text-base leading-relaxed bg-slate-50/60 p-5 rounded-2xl border border-slate-200/80">
                {staticItem.problem}
              </p>
            </section>

            {/* The Strategy & Execution */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Lightbulb className="text-amber-500" size={20} />
                <span>The Strategic Implementation</span>
              </h2>
              <div className="space-y-2.5">
                {staticItem.solution.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl border border-slate-200/80 bg-white"
                  >
                    <CheckCircle2 size={18} className="text-indigo-600 shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* The Verified Results */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="text-emerald-600" size={20} />
                <span>Impact &amp; Key Business Outcomes</span>
              </h2>
              <div className="space-y-2.5">
                {staticItem.results.map((res, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 text-emerald-950 font-medium"
                  >
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{res}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* MDX Body fallback */
          <div className="mt-10 prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
            {mdxItem?.content}
          </div>
        )}

        {/* Author & Consultation CTA */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-slate-950 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-lg">
            <h3 className="text-lg font-bold">Want verified results like this for your brand?</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Schedule an SEO discovery audit with Sayed Waqilul Hafiz to uncover your ranking potential.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 text-xs font-semibold shadow-md transition-all shrink-0"
          >
            <span>Start Your Campaign</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

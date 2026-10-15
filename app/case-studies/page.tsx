import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMdxFiles } from "@/lib/content";
import { SectionLabel } from "@/components/ui";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real-world SEO case studies, ranking improvements, and technical audit results.",
  alternates: { canonical: "/case-studies" },
  openGraph: { url: `${siteUrl}/case-studies` },
};

export default function CaseStudiesPage() {
  const caseStudies = getMdxFiles("case-studies");

  if (caseStudies.length === 0) {
    notFound();
  }

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionLabel>Results</SectionLabel>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Case Studies
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl leading-relaxed">
          Deep dives into technical optimizations and organic traffic breakthroughs.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="rounded-2xl border border-[#E4E8F2] bg-white p-7 shadow-xs hover:border-indigo-200 hover:-translate-y-0.5 transition-all block group"
            >
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                {cs.date || "Case Study"}
              </span>
              <h2 className="mt-2 text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {cs.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                {cs.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

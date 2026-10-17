import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { SectionLabel, SectionHeading } from "@/components/ui";
import { GoogleSnippetPreview } from "@/components/sections/GoogleSnippetPreview";
import { AiSearchReadinessCheck } from "@/components/sections/AiSearchReadinessCheck";

export function InteractiveToolsSection() {
  return (
    <section className="bg-white py-16 sm:py-20" id="tools">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <SectionLabel>Free SEO Utilities</SectionLabel>
            <SectionHeading className="mt-2">Interactive SEO &amp; AI Search Tools</SectionHeading>
            <p className="mt-3 text-slate-500 text-sm sm:text-base max-w-2xl leading-relaxed">
              Run real-time diagnostics directly in your browser. Inspect SERP snippet pixel truncation and score your content&apos;s visibility readiness for Google AI Overviews.
            </p>
          </div>
          <div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors whitespace-nowrap"
            >
              <span>Explore tools page</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <GoogleSnippetPreview />
          <AiSearchReadinessCheck />
        </div>
      </div>
    </section>
  );
}

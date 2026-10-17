import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionLabel, SectionHeading } from "@/components/ui";
import { process as workProcess } from "@/lib/data";

export function ProcessSection() {
  return (
    <section className="bg-slate-50/70 border-y border-slate-100 py-16 sm:py-20" id="process">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <SectionLabel>Workflow &amp; Strategy</SectionLabel>
            <SectionHeading className="mt-2">How I Work: 4-Step SEO Framework</SectionHeading>
            <p className="mt-3 text-slate-500 text-sm sm:text-base max-w-2xl leading-relaxed">
              A clear, disciplined, and transparent methodology engineered to take your website from crawl errors to ranking dominance.
            </p>
          </div>
          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors whitespace-nowrap"
            >
              <span>Explore all services</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workProcess.map((step) => (
            <div
              key={step.step}
              className="relative rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold text-indigo-600/30 group-hover:text-indigo-600 transition-colors font-mono">
                    {step.step}
                  </span>
                  <CheckCircle2 size={18} className="text-indigo-500/50 group-hover:text-indigo-600 transition-colors" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-400 group-hover:text-slate-700 transition-colors">
                <span>Phase {step.step} Deliverable</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

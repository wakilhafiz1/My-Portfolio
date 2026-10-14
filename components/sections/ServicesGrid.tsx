import {
  FileText,
  Wrench,
  Link2,
  Search,
  BarChart2,
  Sparkles,
} from "lucide-react";
import { SectionLabel, SectionHeading } from "@/components/ui";
import { services } from "@/lib/data";

const icons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  onpage: FileText,
  technical: Wrench,
  offpage: Link2,
  keyword: Search,
  analytics: BarChart2,
  ai: Sparkles,
};

function ServiceVisual({ visual }: { visual: string }) {
  if (visual === "onpage") {
    return (
      <div className="flex flex-wrap gap-2 mt-5">
        {["Title tag", "Meta description", "H1 & headings", "Internal links"].map((t) => (
          <span
            key={t}
            className="inline-flex items-center text-[13.5px] font-medium bg-[#F5F7FF] border border-[#E4E8F2] rounded-lg px-3 py-1 text-slate-700"
          >
            <span className="text-emerald-600 font-bold mr-1.5">✓</span>
            {t}
          </span>
        ))}
      </div>
    );
  }
  if (visual === "technical") {
    return (
      <div className="flex flex-wrap gap-2 mt-5">
        {["Crawlable", "Indexable", "Fast & mobile-ready"].map((t) => (
          <span
            key={t}
            className="inline-flex items-center text-[13.5px] font-medium bg-[#F5F7FF] border border-[#E4E8F2] rounded-lg px-3 py-1 text-slate-700"
          >
            <span className="text-emerald-600 font-bold mr-1.5">✓</span>
            {t}
          </span>
        ))}
      </div>
    );
  }
  if (visual === "offpage") {
    return (
      <div className="flex flex-wrap gap-2 mt-5">
        {["Authority", "Trust signals", "Brand mentions"].map((t) => (
          <span
            key={t}
            className="inline-flex items-center text-[13.5px] font-medium bg-[#F5F7FF] border border-[#E4E8F2] rounded-lg px-3 py-1 text-slate-700"
          >
            {t}
          </span>
        ))}
      </div>
    );
  }
  if (visual === "keyword") {
    return (
      <div className="flex flex-wrap gap-2 mt-5">
        {["Informational", "Navigational", "Commercial", "Transactional"].map((t) => (
          <span
            key={t}
            className="inline-flex items-center text-[13.5px] font-medium bg-[#F5F7FF] border border-[#E4E8F2] rounded-lg px-3 py-1 text-slate-700"
          >
            {t}
          </span>
        ))}
      </div>
    );
  }
  if (visual === "analytics") {
    const bars = [18, 26, 24, 38, 46, 58, 72, 90];
    return (
      <div className="mt-5 flex items-end gap-1.5 h-15" role="img" aria-label="Illustrative growth bars">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-indigo-500 to-indigo-300"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    );
  }
  if (visual === "ai") {
    return (
      <div className="flex items-center gap-2.5 flex-wrap mt-4">
        <span className="bg-white border border-[#E4E8F2] rounded-lg px-4 py-2 text-sm font-medium text-slate-800 shadow-xs">Question</span>
        <span className="text-indigo-600 font-bold text-base">→</span>
        <span className="bg-white border border-[#E4E8F2] rounded-lg px-4 py-2 text-sm font-medium text-slate-800 shadow-xs">Clear answer</span>
        <span className="text-indigo-600 font-bold text-base">→</span>
        <span className="bg-white border border-[#E4E8F2] rounded-lg px-4 py-2 text-sm font-medium text-slate-800 shadow-xs">Cited source</span>
      </div>
    );
  }
  return null;
}

export function ServicesGrid() {
  return (
    <section className="bg-white py-16 sm:py-20" id="services">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionLabel>Services</SectionLabel>
        <SectionHeading className="mt-2">What I do</SectionHeading>
        <p className="mt-2 text-slate-500 text-base max-w-2xl">
          The full SEO workflow, from the first audit to monthly reporting.
        </p>

        {/* 6-column bento grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-5">
          {services.map((svc, i) => {
            const Icon = icons[svc.visual];
            const isLast = i === 5;
            const spanClass = isLast
              ? "md:col-span-6 bg-gradient-to-br from-[#F1F0FF] to-white p-7"
              : i === 3 || i === 4
              ? "md:col-span-3 bg-white p-6"
              : "md:col-span-2 bg-white p-6";

            return (
              <div
                key={svc.id}
                className={`rounded-2xl border border-[#E4E8F2] transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg ${spanClass}`}
              >
                {isLast ? (
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF0FF] text-indigo-600 mb-4">
                        <Icon size={22} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{svc.title}</h3>
                      <p className="mt-1 text-sm text-slate-500 max-w-lg leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                    <div className="lg:max-w-md w-full">
                      <ServiceVisual visual={svc.visual} />
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF0FF] text-indigo-600 mb-4">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{svc.title}</h3>
                    <p className="mt-1 text-sm text-slate-500 leading-relaxed min-h-[40px]">
                      {svc.description}
                    </p>
                    <ServiceVisual visual={svc.visual} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

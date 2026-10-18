import { TrendingUp, ArrowRight } from "lucide-react";

interface BeforeAfterData {
  clicks: { before: string; after: string; growth: string };
  impressions: { before: string; after: string; growth: string };
  position: { before: string; after: string; growth: string };
  keyDrivers?: string;
}

interface BeforeAfterWidgetProps {
  data: BeforeAfterData;
  className?: string;
  subtitle?: string;
}

export function BeforeAfterWidget({ data, className = "", subtitle }: BeforeAfterWidgetProps) {
  return (
    <div
      className={`rounded-2xl border border-indigo-500/30 bg-[#080d1a] p-5 sm:p-7 text-white shadow-2xl relative overflow-hidden ${className}`}
    >
      {/* Background ambient glow */}
      <div
        className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-emerald-600/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-6">
          <h3 className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-indigo-400">
            SEO Performance: Before vs After Comparison
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
            {subtitle || "Google Search Console Verified Metrics • 3-Month Sprint Window"}
          </p>
        </div>

        {/* 3-Column Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Clicks */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-xs flex flex-col justify-between">
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Organic Clicks
            </span>
            <div className="my-3 flex items-center justify-center gap-3">
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold uppercase">Before</span>
                <span className="text-xl sm:text-2xl font-black text-slate-300">{data.clicks.before}</span>
              </div>
              <ArrowRight size={14} className="text-indigo-400 shrink-0" />
              <div>
                <span className="block text-[10px] text-emerald-400 font-semibold uppercase">After</span>
                <span className="text-2xl sm:text-3xl font-black text-white">{data.clicks.after}</span>
              </div>
            </div>
            <div className="inline-flex items-center justify-center gap-1 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-[11px] font-bold text-emerald-400">
              <TrendingUp size={12} />
              <span>{data.clicks.growth}</span>
            </div>
          </div>

          {/* Impressions */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-xs flex flex-col justify-between">
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Search Impressions
            </span>
            <div className="my-3 flex items-center justify-center gap-3">
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold uppercase">Before</span>
                <span className="text-xl sm:text-2xl font-black text-slate-300">{data.impressions.before}</span>
              </div>
              <ArrowRight size={14} className="text-indigo-400 shrink-0" />
              <div>
                <span className="block text-[10px] text-emerald-400 font-semibold uppercase">After</span>
                <span className="text-2xl sm:text-3xl font-black text-white">{data.impressions.after}</span>
              </div>
            </div>
            <div className="inline-flex items-center justify-center gap-1 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-[11px] font-bold text-emerald-400">
              <TrendingUp size={12} />
              <span>{data.impressions.growth}</span>
            </div>
          </div>

          {/* Average SERP Position */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-xs flex flex-col justify-between">
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Average SERP Position
            </span>
            <div className="my-3 flex items-center justify-center gap-3">
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold uppercase">Before</span>
                <span className="text-xl sm:text-2xl font-black text-slate-300">{data.position.before}</span>
              </div>
              <ArrowRight size={14} className="text-indigo-400 shrink-0" />
              <div>
                <span className="block text-[10px] text-emerald-400 font-semibold uppercase">After</span>
                <span className="text-2xl sm:text-3xl font-black text-white">{data.position.after}</span>
              </div>
            </div>
            <div className="inline-flex items-center justify-center gap-1 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-[11px] font-bold text-emerald-400">
              <TrendingUp size={12} />
              <span>{data.position.growth}</span>
            </div>
          </div>
        </div>

        {/* Footer Key Drivers Strip */}
        {data.keyDrivers && (
          <div className="mt-4 pt-3.5 border-t border-white/10 text-center">
            <span className="text-[11px] font-semibold text-slate-400 tracking-wide">
              <strong className="text-indigo-400 uppercase">Key Drivers:</strong> {data.keyDrivers}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

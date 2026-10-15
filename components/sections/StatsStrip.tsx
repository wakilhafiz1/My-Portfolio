import { stats } from "@/lib/data";

export function StatsStrip() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-slate-100 rounded-2xl overflow-hidden">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-4 sm:px-6 py-5 sm:py-6 ${
                idx < 2 ? "border-b border-slate-100 md:border-b-0" : ""
              } ${
                idx % 2 === 0 ? "border-r border-slate-100 md:border-r-0" : ""
              } ${
                idx < stats.length - 1 ? "md:border-r md:border-slate-100" : ""
              }`}
            >
              <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

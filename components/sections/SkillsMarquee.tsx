import { marqueeSkills } from "@/lib/data";

export function SkillsMarquee() {
  // Duplicate items for seamless loop
  const items = [...marqueeSkills, ...marqueeSkills];

  return (
    <div
      className="border-y border-slate-100 bg-slate-50 py-3 overflow-hidden"
      aria-hidden="true"
    >
      <div className="animate-marquee">
        {items.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="flex items-center gap-3 px-4 text-sm font-medium text-slate-400 whitespace-nowrap"
          >
            <span className="text-indigo-200 text-lg" aria-hidden="true">✦</span>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

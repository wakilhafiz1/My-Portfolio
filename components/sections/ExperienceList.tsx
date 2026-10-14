import { SectionLabel, SectionHeading } from "@/components/ui";
import { experience } from "@/lib/data";

export function ExperienceList() {
  return (
    <section className="bg-white py-16 sm:py-20" id="experience">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionLabel>Experience</SectionLabel>
        <SectionHeading className="mt-2">Where I&apos;ve worked</SectionHeading>

        <div className="mt-8 divide-y divide-slate-100">
          {experience.map((job) => (
            <div
              key={job.id}
              className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between py-5 px-4 -mx-4 gap-1 rounded-2xl transition-all duration-200 hover:bg-slate-50/90 hover:translate-x-1"
            >
              <div>
                <p className="font-semibold text-slate-900">{job.role}</p>
                <p className="text-sm text-slate-500">{job.company}</p>
              </div>
              <p className="text-sm text-slate-400 sm:text-right whitespace-nowrap">
                {job.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

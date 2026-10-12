import { SectionLabel, SectionHeading, Chip } from "@/components/ui";
import { skills } from "@/lib/data";

export function ToolsChips() {
  return (
    <section className="bg-white py-16 sm:py-20" id="tools">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionLabel>Toolkit</SectionLabel>
        <SectionHeading className="mt-2">Tools &amp; technology</SectionHeading>

        <div className="mt-6 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Chip key={skill}>{skill}</Chip>
          ))}
        </div>
      </div>
    </section>
  );
}

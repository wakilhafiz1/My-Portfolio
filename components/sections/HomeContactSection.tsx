import { SectionLabel, SectionHeading } from "@/components/ui";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { ContactForm } from "@/components/sections/ContactForm";

export function HomeContactSection() {
  return (
    <section className="bg-slate-50/80 border-t border-slate-100 py-16 sm:py-20" id="contact">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <SectionLabel>Get In Touch</SectionLabel>
          <SectionHeading className="mt-2">Let&apos;s Talk About Your Growth</SectionHeading>
          <p className="mt-3 text-slate-500 text-sm sm:text-base max-w-2xl leading-relaxed">
            Tell me about your website, your current indexing challenges, or your organic growth targets. I&apos;ll personally review your setup and get back to you with actionable recommendations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <ContactInfo />
          </div>
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

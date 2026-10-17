import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { person, courses, education, language, skills } from "@/lib/data";
import { SectionLabel, SectionHeading, Chip } from "@/components/ui";
import { GraduationCap, Award, BookOpen, Layers } from "lucide-react";
import portraitPhoto from "@/public/images/sayed.jpg";

import { getPageSeo, getMediaAlt } from "@/lib/admin-store";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("about");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.canonical || "/about" },
    openGraph: {
      url: `${siteUrl}/about`,
      title: seo.title,
      description: seo.description,
      images: [{ url: seo.ogImage || "/opengraph-image", width: 1200, height: 630 }],
    },
    robots: seo.robots || "index, follow",
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
  ],
};

const courseIcons = [Award, BookOpen, Layers, GraduationCap];

export default async function AboutPage() {
  const aboutAlt = await getMediaAlt(
    "about-portrait",
    "Sayed Waqilul Hafiz, SEO expert and digital marketer in Dhaka"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top Bio Section with Portrait */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-slate-100">
                <Image
                  src={portraitPhoto}
                  alt={aboutAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionLabel>About me</SectionLabel>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                About me
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
                SEO and digital marketing professional with experience in on-page, technical and off-page SEO, keyword research, audits, competitor analysis and content optimisation. I&apos;m now expanding into AEO, GEO, AI search optimisation and AI automation, to combine SEO with emerging AI-powered search.
              </p>
              <p className="mt-3 text-sm font-medium text-slate-500">
                Based in Mirpur-2, Dhaka, Bangladesh.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
                >
                  Contact me
                </Link>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={person.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Courses & Certifications */}
          <div className="mt-20">
            <SectionLabel>Learning</SectionLabel>
            <SectionHeading className="mt-2">Courses &amp; certifications</SectionHeading>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {courses.map((course, i) => {
                const IconComponent = courseIcons[i % courseIcons.length];
                return (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs flex items-start gap-4"
                  >
                    <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-indigo-600">
                      <IconComponent size={22} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {course.institution}
                      </p>
                      <p className="mt-1 text-xs font-bold text-slate-900">
                        {course.year}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education & Languages & Skills */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <SectionHeading className="text-2xl sm:text-3xl">Education</SectionHeading>
              <div className="mt-6 divide-y divide-[#E4E8F2] border-t border-b border-[#E4E8F2]">
                {education.map((edu, idx) => (
                  <div key={idx} className="py-4 flex justify-between items-baseline gap-4">
                    <div>
                      <h4 className="text-base font-bold text-slate-900">{edu.degree}</h4>
                      <p className="text-sm text-slate-500">{edu.institution}</p>
                    </div>
                    <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                      {edu.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading className="text-2xl sm:text-3xl">Languages &amp; Skills</SectionHeading>
              <div className="mt-6 border-t border-b border-[#E4E8F2] py-4">
                <h4 className="text-base font-bold text-slate-900">{language.name}</h4>
                <p className="text-sm text-slate-500 mt-0.5">
                  Reading: {language.reading} · Writing: {language.writing} · Speaking: {language.speaking}
                </p>
              </div>

              <h4 className="mt-8 text-sm font-bold uppercase tracking-wider text-slate-400">
                Core Competencies
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { person, courses, education, language, skills } from "@/lib/data";
import { SectionLabel, SectionHeading, Chip } from "@/components/ui";
import { GraduationCap, Award, BookOpen, Layers, MapPin, Mail, Languages, Sparkles } from "lucide-react";
import { LinkedInIcon, FacebookIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import portraitPhoto from "@/public/images/sayed.jpg";
import { getPageSeo, getMediaAlt } from "@/lib/admin-store";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("about");
  return {
    title: seo.title,
    description: seo.description,
    keywords: [
      "Wakil Hafiz",
      "Sayed Waqilul Hafiz",
      "SEO Expert",
      "Technical SEO",
      "Digital Marketing",
      "Local SEO",
      "Ecommerce SEO",
    ],
    alternates: { canonical: seo.canonical || "/about" },
    openGraph: {
      url: `${siteUrl}/about`,
      title: seo.title,
      description: seo.description,
      images: [{ url: seo.ogImage || "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage || "/opengraph-image"],
    },
    robots: seo.robots || "index, follow",
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Sayed Waqilul Hafiz",
      alternateName: ["Wakil Hafiz", "Sayed Hafiz", "Waqil Hafiz"],
      jobTitle: ["SEO Expert", "SEO Specialist", "AI-Search Strategist"],
      description:
        "Sayed Waqilul Hafiz (Wakil Hafiz) is an expert SEO Expert, Technical SEO Specialist, and AI-Search Strategist in Dhaka specializing in technical SEO, organic traffic growth, AEO, and GEO.",
      url: `${siteUrl}/about`,
      image: `${siteUrl}/images/sayed.jpg`,
      knowsAbout: [
        "Search Engine Optimization (SEO)",
        "Technical SEO",
        "On-page SEO",
        "Off-page SEO",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "Core Web Vitals",
        "Google Search Console",
        "Google Analytics 4",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
    },
    {
      "@type": ["WebPage", "AboutPage"],
      "@id": `${siteUrl}/about#webpage`,
      url: `${siteUrl}/about`,
      name: "About Sayed Waqilul Hafiz — Expert SEO & AI-Search Strategist",
      description:
        "Learn about Sayed Waqilul Hafiz (Wakil Hafiz), expert SEO & AI-Search Strategist in Dhaka. Discover his background in physics, career milestones & expertise.",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
        ],
      },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
      ],
    },
  ],
};

const courseIcons = [Award, BookOpen, Layers, GraduationCap];

export default async function AboutPage() {
  const aboutAlt = await getMediaAlt(
    "about-portrait",
    "Sayed Waqilul Hafiz (Wakil Hafiz) — Professional SEO & AI-Search Strategist in Dhaka, Bangladesh"
  );

  // Group skills into SEO core priority and supporting tools/tech
  const seoSkillsList = [
    "On-page SEO",
    "Technical SEO",
    "Off-page SEO",
    "AEO & GEO Optimization",
    "AI Search Optimization",
    "Entity and Semantic SEO",
    "AI-Friendly Content",
    "Google Search Console",
    "Google Analytics",
    "Keyword Research & Mapping",
    "Internal Linking",
    "SEO Reporting",
  ];

  const otherSkillsList = [
    "AI Automation",
    "Social Media Marketing",
    "WordPress",
    "HTML",
    "CSS",
    "JavaScript",
    "Bootstrap",
    "React",
  ];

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
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                About Sayed Waqilul Hafiz — SEO Expert &amp; Specialist
              </h1>

              {/* Justified Bio text */}
              <div className="mt-6 space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed text-justify [text-align-last:left]">
                <p>
                  <strong>Sayed Waqilul Hafiz (Wakil Hafiz)</strong> is an SEO Expert, Technical SEO Specialist, and AI-Search Strategist based in Mirpur-2, Dhaka, Bangladesh. With a strong analytical foundation holding a BSc in Physics, he approaches search engine optimization with scientific rigor, mathematical keyword clustering, data forensics, and deep algorithmic understanding.
                </p>
                <p>
                  As an active SEO Executive at ScaleUp Ads Agency, he directs end-to-end organic search campaigns across technical SEO audits, crawl budget architecture, indexation recovery, on-page semantic clustering, and high-authority link acquisition. He has successfully engineered a +211% organic click increase and +529% impression spike in competitive international healthcare and enterprise markets.
                </p>
                <p>
                  At the cutting edge of search evolution, Sayed specializes in Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and AI Overviews readiness—ensuring modern brands achieve top SERP rankings while earning trusted source citations in Google AI Overviews, Perplexity AI, ChatGPT Search, and Claude.
                </p>
              </div>

              {/* Location Badge */}
              <div className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-500">
                <MapPin size={16} className="text-indigo-600 shrink-0" />
                <span>Based in Mirpur-2, Dhaka, Bangladesh ({person.timezone})</span>
              </div>

              {/* Contact & Social Profile Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <Mail size={16} />
                  <span>Contact me</span>
                </Link>

                <a
                  href={person.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50/80 px-5 py-2.5 text-sm font-semibold text-emerald-800 shadow-2xs hover:bg-emerald-500 hover:text-white hover:border-emerald-500 hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs hover:border-indigo-300 hover:bg-indigo-50/80 hover:text-indigo-600 hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={person.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs hover:border-blue-300 hover:bg-blue-50/80 hover:text-blue-600 hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <FacebookIcon size={16} />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Courses & Certifications */}
          <div className="mt-20">
            <SectionLabel>Professional Training</SectionLabel>
            <SectionHeading className="mt-2">Courses &amp; certifications</SectionHeading>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {courses.map((course, i) => {
                const IconComponent = courseIcons[i % courseIcons.length];
                return (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs flex items-start gap-4 hover:border-indigo-200 hover:shadow-sm transition-all"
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

          {/* Education & Languages & Skills Grid */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Education: Only 3 course names in clean modern cards */}
            <div>
              <SectionLabel>Academic Background</SectionLabel>
              <SectionHeading className="text-2xl sm:text-3xl mt-1">Education</SectionHeading>
              <p className="mt-2 text-sm text-slate-500">
                Academic qualifications and foundational coursework.
              </p>

              <div className="mt-6 space-y-3.5">
                {education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="group flex items-center justify-between gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-2xs hover:border-indigo-300 hover:shadow-xs hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <GraduationCap size={20} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {edu.degree}
                        </h4>
                        {edu.group && (
                          <p className="text-xs font-semibold text-slate-500 mt-0.5">
                            {edu.group}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 text-[11.5px] font-semibold px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-slate-600">
                      {edu.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages & Skills with SEO priority */}
            <div>
              <SectionLabel>Capabilities</SectionLabel>
              <SectionHeading className="text-2xl sm:text-3xl mt-1">Languages &amp; Skills</SectionHeading>
              
              {/* Language Card */}
              <div className="mt-6 rounded-2xl border border-[#E4E8F2] bg-white p-4.5 shadow-2xs">
                <div className="flex items-center gap-3 mb-2">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <Languages size={18} />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{language.name} Proficiency</h4>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600 mt-2">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70">
                    Reading: <b className="text-slate-900">{language.reading}</b>
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70">
                    Writing: <b className="text-slate-900">{language.writing}</b>
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70">
                    Speaking: <b className="text-slate-900">{language.speaking}</b>
                  </span>
                </div>
              </div>

              {/* Skills with SEO Priority First */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <Sparkles size={14} className="text-indigo-600" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      SEO &amp; AI Search Core (Primary Focus)
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {seoSkillsList.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50/60 px-3.5 py-1.5 text-xs font-semibold text-indigo-900 shadow-2xs hover:bg-indigo-600 hover:text-white hover:border-indigo-600 hover:-translate-y-0.5 transition-all cursor-default"
                      >
                        <span className="text-indigo-500 font-bold text-[10px]">✦</span>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Marketing, Tools &amp; Web Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {otherSkillsList.map((skill) => (
                      <Chip key={skill}>{skill}</Chip>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { experience } from "@/lib/data";
import { SectionLabel } from "@/components/ui";

import { getPageSeo } from "@/lib/admin-store";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("experience");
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
    alternates: { canonical: seo.canonical || "/experience" },
    openGraph: {
      url: `${siteUrl}/experience`,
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
      url: `${siteUrl}/experience`,
      knowsAbout: [
        "Search Engine Optimization (SEO)",
        "Technical SEO Auditing",
        "On-Page Optimization",
        "Off-Page Link Building",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "Google Search Console",
        "Google Analytics 4",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Experience", item: `${siteUrl}/experience` },
      ],
    },
  ],
};

export default function ExperiencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Career &amp; Growth</SectionLabel>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Professional SEO Career &amp; Experience
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Professional track record of Sayed Waqilul Hafiz (Wakil Hafiz) as an SEO Expert and Technical SEO Specialist executing data-driven organic growth and AI search optimization.
          </p>

          <div className="mt-12 relative border-l-2 border-[#E4E8F2] ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-12">
            {experience.map((job) => (
              <div key={job.id} className="relative">
                {/* Node indicator */}
                <div className="absolute -left-[33px] sm:-left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-indigo-600 bg-white" />

                <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 sm:p-7 shadow-xs">
                  <span className="text-xs font-bold text-indigo-600 tracking-wide uppercase">
                    {job.period}
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">
                    {job.role}
                  </h2>
                  <p className="text-sm font-medium text-slate-500">
                    {job.company}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {job.bullets.map((b, i) => (
                      <li key={i} className="flex items-start text-sm text-slate-600 leading-relaxed">
                        <span className="text-indigo-500 mr-2 font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

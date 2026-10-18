import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SectionLabel, SectionHeading, Card } from "@/components/ui";
import { allServices, process as workProcess } from "@/lib/data";
import { ClosingCta } from "@/components/sections/ClosingCta";
import {
  FileText, Wrench, Link2, Search, BarChart2, Sparkles,
} from "lucide-react";

import { getPageSeo } from "@/lib/admin-store";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("services");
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
    alternates: { canonical: seo.canonical || "/services" },
    openGraph: {
      url: `${siteUrl}/services`,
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
      url: `${siteUrl}/services`,
      knowsAbout: [
        "Search Engine Optimization (SEO)",
        "Technical SEO",
        "On-page SEO",
        "Off-page SEO",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "E-Commerce SEO",
        "Local SEO",
      ],
    },
    {
      "@type": "Service",
      name: "Professional SEO Services & AI Search Strategy",
      provider: { "@id": `${siteUrl}/#person` },
      serviceType: "Search Engine Optimization",
      areaServed: "Global",
      description:
        "High-impact technical SEO, on-page semantic architecture, off-page authority building, and AEO/GEO optimization provided by Sayed Waqilul Hafiz (Wakil Hafiz).",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/services#webpage`,
      url: `${siteUrl}/services`,
      name: "Professional SEO Services & AI Search Strategy — Sayed Waqilul Hafiz",
      description:
        "High-impact technical SEO, on-page semantic architecture, off-page authority building, and AEO/GEO optimization provided by Sayed Waqilul Hafiz (Wakil Hafiz).",
      isPartOf: { "@id": `${siteUrl}/#website` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
        ],
      },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
      ],
    },
  ],
};

const icons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  onpage: FileText,
  technical: Wrench,
  offpage: Link2,
  keyword: Search,
  analytics: BarChart2,
  ai: Sparkles,
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Page header */}
      <section className="bg-white pt-14 pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Services</SectionLabel>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Professional SEO Services &amp; AI Search Strategy
          </h1>
          <p className="mt-4 text-slate-600 max-w-3xl text-base sm:text-lg leading-relaxed">
            Data-driven search engine optimization, technical crawl audits, and generative AI search (AEO &amp; GEO) engineered by Sayed Waqilul Hafiz (Wakil Hafiz) — SEO Expert and Technical SEO Specialist.
          </p>
        </div>
      </section>

      {/* Service cards */}
      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServices.map((svc) => {
              const Icon = icons[svc.visual] || Sparkles;
              return (
                <Card
                  key={svc.id}
                  id={svc.id}
                  className="flex flex-col scroll-mt-24 transition-all duration-300 target:ring-2 target:ring-indigo-600 target:ring-offset-4"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-4">
                    <Icon size={20} />
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900">{svc.title}</h2>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed flex-1">
                    {svc.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-slate-600">
                        <Check size={14} className="text-indigo-500 flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-step process */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Process</SectionLabel>
          <SectionHeading className="mt-2">How it works</SectionHeading>
          <p className="mt-3 text-slate-500 text-sm">
            A clear, repeatable framework for every project.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workProcess.map((step) => (
              <div key={step.step} className="relative">
                <p className="text-4xl font-extrabold text-indigo-100">{step.step}</p>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}

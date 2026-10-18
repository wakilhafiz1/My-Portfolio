import type { Metadata } from "next";
import { GoogleSnippetPreview } from "@/components/sections/GoogleSnippetPreview";
import { AiSearchReadinessCheck } from "@/components/sections/AiSearchReadinessCheck";
import { SectionLabel } from "@/components/ui";

import { getPageSeo } from "@/lib/admin-store";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("tools");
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
    alternates: { canonical: seo.canonical || "/tools" },
    openGraph: {
      url: `${siteUrl}/tools`,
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
      url: `${siteUrl}/tools`,
    },
    {
      "@type": "SoftwareApplication",
      name: "Free SEO SERP & AI Search Audit Tools",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web Browser",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      creator: { "@id": `${siteUrl}/#person` },
      description:
        "Free browser-based SEO tools by Sayed Waqilul Hafiz: test Google SERP snippet character limits, analyze click rates, and audit AI answer engine readiness.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Free Tools", item: `${siteUrl}/tools` },
      ],
    },
  ],
};

export default function ToolsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Audit Utilities</SectionLabel>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Free SEO &amp; AI-Search Audit Tools
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Free browser-based audit utilities built by Sayed Waqilul Hafiz (Wakil Hafiz) — SEO Expert &amp; AI-Search Strategist. Test SERP snippet lengths and check AI answer engine readiness in real time.
          </p>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <GoogleSnippetPreview />
            <AiSearchReadinessCheck />
          </div>
        </div>
      </div>
    </>
  );
}

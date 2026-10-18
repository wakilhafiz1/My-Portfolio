import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { SectionLabel } from "@/components/ui";

import { getPageSeo, getMediaAlt } from "@/lib/admin-store";
import { person } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("contact");
  return {
    title: seo.title,
    description: seo.description,
    keywords: [
      "Wakil Hafiz",
      "Sayed Waqilul Hafiz",
      "SEO Strategist",
      "AI Search Expert",
      "GEO",
      "AEO",
    ],
    alternates: { canonical: seo.canonical || "/contact" },
    openGraph: {
      url: `${siteUrl}/contact`,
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
      jobTitle: "SEO & AI-Search Strategist",
      url: `${siteUrl}/contact`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${siteUrl}/contact` },
      ],
    },
  ],
};

export default async function ContactPage() {
  const contactAlt = await getMediaAlt(
    "contact-avatar",
    "Sayed Waqilul Hafiz (Wakil Hafiz) — Contact Avatar & Free SEO Audit"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Contact</SectionLabel>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Let&apos;s talk about your growth.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl leading-relaxed">
            Tell me about your website and what you want to achieve. I&apos;ll review it and come back with a clear next step.
          </p>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <ContactInfo imageAlt={contactAlt} />
            </div>
            <div className="lg:col-span-6 sticky top-24">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

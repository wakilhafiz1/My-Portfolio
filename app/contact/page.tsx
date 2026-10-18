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
      "SEO Expert",
      "Technical SEO",
      "Digital Marketing",
      "Local SEO",
      "Ecommerce SEO",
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
      jobTitle: ["SEO Expert", "SEO Specialist", "AI-Search Strategist"],
      url: `${siteUrl}/contact`,
    },
    {
      "@type": "ContactPage",
      name: "Contact Sayed Waqilul Hafiz — SEO Expert & Specialist",
      url: `${siteUrl}/contact`,
      description:
        "Get in touch with Sayed Waqilul Hafiz (Wakil Hafiz) for expert SEO consulting, technical audits, AEO/GEO readiness, and scalable organic growth solutions.",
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
          <SectionLabel>Get in Touch</SectionLabel>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Contact SEO Expert &amp; Claim Your Free Audit
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Ready to scale your organic search traffic, outrank competitors, and dominate Google AI Overviews? Contact Sayed Waqilul Hafiz (Wakil Hafiz) today for an in-depth website audit and customized SEO growth strategy.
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

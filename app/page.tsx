import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { InteractiveToolsSection } from "@/components/sections/InteractiveToolsSection";
import { ToolsChips } from "@/components/sections/ToolsChips";
import { HomeContactSection } from "@/components/sections/HomeContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { person, faqItems } from "@/lib/data";

import { getPageSeo, getMediaAlt } from "@/lib/admin-store";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("home");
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
    alternates: { canonical: seo.canonical || "/" },
    openGraph: {
      url: siteUrl,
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
      name: person.name,
      alternateName: ["Wakil Hafiz", "Sayed Hafiz", "Waqil Hafiz"],
      jobTitle: ["Top SEO Expert", "Technical SEO Specialist", "AI-Search Strategist"],
      description:
        "Sayed Waqilul Hafiz (Wakil Hafiz) is a Top SEO Expert, Technical SEO Specialist, and AI-Search Strategist in Dhaka, Bangladesh specializing in technical SEO audits, high-impact organic growth, AEO, and GEO.",
      email: person.email,
      telephone: person.phone,
      url: siteUrl,
      image: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#personimage`,
        url: `${siteUrl}/images/sayed.jpg`,
        caption: "Sayed Waqilul Hafiz — Top SEO Expert & AI Search Strategist",
      },
      sameAs: [
        person.linkedin,
        person.facebook,
        "https://github.com/wakilhafiz1",
      ],
      knowsAbout: [
        "Search Engine Optimization (SEO)",
        "Technical SEO",
        "On-page SEO",
        "Off-page SEO",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "AI Search Optimization",
        "Google AI Overviews",
        "Perplexity AI",
        "Google Search Console",
        "Google Analytics 4 (GA4)",
        "Core Web Vitals",
        "Semantic SEO",
        "Entity SEO",
        "E-Commerce SEO",
        "Local SEO",
      ],
      worksFor: {
        "@type": "Organization",
        name: "ScaleUp Ads Agency",
        url: siteUrl,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Sayed Waqilul Hafiz",
      alternateName: [
        "Wakil Hafiz",
        "Sayed Waqilul Hafiz — Top SEO Expert & AI Search Strategist",
      ],
      url: siteUrl,
      description:
        "Official portfolio and professional SEO services of Sayed Waqilul Hafiz (Wakil Hafiz) — Top SEO Expert and AI-Search Strategist.",
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": ["WebPage", "ProfilePage"],
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Sayed Waqilul Hafiz — Top SEO Expert & AI Search Strategist",
      description:
        "Top SEO Expert Sayed Waqilul Hafiz (Wakil Hafiz) in Dhaka. Specialized in technical SEO audits, proven organic growth, AEO, GEO and AI search optimization.",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      primaryImageOfPage: { "@id": `${siteUrl}/#personimage` },
      breadcrumb: { "@id": `${siteUrl}/#breadcrumb` },
      inLanguage: "en-US",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#service-seo`,
      name: "Professional SEO Services & AI Search Optimization",
      serviceType: "Search Engine Optimization (SEO) & AI Search Strategy (AEO/GEO)",
      provider: { "@id": `${siteUrl}/#person` },
      areaServed: "Worldwide",
      description:
        "High-impact technical SEO audits, semantic topical architecture, Core Web Vitals optimization, and generative engine optimization (AEO/GEO) provided by Sayed Waqilul Hafiz.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SEO & AI Search Capabilities",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Technical SEO & Crawl Architecture",
              description:
                "Comprehensive technical audits, crawl budget optimization, indexation recovery, and schema markup.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI Search Optimization (AEO & GEO)",
              description:
                "Generative engine optimization for citations across Google AI Overviews, Perplexity AI, and ChatGPT.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "On-Page SEO & Semantic Architecture",
              description:
                "Entity-first on-page optimization, search intent matching, and topical cluster authority.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "E-Commerce & Local SEO Growth",
              description:
                "Scalable organic search visibility and revenue growth for global brands and local businesses.",
            },
          },
        ],
      },
    },
    {
      "@type": "BlogPosting",
      "@id": `${siteUrl}/blog/aeo-geo-future-of-seo#article`,
      headline: "AEO & GEO: The Future of SEO in the Age of AI Search",
      name: "AEO & GEO: The Future of SEO in the Age of AI Search",
      description:
        "Learn how Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) are shaping the future of organic search, AI overviews, and citations.",
      image: [`${siteUrl}/opengraph-image`],
      datePublished: "2026-01-15T09:00:00+06:00",
      dateModified: "2026-03-01T12:00:00+06:00",
      author: { "@id": `${siteUrl}/#person` },
      publisher: { "@id": `${siteUrl}/#person` },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${siteUrl}/blog/aeo-geo-future-of-seo`,
      },
      url: `${siteUrl}/blog/aeo-geo-future-of-seo`,
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default async function HomePage() {
  const heroAlt = await getMediaAlt(
    "hero-portrait",
    "Sayed Waqilul Hafiz — SEO Expert and Digital Marketer, Dhaka, Bangladesh"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection imageAlt={heroAlt} />
      <SkillsMarquee />
      <StatsStrip />
      <ServicesGrid />
      <ProcessSection />
      <ExperienceList />
      <InteractiveToolsSection />
      <ToolsChips />
      <HomeContactSection />
      <FaqSection />
      <ClosingCta />
    </>
  );
}

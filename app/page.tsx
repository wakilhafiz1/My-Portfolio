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
      jobTitle: ["SEO Expert", "SEO Specialist", "AI-Search Strategist"],
      description:
        "Sayed Waqilul Hafiz (Wakil Hafiz) is an expert SEO Expert, Technical SEO Specialist, and AI-Search Strategist in Dhaka, Bangladesh specializing in technical SEO, organic traffic growth, AEO, and GEO.",
      email: person.email,
      url: siteUrl,
      image: `${siteUrl}/images/sayed.jpg`,
      sameAs: [person.linkedin, person.facebook],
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
      ],
      worksFor: {
        "@type": "Organization",
        name: "ScaleUp Ads Agency",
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
      name: "Sayed Waqilul Hafiz — SEO & AI-Search Strategist",
      alternateName: "Wakil Hafiz Portfolio",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "BreadcrumbList",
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

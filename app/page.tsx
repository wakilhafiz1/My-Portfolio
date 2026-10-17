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
    alternates: { canonical: seo.canonical || "/" },
    openGraph: {
      url: siteUrl,
      title: seo.title,
      description: seo.description,
      images: [{ url: seo.ogImage || "/opengraph-image", width: 1200, height: 630 }],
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
      jobTitle: person.title,
      email: person.email,
      url: siteUrl,
      image: `${siteUrl}/images/sayed.jpg`,
      sameAs: [person.linkedin, person.facebook],
      knowsAbout: [
        "SEO",
        "Technical SEO",
        "On-page SEO",
        "Off-page SEO",
        "AEO",
        "GEO",
        "AI search optimization",
        "Google Search Console",
        "Google Analytics",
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
      name: person.name,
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

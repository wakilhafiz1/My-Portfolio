import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { ToolsChips } from "@/components/sections/ToolsChips";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { person, faqItems } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export const metadata: Metadata = {
  title: "Sayed Waqilul Hafiz — SEO Expert & Digital Marketer",
  description:
    "Sayed Waqilul Hafiz is an SEO expert in Dhaka, Bangladesh. On-page, technical and off-page SEO, keyword research, AEO, GEO and AI search optimisation.",
  alternates: { canonical: "/" },
  openGraph: { url: siteUrl },
};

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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <SkillsMarquee />
      <StatsStrip />
      <ServicesGrid />
      <ExperienceList />
      <ToolsChips />
      <FaqSection />
      <ClosingCta />
    </>
  );
}

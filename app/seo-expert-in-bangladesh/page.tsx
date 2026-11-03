import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Shield,
  Star,
  Award,
  Globe,
  TrendingUp,
  MapPin,
  Bot,
  Zap,
  Phone,
  Mail,
  MessageSquare,
  FileText,
  Search,
  Cpu,
  Layers,
  BarChart3,
  ExternalLink,
} from "lucide-react";
import portraitPhoto from "@/public/images/sayed.jpg";
import { person, caseStudiesList } from "@/lib/data";
import { AuditForm } from "@/components/seo-expert/AuditForm";
import { ServiceCards } from "@/components/seo-expert/ServiceCards";
import { ComparisonTable } from "@/components/seo-expert/ComparisonTable";
import { StrategyTimeline } from "@/components/seo-expert/StrategyTimeline";
import { ResultsGrid } from "@/components/seo-expert/ResultsGrid";
import { FaqAccordion } from "@/components/seo-expert/FaqAccordion";
import { seoExpertFaqs } from "@/components/seo-expert/faqData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";
const pageUrl = `${siteUrl}/seo-expert-in-bangladesh`;

export async function generateMetadata(): Promise<Metadata> {
  const title = "Best SEO Expert in Bangladesh — Sayed Waqilul Hafiz | AIO, AEO & GEO Specialist";
  const description =
    "Looking for the best SEO expert in Bangladesh? Sayed Waqilul Hafiz (Wakil Hafiz) delivers top Google rankings, technical SEO audits, Core Web Vitals, and AI search (AEO/GEO) visibility for businesses in Bangladesh and worldwide.";

  return {
    title,
    description,
    keywords: [
      "SEO Expert in Bangladesh",
      "Best SEO Expert in Bangladesh",
      "Top SEO Expert in Bangladesh",
      "SEO Specialist Bangladesh",
      "Technical SEO Expert in Dhaka",
      "AEO Expert in Bangladesh",
      "GEO Specialist Bangladesh",
      "AI Search Optimization Bangladesh",
      "Wakil Hafiz",
      "Sayed Waqilul Hafiz",
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: pageUrl,
      siteName: "Sayed Waqilul Hafiz",
      title,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Sayed Waqilul Hafiz — Best SEO Expert in Bangladesh",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Best SEO Expert in Bangladesh — Sayed Waqilul Hafiz",
      description:
        "Comprehensive landing page and profile of Sayed Waqilul Hafiz (Wakil Hafiz), leading SEO expert and AI-search strategist in Bangladesh.",
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      inLanguage: "en-US",
      mainEntity: {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: person.name,
        alternateName: ["Wakil Hafiz", "Sayed Hafiz", "Waqil Hafiz"],
        jobTitle: [
          "Best SEO Expert in Bangladesh",
          "SEO Specialist",
          "Technical SEO Strategist",
          "AI Search & AEO Specialist",
        ],
        description:
          "Sayed Waqilul Hafiz (Wakil Hafiz) is an accomplished SEO expert in Bangladesh specializing in technical SEO audits, semantic topical clusters, Core Web Vitals, and Generative Engine Optimization (GEO).",
        email: person.email,
        telephone: person.phone,
        url: siteUrl,
        image: `${siteUrl}/images/sayed.jpg`,
        sameAs: [
          person.linkedin,
          person.facebook,
          "https://github.com/wakilhafiz1",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mirpur-2, Dhaka",
          addressRegion: "Dhaka",
          addressCountry: "BD",
        },
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${pageUrl}#service`,
      name: "Sayed Waqilul Hafiz — SEO Expert in Bangladesh",
      url: pageUrl,
      logo: `${siteUrl}/icon-512.png`,
      image: `${siteUrl}/images/sayed.jpg`,
      description:
        "Professional search engine optimization, technical SEO audits, AEO, GEO, and high-impact organic search growth services delivered by Sayed Waqilul Hafiz in Bangladesh.",
      telephone: person.phone,
      email: person.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mirpur-2",
        addressLocality: "Dhaka",
        postalCode: "1216",
        addressCountry: "BD",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 23.8067,
        longitude: 90.3687,
      },
      priceRange: "$$",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "21:00",
        },
      ],
      areaServed: [
        { "@type": "Country", name: "Bangladesh" },
        { "@type": "City", name: "Dhaka" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "Germany" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: seoExpertFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "SEO Expert in Bangladesh",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function SeoExpertBangladeshPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        {/* ============================================================
            HERO SECTION
            ============================================================ */}
        <section className="relative overflow-hidden pt-8 pb-16 sm:py-20 lg:py-24 border-b border-slate-100 dark:border-slate-800">
          <div className="glow-bg" aria-hidden="true" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Headline & CTAs */}
              <div className="lg:col-span-7">
                {/* Eyebrow Badge */}
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/90 dark:border-indigo-900/60 bg-indigo-50/80 dark:bg-indigo-950/40 px-4 py-1.5 shadow-2xs backdrop-blur-xs">
                  <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="text-xs sm:text-[13px] font-bold text-indigo-900 dark:text-indigo-300">
                    Best SEO Expert in Bangladesh · AIO, AEO &amp; GEO Specialist
                  </span>
                </div>

                {/* Main H1 */}
                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white mb-6">
                  Best SEO Expert in Bangladesh for{" "}
                  <span className="hero-gradient-text">Google Rankings</span> and{" "}
                  <span className="hero-gradient-text">AI Search Visibility</span>
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-xl text-justify [text-align-last:left]">
                  Scale your organic inbound pipeline and dominate modern search engines with{" "}
                  <strong className="font-bold text-slate-900 dark:text-white">Sayed Waqilul Hafiz (Wakil Hafiz)</strong>. Combining physics-grounded data forensics, deep technical crawl architecture, Core Web Vitals optimization, and generative AI search readiness (Google AI Overviews, ChatGPT, Perplexity).
                </p>

                {/* CTAs Row */}
                <div className="flex flex-wrap items-center gap-3 mb-10">
                  <a
                    href="#free-audit"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white px-6 py-3.5 text-sm sm:text-base font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <span>Claim Free SEO Audit</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 px-6 py-3.5 text-sm sm:text-base font-semibold shadow-xs hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <span>Work With Wakil</span>
                  </Link>

                  <a
                    href={person.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-300/80 dark:border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 px-5 py-3.5 text-sm sm:text-base font-semibold shadow-xs hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>

                {/* Trust Proof Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex flex-col">
                    <span className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                      100%
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      White-Hat SEO
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg sm:text-xl font-extrabold text-indigo-600 dark:text-indigo-400">
                      +211%
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      Organic Click Surge
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                      AEO · GEO
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      AI Search Ready
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                      Dhaka, BD
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      Global Delivery
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Profile Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xl shadow-slate-200/50 dark:shadow-none">
                  {/* Photo with rounded framing */}
                  <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 mb-5">
                    <Image
                      src={portraitPhoto}
                      alt="Sayed Waqilul Hafiz — Best SEO Expert in Bangladesh"
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700 shadow-xs">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Accepting Projects</span>
                    </div>
                  </div>

                  {/* Profile Meta */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        Sayed Waqilul Hafiz
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          5.0 (Client Rated)
                        </span>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      SEO Executive at ScaleUp Ads Agency · AI Search Strategist
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pt-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      <span>Mirpur-2, Dhaka, Bangladesh (Available Worldwide)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 1: FREE SEO AUDIT LEAD MAGNET
            ============================================================ */}
        <section id="free-audit" className="py-16 sm:py-20 bg-slate-50/70 dark:bg-slate-900/40">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <AuditForm />
          </div>
        </section>

        {/* ============================================================
            SECTION 2: WHAT DOES AN SEO EXPERT DO?
            ============================================================ */}
        <section className="py-16 sm:py-24 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                — Strategic Search Engineering
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                What Does an SEO Expert in Bangladesh Actually Do?
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                An SEO expert does far more than tweak meta tags or buy random backlinks. A true SEO specialist engineers a complete search visibility ecosystem, aligning technical website performance, semantic content depth, search intent, and generative AI search comprehension to generate consistent commercial revenue.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs hover:shadow-md transition-all">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 mb-5">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Google Ranking Visibility
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Systematically auditing, optimizing, and advancing target commercial keywords onto Google Page 1 to capture high-intent buyer traffic.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs hover:shadow-md transition-all">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 mb-5">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Deep Technical SEO
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Eliminating crawl budget bottlenecks, broken canonicals, 404 crawl waste, and ensuring 90+ Core Web Vitals speed scores across mobile devices.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs hover:shadow-md transition-all">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 mb-5">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Content &amp; On-Page SEO
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Mapping search intent, architecting topical clusters, optimizing internal link graphs, and embedding Schema.org entity graphs.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs hover:shadow-md transition-all">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 mb-5">
                  <Bot className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  AI &amp; AEO Visibility
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Formatting brand knowledge so Google AI Overviews, Perplexity, ChatGPT, and Claude recognize and quote your business as a primary source.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 3: SEO = RANKINGS, AUTHORITY & BUSINESS GROWTH
            ============================================================ */}
        <section className="py-16 sm:py-20 bg-slate-950 text-white relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                  — Compounding Organic Equity
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  SEO = Rankings, Authority &amp; Sustainable Business Growth
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  When you rely exclusively on paid ads, traffic vanishes the moment your ad budget stops. Search Engine Optimization builds permanent digital equity. By establishing topical authority and earning top SERP rankings for high-intent search queries, your website functions as an automated lead-generation engine working 24/7/365.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
                  <div className="text-2xl font-extrabold text-emerald-400 mb-1">24/7/365</div>
                  <div className="text-xs text-slate-300 font-medium">Continuous Inbound Customer Acquisition</div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
                  <div className="text-2xl font-extrabold text-indigo-400 mb-1">Zero CPC Drain</div>
                  <div className="text-xs text-slate-300 font-medium">Free Organic Clicks from High-Intent Buyers</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 4: WHO IS THE BEST SEO EXPERT IN BANGLADESH?
            ============================================================ */}
        <section className="py-16 sm:py-24 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-slate-200/90 dark:border-slate-800 shadow-xl bg-slate-100 dark:bg-slate-900">
                  <div className="relative aspect-[4/4.6] w-full">
                    <Image
                      src={portraitPhoto}
                      alt="Sayed Waqilul Hafiz — Top SEO Specialist in Bangladesh"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 450px"
                    />
                  </div>
                  <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                    <div className="font-extrabold text-slate-900 dark:text-white text-lg">
                      Sayed Waqilul Hafiz (Wakil Hafiz)
                    </div>
                    <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-3">
                      SEO Executive at ScaleUp Ads Agency · AI Search Strategist
                    </div>
                    <div className="flex flex-wrap gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800">
                        Technical SEO
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800">
                        AEO / GEO
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800">
                        E-Commerce
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                    — Authority, Background &amp; Track Record
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Who is the Best SEO Expert in Bangladesh?
                  </h2>
                </div>

                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed text-justify [text-align-last:left]">
                  When searching for an SEO expert in Bangladesh, businesses are often inundated with freelancers making grandiose promises without providing verifiable data. What truly distinguishes the best SEO professional is not self-appointed titles, but <strong className="font-bold text-slate-900 dark:text-white">technical depth, data rigor, transparent communication, and proven business results</strong>.
                </p>

                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed text-justify [text-align-last:left]">
                  <strong className="font-bold text-slate-900 dark:text-white">Sayed Waqilul Hafiz (Wakil Hafiz)</strong> brings a scientific, data-driven approach cultivated through an academic background in Physics combined with extensive agency execution at ScaleUp Ads Agency, Intellec IT, and BizMappers. He has audited, recovered, and scaled organic traffic across complex international enterprise ecosystems—including navigating strict European healthcare regulations and scaling massive e-commerce catalogs.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Physics-Minded Precision
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Algorithmic data analysis rather than random guesswork.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Pioneering AI (AEO/GEO) Stack
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Prepared for Google AI Overviews and ChatGPT search.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Direct 1-on-1 Collaboration
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Work directly with Wakil, never passed off to junior staff.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        100% White-Hat Safety
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Ethical optimizations that withstand every Google Core update.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                  >
                    <span>Inspect Verified Case Studies &amp; Performance Data</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 5: SEO SERVICES THAT HELP BUSINESSES GROW
            ============================================================ */}
        <section className="py-16 sm:py-24 bg-slate-50/60 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                — Full-Service Organic Solutions
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                SEO Services That Help Businesses Grow
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Every business requires a tailored search roadmap. Explore specialized search services engineered to turn your website into an organic authority and revenue generator.
              </p>
            </div>

            <ServiceCards />
          </div>
        </section>

        {/* ============================================================
            SECTION 6: WHY TRADITIONAL SEO FAILS (COMPARISON)
            ============================================================ */}
        <section className="py-16 sm:py-24 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400 mb-2">
                — Outdated Checklists vs Modern Systems
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Why Traditional SEO Strategies Fail
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Many businesses in Bangladesh hire freelancers who apply 2018 tactics to a 2026 AI-driven search engine. Discover why traditional checklist SEO falls short and how an engineered search system protects your business.
              </p>
            </div>

            <ComparisonTable />
          </div>
        </section>

        {/* ============================================================
            SECTION 7: WHICH BUSINESSES NEED AN SEO EXPERT? (WHO NEEDS IT)
            ============================================================ */}
        <section className="py-16 sm:py-24 bg-slate-50/60 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                — Tailored Industry Blueprints
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Which Businesses Need an SEO Expert in Bangladesh?
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                If your company relies on qualified leads, online inquiries, e-commerce checkouts, or brand authority, professional SEO is non-negotiable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all">
                <div className="text-indigo-600 dark:text-indigo-400 font-extrabold text-sm mb-2 uppercase tracking-wider">
                  01 · E-Commerce &amp; D2C Stores
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Online Retailers &amp; Shopify Brands
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Capture high-intent commercial searches directly on product category pages, clean up faceted search parameters, and deploy rich product schemas.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all">
                <div className="text-indigo-600 dark:text-indigo-400 font-extrabold text-sm mb-2 uppercase tracking-wider">
                  02 · Local Businesses &amp; Clinics
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Healthcare, Law, Real Estate &amp; Clinics
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Dominate Google Local 3-Pack and Google Maps searches in Dhaka and regional cities to capture phone calls and appointment bookings.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all">
                <div className="text-indigo-600 dark:text-indigo-400 font-extrabold text-sm mb-2 uppercase tracking-wider">
                  03 · B2B SaaS &amp; Tech Startups
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Software Companies &amp; Tech Firms
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Establish category leadership, rank for comparison and alternative queries, and build topical clusters that shorten enterprise sales cycles.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all">
                <div className="text-indigo-600 dark:text-indigo-400 font-extrabold text-sm mb-2 uppercase tracking-wider">
                  04 · Exporters &amp; International Agencies
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  IT, Garments &amp; Global Service Exporters
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Rank in the US, UK, EU, and Middle East for high-ticket outsourcing and export contracts with geo-targeted international SEO frameworks.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all">
                <div className="text-indigo-600 dark:text-indigo-400 font-extrabold text-sm mb-2 uppercase tracking-wider">
                  05 · High-Growth Startups &amp; Founders
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Funded Startups &amp; Ambitious Ventures
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Establish an organic foundation early, build unshakeable brand entity authority, and ensure immediate visibility in Google AI answers.
                </p>
              </div>

              <div className="rounded-2xl border border-dashed border-indigo-300 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20 p-6 sm:p-7 flex flex-col justify-center text-center">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Not Sure What Your Site Needs?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                  Let’s analyze your website live on a 20-minute strategic discovery call.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 dark:bg-indigo-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 hover:bg-slate-800 transition-colors self-center"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 8: HOW I BUILD SEO STRATEGIES (7-STEP FRAMEWORK)
            ============================================================ */}
        <section className="py-16 sm:py-24 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                — The Proven 7-Step System
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                How I Build Winning SEO Strategies
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                SEO success is not an accidental stroke of luck. It is the output of a disciplined, repeatable 7-step optimization framework designed to outrank entrenched competitors.
              </p>
            </div>

            <StrategyTimeline />
          </div>
        </section>

        {/* ============================================================
            SECTION 9: CORE SPECIALISMS & TOOLSTACK
            ============================================================ */}
        <section className="py-16 sm:py-20 bg-slate-50/60 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                — Battle-Tested Toolstack &amp; Competencies
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Skills &amp; Technical Expertise
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                Armed with enterprise-grade audit and forensic tools to uncover deep technical opportunities.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                { name: "Google Search Console", desc: "Data forensics & indexing health" },
                { name: "Screaming Frog SEO Spider", desc: "Deep crawl architecture audit" },
                { name: "Ahrefs & SEMrush", desc: "Keyword gap & backlink modeling" },
                { name: "Schema.org & JSON-LD", desc: "Rich snippets & entity graphs" },
                { name: "Google Analytics 4 (GA4)", desc: "Event conversion attribution" },
                { name: "PageSpeed & Lighthouse", desc: "Core Web Vitals & INP tuning" },
                { name: "AEO & GEO Engineering", desc: "AI Overviews & ChatGPT citation" },
                { name: "Modern Web & Next.js", desc: "SSR, hydration & headless SEO" },
              ].map((tool, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs hover:border-indigo-400 transition-colors"
                >
                  <div className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    {tool.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {tool.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 10: WHY WORK WITH WAKIL HAFIZ (SIGNATURE QUOTE)
            ============================================================ */}
        <section className="py-16 sm:py-24 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/70 via-white to-indigo-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40 p-8 sm:p-12 text-center shadow-lg shadow-indigo-100/30 dark:shadow-none mb-14">
              <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
                Core Philosophy
              </p>
              <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight max-w-3xl mx-auto">
                “I do not treat SEO like a checklist. I treat it like a search visibility system that compounds your business revenue.”
              </blockquote>
              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="font-bold text-slate-900 dark:text-white text-base">
                  Sayed Waqilul Hafiz
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold">
                  SEO Specialist &amp; AI-Search Strategist
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mb-1">
                  1-on-1
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                  Direct Execution
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No junior account managers. You collaborate directly with Wakil.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mb-1">
                  +211%
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                  Verified Growth
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Documented click and impression spikes in competitive niches.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">
                  Physics
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                  Analytical Rigor
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Hypothesis testing and data forensics driving every strategic move.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mb-1">
                  2026 Ready
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                  AEO &amp; GEO First
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Future-proofing your site against Google AI Overviews disruption.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 11: SEO RESULTS YOU CAN EXPECT (15 DELIVERABLES)
            ============================================================ */}
        <section className="py-16 sm:py-24 bg-slate-50/60 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                — Measurable Business Outcomes
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                SEO Results You Can Expect
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                When you partner with a top SEO expert, search is no longer a mystery. Here are the concrete, high-impact results engineered for your business:
              </p>
            </div>

            <ResultsGrid />
          </div>
        </section>

        {/* ============================================================
            SECTION 12: WHAT BUSINESS OWNERS SAY (CLIENT FEEDBACK & PROOF)
            ============================================================ */}
        <section className="py-16 sm:py-24 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                — Client Testimonials &amp; Verified Proof
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                What Business Owners Say
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Real feedback from businesses, founders, and international clients who experienced sustainable organic revenue growth under Sayed’s search stewardship.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Testimonial 1: German Healthcare */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    German Healthcare Platform SEO Recovery
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                    “Wakil conducted a forensic crawl audit that resolved complex canonicalization conflicts and 404 crawl waste on our German platform. Organic clicks surged +211% and impressions jumped +529% in just 90 days. Outstanding technical mastery!”
                  </p>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Healthcare Operations Director
                  </div>
                  <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                    German Healthcare Platform (NDA Protected)
                  </div>
                </div>
              </div>

              {/* Testimonial 2: E-Commerce */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    E-Commerce Organic Revenue &amp; Category Scaling
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                    “Our online store had thousands of unindexed products. Sayed rebuilt our faceted search crawl directives, deployed rich product schemas, and mapped commercial keyword clusters. Organic revenue rose +340% over 6 months.”
                  </p>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Managing Partner
                  </div>
                  <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                    Multi-Category E-Commerce Brand
                  </div>
                </div>
              </div>

              {/* Testimonial 3: B2B Strategy */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    AEO &amp; AI Search Strategy Consultation
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                    “Wakil is one of the few SEO experts who truly understands how Google AI Overviews and Perplexity source their answers. His AEO recommendations immediately got our brand cited across key commercial software queries.”
                  </p>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    SaaS Founder &amp; CEO
                  </div>
                  <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                    B2B Enterprise Software Platform
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 13: FAQS (ACCORDION WITH SCHEMA)
            ============================================================ */}
        <section className="py-16 sm:py-24 bg-slate-50/60 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                — Clarity &amp; Transparency
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Best SEO Expert in Bangladesh Questions, Answered
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Clear, unfiltered answers to the most common questions business owners ask when looking to hire an SEO expert in Bangladesh.
              </p>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* ============================================================
            SECTION 14: FINAL CONVERSION CTA
            ============================================================ */}
        <section className="py-16 sm:py-24 relative overflow-hidden bg-slate-950 text-white">
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-950/60 px-4 py-1.5 text-xs font-bold text-indigo-300 mb-6">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Let’s Grow Your Search Visibility</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6">
              Looking for the Best SEO Expert in Bangladesh?
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
              Your website should not stay invisible while your competitors build authority and capture your buyers. Partner with Sayed Waqilul Hafiz to engineer a custom search strategy built for Google, Google Maps, and AI answer engines.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#free-audit"
                className="inline-flex items-center gap-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-7 py-4 text-base shadow-lg shadow-indigo-600/30 hover:-translate-y-0.5 transition-all"
              >
                <span>Claim Your Free SEO Audit</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={person.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-700 bg-slate-900 hover:bg-slate-800 text-white font-bold px-7 py-4 text-base shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <MessageSquare className="h-4 w-4 text-emerald-400" />
                <span>Chat on WhatsApp (+880 1791 959794)</span>
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 border-t border-slate-800/80 pt-8">
              <span className="flex items-center gap-1.5">
                <Mail className="h-4 w-4 text-indigo-400" />
                <span>{person.email}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-indigo-400" />
                <span>Mirpur-2, Dhaka, Bangladesh</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span>100% White-Hat Algorithmic Safety</span>
              </span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

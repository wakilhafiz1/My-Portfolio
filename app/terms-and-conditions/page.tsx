import type { Metadata } from "next";
import Link from "next/link";
import { FileCheck, AlertTriangle, ShieldCheck, Scale, Award, Mail, ArrowRight, Shield } from "lucide-react";
import { person } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export const metadata: Metadata = {
  title: "Terms & Conditions | Sayed Waqilul Hafiz — SEO Services & Consulting",
  description:
    "Terms and Conditions governing the use of Sayed Waqilul Hafiz's (Wakil Hafiz) website and professional SEO, technical audits, and AEO/GEO consulting services.",
  alternates: {
    canonical: `${siteUrl}/terms-and-conditions`,
  },
  openGraph: {
    url: `${siteUrl}/terms-and-conditions`,
    title: "Terms & Conditions | Sayed Waqilul Hafiz — SEO Services",
    description:
      "Review the terms, service agreements, and search engine algorithm disclaimers for Sayed Waqilul Hafiz's website and client consulting engagements.",
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Sayed Waqilul Hafiz",
    description:
      "Terms of service, intellectual property, and consulting conditions for Sayed Waqilul Hafiz's SEO website.",
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: "index, follow",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/terms-and-conditions#webpage`,
      url: `${siteUrl}/terms-and-conditions`,
      name: "Terms & Conditions — Sayed Waqilul Hafiz",
      description:
        "Official terms of service and consulting conditions for Sayed Waqilul Hafiz's SEO website and client contracts.",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Sayed Waqilul Hafiz — SEO Expert & AI-Search Strategist",
      },
      publisher: {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Sayed Waqilul Hafiz",
        alternateName: "Wakil Hafiz",
        url: siteUrl,
      },
    },
    {
      "@type": "BreadcrumbList",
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
          name: "Terms & Conditions",
          item: `${siteUrl}/terms-and-conditions`,
        },
      ],
    },
  ],
};

const sections = [
  { id: "acceptance", title: "1. Acceptance of Terms" },
  { id: "services", title: "2. Scope of SEO Consulting Services" },
  { id: "rankings-disclaimer", title: "3. Search Engine & Algorithm Disclaimer" },
  { id: "intellectual-property", title: "4. Intellectual Property & Confidentiality" },
  { id: "acceptable-use", title: "5. User Conduct & Acceptable Use" },
  { id: "client-responsibilities", title: "6. Client Responsibilities & Access" },
  { id: "fees-payment", title: "7. Invoicing, Payments & Cancellation" },
  { id: "third-party-links", title: "8. Third-Party Links & Software Tools" },
  { id: "limitation-liability", title: "9. Limitation of Liability" },
  { id: "governing-law", title: "10. Governing Law & Dispute Resolution" },
  { id: "modifications", title: "11. Modifications to These Terms" },
  { id: "contact-terms", title: "12. Contact for Legal Inquiries" },
];

export default function TermsAndConditionsPage() {
  const lastUpdated = "October 20, 2026";

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20 pt-28 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header */}
      <div className="relative border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-indigo-600 transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-400">Legal</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-bold">Terms &amp; Conditions</span>
          </nav>

          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700">
            <FileCheck size={13} className="text-indigo-600" />
            <span>Service Agreement &amp; Policies</span>
            <span className="h-1 w-1 rounded-full bg-indigo-400" />
            <span>Last Updated: {lastUpdated}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            These Terms &amp; Conditions govern your access to and use of{" "}
            <Link href="/" className="font-semibold text-indigo-600 underline decoration-indigo-200 underline-offset-4 hover:decoration-indigo-600 transition-colors">
              wakilhafiz.com
            </Link>{" "}
            and establish the professional engagement standards for SEO consulting, technical audits, and digital strategy services provided by <strong>Sayed Waqilul Hafiz (Wakil Hafiz)</strong>.
          </p>

          {/* Summary Strip */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <Award size={18} className="mt-0.5 text-indigo-600 shrink-0" />
              <div className="text-xs">
                <strong className="block font-bold text-slate-900">White-Hat Standards</strong>
                <span className="text-slate-600">All strategies follow Google and industry ethical search guidelines.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <AlertTriangle size={18} className="mt-0.5 text-amber-600 shrink-0" />
              <div className="text-xs">
                <strong className="block font-bold text-slate-900">Algorithm Transparency</strong>
                <span className="text-slate-600">Third-party search engines control final ranking outcomes independently.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <ShieldCheck size={18} className="mt-0.5 text-emerald-600 shrink-0" />
              <div className="text-xs">
                <strong className="block font-bold text-slate-900">Client Confidentiality</strong>
                <span className="text-slate-600">Strict non-disclosure protection for your proprietary business metrics.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Table of Contents - Desktop Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Contents
              </p>
              <nav className="mt-3 flex flex-col gap-1.5 text-xs font-medium text-slate-600">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="rounded-md px-2 py-1.5 transition-colors hover:bg-slate-100 hover:text-indigo-600"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>

              <hr className="my-4 border-slate-100" />

              <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600">
                <strong className="block font-semibold text-slate-900">Need a Project Agreement?</strong>
                <p className="mt-1">Every major client engagement includes a dedicated Statement of Work.</p>
                <Link
                  href="/contact"
                  className="mt-2 inline-flex items-center gap-1 font-bold text-indigo-600 hover:underline"
                >
                  <span>Request a Proposal</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </aside>

          {/* Terms Text Content */}
          <article className="space-y-10 text-slate-700 lg:col-span-8 text-[15px] leading-relaxed">
            {/* Section 1 */}
            <section id="acceptance" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                1. Acceptance of Terms
              </h2>
              <div className="mt-4 space-y-3">
                <p>
                  By accessing, browsing, or utilizing <strong>wakilhafiz.com</strong> (referred to as "the Website"), you agree to be bound by these Terms &amp; Conditions and all applicable local, national, and international laws.
                </p>
                <p>
                  If you do not agree with any part of these terms, you are prohibited from using or accessing this site. These terms apply to all visitors, clients, prospective partners, and users of the website.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section id="services" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                2. Scope of SEO Consulting Services
              </h2>
              <div className="mt-4 space-y-3">
                <p>
                  Sayed Waqilul Hafiz provides specialized digital strategy and search marketing consulting, including but not limited to:
                </p>
                <ul className="list-inside list-disc space-y-1.5 pl-1 text-sm text-slate-600">
                  <li><strong>Technical SEO Audits:</strong> In-depth crawl budget diagnostics, indexation fixes, Core Web Vitals performance tuning, and Schema.org structured data engineering.</li>
                  <li><strong>On-Page &amp; Semantic SEO:</strong> Search intent matching, header structuring, keyword clustering, and internal link architecture.</li>
                  <li><strong>Answer Engine Optimization (AEO) &amp; Generative Engine Optimization (GEO):</strong> Formatting brand content for AI search engines (Google AI Overviews, Perplexity AI, ChatGPT Search).</li>
                  <li><strong>Off-Page &amp; Authority Building:</strong> Sustainable, high-authority backlink development and brand reputation signals.</li>
                </ul>
                <p className="text-xs text-slate-500 pt-1">
                  Individual client engagements are formalized through specific Statements of Work (SOW), signed proposals, or written email agreements outlining deliverables, timelines, and compensation.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section id="rankings-disclaimer" className="scroll-mt-28 rounded-2xl border border-amber-200 bg-amber-50/40 p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-2.5 text-amber-900">
                <AlertTriangle size={20} className="text-amber-600 shrink-0" />
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  3. Search Engine &amp; Algorithm Disclaimer
                </h2>
              </div>
              <div className="mt-4 space-y-3 text-sm text-amber-950">
                <p>
                  <strong>Transparency and professional honesty are core tenets of our practice.</strong> In accordance with Google Search Essentials and professional digital marketing ethics, please understand the following:
                </p>
                <ul className="list-inside list-disc space-y-1.5 pl-1">
                  <li><strong>No Guaranteed #1 Rankings:</strong> Search engines (including Google, Bing, Yahoo, and DuckDuckGo) and generative AI engines (Perplexity, ChatGPT, Claude) update their ranking algorithms autonomously. No ethical SEO professional can guarantee a specific position, permanent #1 ranking, or static traffic volume.</li>
                  <li><strong>Algorithm Volatility:</strong> Google releases hundreds of minor updates and several broad core algorithm updates each year. While our strategies prioritize fundamental search intent, high-quality content, and technical resilience, temporary fluctuations can occur across industry sectors.</li>
                  <li><strong>Execution Dependency:</strong> SEO success depends heavily on the timely implementation of recommended technical code changes, content publishing schedules, and ongoing competitor dynamics.</li>
                </ul>
                <div className="mt-3 rounded-lg bg-white/80 border border-amber-200 p-3 text-xs text-slate-700">
                  <strong>Our Guarantee:</strong> We guarantee the delivery of diligent, research-backed, white-hat, and scientifically structured SEO engineering adhering strictly to Google Webmaster Guidelines and industry best practices.
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="intellectual-property" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                4. Intellectual Property &amp; Confidentiality
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  <strong>Website Content:</strong> All text, code, custom frameworks, diagrams, logos, and case study write-ups on <em>wakilhafiz.com</em> are the intellectual property of Sayed Waqilul Hafiz and protected by copyright and intellectual property laws. You may not reproduce, republish, or syndicate our content without explicit written permission.
                </p>
                <p>
                  <strong>Client Confidentiality:</strong> We treat all proprietary client metrics, revenue figures, internal databases, Search Console access, and strategic business plans with strict confidentiality. Case studies published on this website use aggregated data or anonymized representations where required to safeguard client competitive advantage.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="acceptable-use" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                5. User Conduct &amp; Acceptable Use
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>When accessing this website or using our contact features, you agree not to:</p>
                <ul className="list-inside list-disc space-y-1.5 pl-1 text-slate-600">
                  <li>Use automated bots, scripts, or scrapers to extract website assets without consent.</li>
                  <li>Submit false, fraudulent, spammy, or malicious communications through contact forms.</li>
                  <li>Attempt to bypass security measures, rate limits, or access administrative endpoints.</li>
                  <li>Introduce viruses, trojans, worm attacks, or other malicious code.</li>
                </ul>
                <p className="text-xs text-slate-500 pt-1">
                  We reserve the right to block IP addresses or terminate access to any user engaging in abusive or unlawful behavior.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section id="client-responsibilities" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                6. Client Responsibilities &amp; Access
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  For commissioned SEO projects, technical audits, and ongoing retainers, clients agree to:
                </p>
                <ul className="list-inside list-disc space-y-1.5 pl-1 text-slate-600">
                  <li>Provide necessary read-only or administrative access to Google Search Console, Google Analytics, or CMS backends required for audit execution.</li>
                  <li>Review and respond to audit recommendations and milestone approvals in a timely manner.</li>
                  <li>Ensure all domain assets and content provided do not violate third-party trademarks or copyright.</li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section id="fees-payment" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                7. Invoicing, Payments &amp; Cancellation
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  <strong>Consulting Fees:</strong> Service rates for fixed-scope audits, hourly consulting, and monthly retainers are clearly defined in individual project proposals.
                </p>
                <p>
                  <strong>Payment Terms:</strong> Invoices are issued electronically with standard net-terms specified in each contract. Payment can be remitted via international wire, bank transfer, or designated digital payment gateways.
                </p>
                <p>
                  <strong>Cancellation &amp; Refunds:</strong> Fixed-price audits are non-refundable once work has commenced due to the extensive manual research and analysis involved. Retainer cancellations require written notice as specified in your agreement.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section id="third-party-links" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                8. Third-Party Links &amp; Software Tools
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  This website may contain links to external websites, software tools (such as Screaming Frog, Ahrefs, SEMrush, Google Search Console), or client web properties.
                </p>
                <p>
                  These links are provided for informational and demonstration purposes only. Sayed Waqilul Hafiz assumes no liability for the content, uptime, terms, or privacy practices of external platforms.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section id="limitation-liability" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                9. Limitation of Liability
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  To the fullest extent permitted by applicable law, Sayed Waqilul Hafiz shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data loss, website downtime, or business interruption arising out of:
                </p>
                <ul className="list-inside list-disc space-y-1.5 pl-1 text-slate-600">
                  <li>Your use of or inability to use this website.</li>
                  <li>External search engine algorithm updates, de-indexation, or penalty actions enacted by third-party search engines.</li>
                  <li>Actions taken by client internal developers that conflict with delivered technical audit recommendations.</li>
                </ul>
              </div>
            </section>

            {/* Section 10 */}
            <section id="governing-law" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                10. Governing Law &amp; Dispute Resolution
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  These Terms &amp; Conditions are governed by and construed in accordance with the laws of the People&apos;s Republic of Bangladesh.
                </p>
                <p>
                  In the event of any controversy or dispute, the parties agree to first seek an amicable resolution through direct good-faith negotiation. If unresolved, disputes shall be submitted to the competent jurisdiction of courts in Dhaka, Bangladesh, without prejudice to international arbitration provisions established in specific client contracts.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section id="modifications" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                11. Modifications to These Terms
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  We reserve the right to revise, update, or replace these Terms &amp; Conditions at our sole discretion. Any changes will become effective immediately upon posting on this page with an updated revision date.
                </p>
                <p>
                  Your continued use of the website following any modifications signifies your binding acceptance of the revised terms.
                </p>
              </div>
            </section>

            {/* Section 12 */}
            <section id="contact-terms" className="scroll-mt-28 rounded-2xl border border-indigo-100 bg-linear-to-br from-indigo-50/50 via-white to-slate-50 p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                12. Contact for Legal Inquiries
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                For questions regarding these Terms &amp; Conditions, contract clarifications, or commercial partnerships, please contact us:
              </p>

              <div className="mt-5 space-y-2.5 rounded-xl border border-indigo-100 bg-white p-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <strong className="text-slate-900 min-w-28">Name:</strong>
                  <span>{person.name} ({person.title})</span>
                </div>
                <div className="flex items-center gap-2">
                  <strong className="text-slate-900 min-w-28">Email:</strong>
                  <a href={`mailto:${person.email}`} className="font-semibold text-indigo-600 hover:underline">
                    {person.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <strong className="text-slate-900 min-w-28">Address:</strong>
                  <span>{person.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <strong className="text-slate-900 min-w-28">Phone:</strong>
                  <span>{person.phoneDisplay}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
                >
                  <Mail size={13} />
                  <span>Contact Sayed Waqilul Hafiz</span>
                </Link>
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs hover:bg-slate-100 transition-colors"
                >
                  <Shield size={13} />
                  <span>View Privacy Policy</span>
                </Link>
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}

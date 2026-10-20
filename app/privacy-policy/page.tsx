import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, Eye, FileText, CheckCircle2, Mail, MapPin, ArrowRight } from "lucide-react";
import { person } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export const metadata: Metadata = {
  title: "Privacy Policy | Sayed Waqilul Hafiz — SEO & AI-Search Strategist",
  description:
    "Privacy Policy for Sayed Waqilul Hafiz (Wakil Hafiz). Learn how personal data, technical analytics, and client inquiries are collected, protected, and handled with strict privacy standards.",
  alternates: {
    canonical: `${siteUrl}/privacy-policy`,
  },
  openGraph: {
    url: `${siteUrl}/privacy-policy`,
    title: "Privacy Policy | Sayed Waqilul Hafiz — SEO & AI-Search Strategist",
    description:
      "Understand how your personal data and client communications are securely handled on Sayed Waqilul Hafiz's official portfolio website.",
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Sayed Waqilul Hafiz",
    description:
      "Privacy policy and data handling standards for Sayed Waqilul Hafiz's website and SEO consulting services.",
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: "index, follow",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/privacy-policy#webpage`,
      url: `${siteUrl}/privacy-policy`,
      name: "Privacy Policy — Sayed Waqilul Hafiz",
      description:
        "Privacy policy outlining data collection, security, and usage practices for Sayed Waqilul Hafiz's portfolio website and SEO services.",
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
          name: "Privacy Policy",
          item: `${siteUrl}/privacy-policy`,
        },
      ],
    },
  ],
};

const sections = [
  { id: "introduction", title: "1. Introduction & Overview" },
  { id: "information-collected", title: "2. Information We Collect" },
  { id: "how-we-use-information", title: "3. How We Use Your Information" },
  { id: "legal-basis", title: "4. Legal Bases for Processing" },
  { id: "third-party-services", title: "5. Third-Party Services & Processors" },
  { id: "cookies-analytics", title: "6. Cookies & Tracking Technologies" },
  { id: "data-retention-security", title: "7. Data Retention & Security" },
  { id: "user-rights", title: "8. Your Data Protection Rights" },
  { id: "external-links", title: "9. External Links & Third-Party Sites" },
  { id: "policy-updates", title: "10. Updates to This Policy" },
  { id: "contact", title: "11. Contact & Data Officer Information" },
];

export default function PrivacyPolicyPage() {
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
            <span className="text-slate-900 font-bold">Privacy Policy</span>
          </nav>

          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Shield size={13} className="text-indigo-600" />
            <span>Privacy &amp; Data Protection</span>
            <span className="h-1 w-1 rounded-full bg-indigo-400" />
            <span>Last Updated: {lastUpdated}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            This Privacy Policy explains how <strong>Sayed Waqilul Hafiz (Wakil Hafiz)</strong> collects, uses, protects, and handles personal data when you visit{" "}
            <Link href="/" className="font-semibold text-indigo-600 underline decoration-indigo-200 underline-offset-4 hover:decoration-indigo-600 transition-colors">
              wakilhafiz.com
            </Link>{" "}
            or communicate regarding technical SEO, AEO/GEO audits, and digital strategy consultations.
          </p>

          {/* Quick Summary Strip */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <Lock size={18} className="mt-0.5 text-emerald-600 shrink-0" />
              <div className="text-xs">
                <strong className="block font-bold text-slate-900">Zero Data Monetization</strong>
                <span className="text-slate-600">We never sell, rent, or trade your personal information.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <Eye size={18} className="mt-0.5 text-indigo-600 shrink-0" />
              <div className="text-xs">
                <strong className="block font-bold text-slate-900">Transparent Inquiries</strong>
                <span className="text-slate-600">Information collected via forms is solely used to reply to your inquiry.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              <FileText size={18} className="mt-0.5 text-blue-600 shrink-0" />
              <div className="text-xs">
                <strong className="block font-bold text-slate-900">GDPR &amp; Global Standards</strong>
                <span className="text-slate-600">You retain full rights to request, inspect, or delete your data at any time.</span>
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
                <strong className="block font-semibold text-slate-900">Have a privacy question?</strong>
                <p className="mt-1">Feel free to reach out directly via email.</p>
                <a
                  href={`mailto:${person.email}`}
                  className="mt-2 inline-flex items-center gap-1 font-bold text-indigo-600 hover:underline"
                >
                  <span>{person.email}</span>
                  <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </aside>

          {/* Policy Text Content */}
          <article className="space-y-10 text-slate-700 lg:col-span-8 text-[15px] leading-relaxed">
            {/* Section 1 */}
            <section id="introduction" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                1. Introduction &amp; Overview
              </h2>
              <div className="mt-4 space-y-3">
                <p>
                  Welcome to <strong>wakilhafiz.com</strong>, the official portfolio and professional website of <strong>Sayed Waqilul Hafiz (widely known as Wakil Hafiz)</strong>, an SEO Expert, Technical SEO Specialist, and AI-Search Strategist based in Dhaka, Bangladesh.
                </p>
                <p>
                  We recognize that your privacy is of paramount importance. This Privacy Policy outlines our transparent policies regarding the collection, storage, processing, and protection of information when you navigate our site, read our articles, explore case studies, or communicate regarding consulting services.
                </p>
                <p>
                  By accessing or using this website, you acknowledge that you have read and understood the terms of this Privacy Policy.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section id="information-collected" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                2. Information We Collect
              </h2>
              <div className="mt-4 space-y-4">
                <p>
                  We practice strict data minimization and only collect information that is genuinely necessary to fulfill your requests, secure our infrastructure, or enhance website performance:
                </p>

                <div className="rounded-xl border border-slate-200/60 bg-slate-50/50 p-4">
                  <h3 className="font-bold text-slate-900">A. Voluntarily Provided Information</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    When you contact us through the contact form, email, or direct messaging channels, you may choose to provide:
                  </p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
                    <li>Your full name or representative company name.</li>
                    <li>Your contact email address and optional phone or WhatsApp number.</li>
                    <li>Your website URL, domain, or digital properties requiring SEO auditing.</li>
                    <li>Specific project scope, business objectives, and message contents.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200/60 bg-slate-50/50 p-4">
                  <h3 className="font-bold text-slate-900">B. Automatically Collected Technical Data</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Like virtually all professional web applications, our hosting infrastructure automatically logs standard network requests to ensure stability and security:
                  </p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
                    <li>Browser type, version, and device operating system.</li>
                    <li>Internet Protocol (IP) address (anonymized for analytics).</li>
                    <li>Referrer URLs, access dates, timestamps, and pages viewed.</li>
                    <li>Core Web Vitals telemetry (LCP, INP, CLS) to monitor performance.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="how-we-use-information" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                3. How We Use Your Information
              </h2>
              <div className="mt-4 space-y-3">
                <p>We use the data we collect solely for lawful, legitimate professional purposes, including:</p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 pt-2">
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={16} className="mt-0.5 text-indigo-600 shrink-0" />
                    <span>Responding promptly to your consultation inquiries and audit requests.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={16} className="mt-0.5 text-indigo-600 shrink-0" />
                    <span>Formulating tailored technical proposals and scope-of-work agreements.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={16} className="mt-0.5 text-indigo-600 shrink-0" />
                    <span>Preventing spam, automated scraping, and DDoS cyber-attacks.</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={16} className="mt-0.5 text-indigo-600 shrink-0" />
                    <span>Optimizing page load speeds, accessibility, and responsiveness.</span>
                  </div>
                </div>
                <div className="mt-3 rounded-lg bg-emerald-50/70 border border-emerald-200/80 p-3.5 text-xs text-emerald-900">
                  <strong>Explicit Promise:</strong> We do not sell, rent, lease, or monetize your contact information or website data to any third-party advertising networks, data brokers, or marketing syndicates.
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="legal-basis" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                4. Legal Bases for Processing
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  In accordance with global data protection frameworks (including the General Data Protection Regulation / GDPR), our processing of your personal information relies on the following lawful bases:
                </p>
                <ul className="list-inside list-disc space-y-1.5 pl-1 text-slate-600">
                  <li><strong>Consent:</strong> When you voluntarily submit an inquiry through our contact form.</li>
                  <li><strong>Contractual Performance:</strong> When processing data necessary to execute an agreed SEO consulting service or audit contract.</li>
                  <li><strong>Legitimate Interests:</strong> To maintain website security, prevent fraudulent submissions, and monitor network health.</li>
                  <li><strong>Legal Compliance:</strong> Where required by applicable laws or regulatory authorities.</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section id="third-party-services" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                5. Third-Party Services &amp; Processors
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  We partner only with industry-leading, privacy-compliant cloud providers to securely host and operate this website:
                </p>
                <div className="space-y-2.5 pt-1">
                  <div className="rounded-lg border border-slate-200/70 p-3 bg-slate-50/60">
                    <strong className="text-slate-900 block">Vercel Inc. (Hosting &amp; Edge Network)</strong>
                    <span className="text-xs text-slate-600">Hosts our application code, static assets, and SSL certificates with enterprise-grade edge security.</span>
                  </div>
                  <div className="rounded-lg border border-slate-200/70 p-3 bg-slate-50/60">
                    <strong className="text-slate-900 block">Upstash Redis (Security &amp; Rate Limiting)</strong>
                    <span className="text-xs text-slate-600">Provides secure in-memory token rate-limiting to prevent brute force and form submission abuse.</span>
                  </div>
                  <div className="rounded-lg border border-slate-200/70 p-3 bg-slate-50/60">
                    <strong className="text-slate-900 block">Resend / Nodemailer (Transactional Email Forwarding)</strong>
                    <span className="text-xs text-slate-600">Safely forwards your contact form messages directly to our inbox via encrypted TLS protocols.</span>
                  </div>
                  <div className="rounded-lg border border-slate-200/70 p-3 bg-slate-50/60">
                    <strong className="text-slate-900 block">Google Search Console &amp; Bing Webmaster Tools</strong>
                    <span className="text-xs text-slate-600">Used strictly for indexation monitoring, sitemap submission, and search health diagnostics without tracking personal visitor identities.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section id="cookies-analytics" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                6. Cookies &amp; Tracking Technologies
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  Cookies are small text files stored on your device to support standard web functionality. Our approach to cookies is minimal and privacy-centric:
                </p>
                <ul className="list-inside list-disc space-y-1.5 pl-1 text-slate-600">
                  <li><strong>Essential Cookies:</strong> Used for core site navigation, CSRF security verification, and administrative authentication.</li>
                  <li><strong>Functional Cookies:</strong> Retain UI preferences such as light or dark display modes.</li>
                  <li><strong>No Invasive Advertising Trackers:</strong> We do not employ third-party ad retargeting pixels or intrusive user profiling cookies.</li>
                </ul>
                <p className="text-xs text-slate-500 pt-1">
                  You can configure your browser to block or alert you about cookies. If you disable cookies, all public pages of the website will continue to function normally.
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section id="data-retention-security" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                7. Data Retention &amp; Security
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  We implement robust technical and organizational security measures to protect your information against unauthorized access, loss, or disclosure:
                </p>
                <ul className="list-inside list-disc space-y-1.5 pl-1 text-slate-600">
                  <li><strong>End-to-End Encryption:</strong> All data in transit is encrypted using modern Transport Layer Security (TLS/HTTPS).</li>
                  <li><strong>Access Controls:</strong> Client communications and project documents are strictly restricted to Sayed Waqilul Hafiz.</li>
                  <li><strong>Retention Periods:</strong> Contact form submissions and consultation notes are retained only as long as necessary to conduct ongoing business communication, audit delivery, or meet tax/legal record obligations.</li>
                </ul>
              </div>
            </section>

            {/* Section 8 */}
            <section id="user-rights" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                8. Your Data Protection Rights
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  Depending on your geographic location (including the European Economic Area, UK, and California), you possess specific rights regarding your personal information:
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1 text-xs">
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200/60">
                    <strong className="text-slate-900 block font-bold">Right to Access</strong>
                    <span>Request copies of personal information held about you.</span>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200/60">
                    <strong className="text-slate-900 block font-bold">Right to Rectification</strong>
                    <span>Request correction of any inaccurate or incomplete details.</span>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200/60">
                    <strong className="text-slate-900 block font-bold">Right to Erasure</strong>
                    <span>Request deletion of your contact data ("Right to be Forgotten").</span>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200/60">
                    <strong className="text-slate-900 block font-bold">Right to Restrict Processing</strong>
                    <span>Limit how your information is handled in specific contexts.</span>
                  </div>
                </div>
                <p className="pt-2 text-xs text-slate-600">
                  To exercise any of these rights, please contact us directly at <a href={`mailto:${person.email}`} className="font-semibold text-indigo-600 underline">{person.email}</a>. We respond to all verified requests within thirty (30) days without undue delay.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section id="external-links" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                9. External Links &amp; Third-Party Sites
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  Our website contains links to external platforms, including LinkedIn, WhatsApp, Facebook, GitHub, published articles, and third-party tools.
                </p>
                <p>
                  We have no direct control over the content, privacy practices, or data governance of these external websites. We strongly encourage you to review the individual privacy policies of any third-party platforms you visit.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section id="policy-updates" className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                10. Updates to This Policy
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  We may periodically review and update this Privacy Policy to reflect changes in our service offerings, industry best practices, or evolving legal requirements.
                </p>
                <p>
                  When changes are made, the revised date at the top of this page will be updated. Continued usage of the site following the posting of modifications constitutes acceptance of the revised terms.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section id="contact" className="scroll-mt-28 rounded-2xl border border-indigo-100 bg-linear-to-br from-indigo-50/50 via-white to-slate-50 p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                11. Contact &amp; Data Officer Information
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                If you have any questions, concerns, or requests regarding this Privacy Policy or your data protection rights, please reach out directly:
              </p>

              <div className="mt-5 space-y-2.5 rounded-xl border border-indigo-100 bg-white p-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <strong className="text-slate-900 min-w-28">Website Owner:</strong>
                  <span>{person.name} ({person.title})</span>
                </div>
                <div className="flex items-center gap-2">
                  <strong className="text-slate-900 min-w-28">Email:</strong>
                  <a href={`mailto:${person.email}`} className="font-semibold text-indigo-600 hover:underline">
                    {person.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <strong className="text-slate-900 min-w-28">Location:</strong>
                  <span>{person.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <strong className="text-slate-900 min-w-28">Website URL:</strong>
                  <span>{siteUrl}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
                >
                  <Mail size={13} />
                  <span>Send an Inquiry</span>
                </Link>
                <Link
                  href="/terms-and-conditions"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs hover:bg-slate-100 transition-colors"
                >
                  <FileText size={13} />
                  <span>Read Terms &amp; Conditions</span>
                </Link>
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}

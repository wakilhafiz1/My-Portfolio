import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSnippetSettings } from "@/lib/admin-store";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateMetadata(): Promise<Metadata> {
  const snippets = await getSnippetSettings();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "Sayed Waqilul Hafiz — Expert SEO & AI-Search Strategist",
      template: "%s",
    },
    description:
      "Hire Sayed Waqilul Hafiz (Wakil Hafiz), expert SEO & AI-Search Strategist in Dhaka. Specialized in technical SEO, organic growth, GEO, AEO & AI search audits.",
    keywords: [
      "Wakil Hafiz",
      "Sayed Waqilul Hafiz",
      "SEO Strategist",
      "AI Search Expert",
      "GEO",
      "AEO",
    ],
    authors: [{ name: "Sayed Waqilul Hafiz", url: siteUrl }],
    creator: "Sayed Waqilul Hafiz",
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: "Sayed Waqilul Hafiz",
      title: "Sayed Waqilul Hafiz — Expert SEO & AI-Search Strategist",
      description:
        "Hire Sayed Waqilul Hafiz (Wakil Hafiz), expert SEO & AI-Search Strategist in Dhaka. Specialized in technical SEO, organic growth, GEO, AEO & AI search audits.",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Sayed Waqilul Hafiz — Expert SEO & AI-Search Strategist",
      description:
        "Hire Sayed Waqilul Hafiz (Wakil Hafiz), expert SEO & AI-Search Strategist in Dhaka. Specialized in technical SEO, organic growth, GEO, AEO & AI search audits.",
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    alternates: { canonical: "/" },
    verification: snippets.googleVerification
      ? { google: snippets.googleVerification }
      : undefined,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const snippets = await getSnippetSettings();

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})()`,
          }}
        />
        {snippets.googleVerification && (
          <meta name="google-site-verification" content={snippets.googleVerification} />
        )}
        {snippets.headerScripts && (
          <div
            style={{ display: "none" }}
            dangerouslySetInnerHTML={{ __html: snippets.headerScripts }}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 antialiased">
        {/* Google Analytics 4 */}
        {snippets.googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${snippets.googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${snippets.googleAnalyticsId}');
              `}
            </Script>
          </>
        )}
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        {snippets.footerScripts && (
          <div
            style={{ display: "none" }}
            dangerouslySetInnerHTML={{ __html: snippets.footerScripts }}
          />
        )}
      </body>
    </html>
  );
}

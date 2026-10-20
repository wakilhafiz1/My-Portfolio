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
      default: "Sayed Waqilul Hafiz — Top SEO Expert & AI Search Strategist",
      template: "%s",
    },
    description:
      "Top SEO Expert Sayed Waqilul Hafiz (Wakil Hafiz) in Dhaka. Specialized in technical SEO audits, proven organic growth, AEO, GEO and AI search optimization.",
    keywords: [
      "Wakil Hafiz",
      "Sayed Waqilul Hafiz",
      "SEO Expert",
      "Technical SEO",
      "Digital Marketing",
      "Local SEO",
      "Ecommerce SEO",
    ],
    authors: [{ name: "Sayed Waqilul Hafiz", url: siteUrl }],
    creator: "Sayed Waqilul Hafiz",
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: "Sayed Waqilul Hafiz",
      title: "Sayed Waqilul Hafiz — Top SEO Expert & AI Search Strategist",
      description:
        "Top SEO Expert Sayed Waqilul Hafiz (Wakil Hafiz) in Dhaka. Specialized in technical SEO audits, proven organic growth, AEO, GEO and AI search optimization.",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Sayed Waqilul Hafiz — Top SEO Expert & AI Search Strategist",
      description:
        "Top SEO Expert Sayed Waqilul Hafiz (Wakil Hafiz) in Dhaka. Specialized in technical SEO audits, proven organic growth, AEO, GEO and AI search optimization.",
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    alternates: { canonical: "/" },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      ],
      shortcut: ["/favicon.ico"],
    },
    verification: {
      google: snippets.googleVerification || "yr-vH4u5MSQr9veQaYOPiIWji0C91xwBi_1r7Ouz9Ks",
      other: {
        "msvalidate.01": snippets.bingVerification || "7FF594A3440E288A079D7A7CC5D7E4B2",
      },
    },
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
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})()`,
          }}
        />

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

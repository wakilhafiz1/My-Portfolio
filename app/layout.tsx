import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sayed Waqilul Hafiz — SEO Expert & Digital Marketer",
    template: "%s | Sayed Waqilul Hafiz",
  },
  description:
    "Sayed Waqilul Hafiz is an SEO expert and digital marketer in Dhaka, Bangladesh, specialising in on-page, technical and off-page SEO, AEO, GEO and AI search optimisation.",
  keywords: [
    "SEO expert Bangladesh",
    "digital marketer Dhaka",
    "on-page SEO",
    "technical SEO",
    "AEO",
    "GEO",
    "AI search optimisation",
  ],
  authors: [{ name: "Sayed Waqilul Hafiz", url: siteUrl }],
  creator: "Sayed Waqilul Hafiz",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sayed Waqilul Hafiz",
    title: "Sayed Waqilul Hafiz — SEO Expert & Digital Marketer",
    description:
      "On-page, technical and off-page SEO, plus AEO, GEO and AI search optimisation. Based in Dhaka, Bangladesh.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sayed Waqilul Hafiz — SEO Expert & Digital Marketer",
    description:
      "On-page, technical and off-page SEO, plus AEO, GEO and AI search optimisation.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900 antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

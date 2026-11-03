import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  experimental: {
    agentUpgrade: "security",
  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
      {
        source: "/sayed-waqilul-hafiz-resume.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Sayed-Waqilul-Hafiz-Resume.pdf"',
          },
        ],
      },
      {
        source: "/sayed-waqilul-hafiz-cv.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Sayed-Waqilul-Hafiz-Resume.pdf"',
          },
        ],
      },
      {
        source: "/cv.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Sayed-Waqilul-Hafiz-Resume.pdf"',
          },
        ],
      },
      {
        source: "/Sayed%20Waqilul%20Hafiz.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Sayed-Waqilul-Hafiz-Resume.pdf"',
          },
        ],
      },
      {
        source: "/Sayed-Waqilul-Hafiz.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Sayed-Waqilul-Hafiz-Resume.pdf"',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/Sayed%20Waqilul%20Hafiz.pdf",
        destination: "/sayed-waqilul-hafiz-resume.pdf",
        permanent: true,
      },
      {
        source: "/Sayed-Waqilul-Hafiz.pdf",
        destination: "/sayed-waqilul-hafiz-resume.pdf",
        permanent: true,
      },
      {
        source: "/cv.pdf",
        destination: "/sayed-waqilul-hafiz-resume.pdf",
        permanent: true,
      },
      {
        source: "/favicon.ico",
        has: [
          {
            type: "query",
            key: "favicon",
          },
        ],
        destination: "/favicon.ico",
        permanent: true,
      },
      {
        source: "/best-seo-expert-in-bangladesh",
        destination: "/seo-expert-in-bangladesh",
        permanent: true,
      },
      {
        source: "/seo-expert-bangladesh",
        destination: "/seo-expert-in-bangladesh",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      {
        source: "/terms-of-service",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      {
        source: "/tos",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      // German Healthcare Case Study Legacy / Speculative Crawl Paths (Fix 404s)
      {
        source: "/pflegegrad-2",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/pflegegrad-3",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/pflegegrad-4",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/pflegegrad-5",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/hausnotruf",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/pflegebox-beantragen-2026-anspruch-tipps",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/pflegebox-2026-anspruch-kosten-inhalt",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/hausnotruf-2026-kosten-mobil-pflegekasse-explained",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/inkontinenz",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/pflegehilfsmittel-anspruch-antrag-kosten",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
      {
        source: "/hausnotruf-2026-anspruch-kosten-antrag",
        destination: "/case-studies/german-healthcare-seo-growth",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

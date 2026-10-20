import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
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
    ];
  },
};

export default nextConfig;

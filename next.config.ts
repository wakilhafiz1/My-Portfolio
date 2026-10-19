import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
        source: "/cv.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Sayed Waqilul Hafiz.pdf"',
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
            value: 'inline; filename="Sayed Waqilul Hafiz.pdf"',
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
            value: 'inline; filename="Sayed Waqilul Hafiz.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

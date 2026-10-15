import { ImageResponse } from "next/og";
import { person } from "@/lib/data";

export const alt = "Sayed Waqilul Hafiz — SEO Expert & Digital Marketer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "80px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 10% 10%, #EEF2FF 0%, transparent 40%), radial-gradient(circle at 90% 90%, #F5F3FF 0%, transparent 40%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              backgroundColor: "#4F46E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            SW
          </div>
          <span style={{ fontSize: "24px", fontWeight: 700, color: "#0F172A" }}>
            {person.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#F8FAFC",
              border: "1px solid #E2E8F0",
              alignSelf: "flex-start",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "#10B981",
              }}
            />
            <span style={{ fontSize: "18px", color: "#475569", fontWeight: 600 }}>
              {person.currentRole}
            </span>
          </div>

          <h1
            style={{
              fontSize: "58px",
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              maxWidth: "900px",
              margin: 0,
            }}
          >
            SEO that wins in Google and in AI answers.
          </h1>

          <p style={{ fontSize: "24px", color: "#64748B", margin: 0 }}>
            On-page, technical &amp; off-page SEO · AEO, GEO &amp; AI search
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E2E8F0",
            paddingTop: "24px",
          }}
        >
          <span style={{ fontSize: "18px", color: "#64748B", fontWeight: 500 }}>
            {person.location}
          </span>
          <span style={{ fontSize: "18px", color: "#4F46E5", fontWeight: 600 }}>
            wakilhafiz.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

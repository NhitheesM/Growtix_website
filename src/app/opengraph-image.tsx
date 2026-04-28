import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};


export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(145deg, #0A0F1C 0%, #111827 50%, #151B30 100%)",
          color: "#FFFFFF",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            borderRadius: "9999px",
            border: "1px solid rgba(94,187,71,0.35)",
            background: "rgba(94,187,71,0.10)",
            color: "#86EFAC",
            fontSize: 24,
            padding: "10px 18px",
          }}
        >
          Growtix by Speedocode Systems
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 940 }}>
          <div style={{ fontSize: 68, lineHeight: 1.08, fontWeight: 800 }}>
            Shopify Growth Operators
          </div>
          <div style={{ fontSize: 44, lineHeight: 1.15, color: "#6DD55A", fontWeight: 700 }}>
            Scale from 1L to 10L+ per month
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.35, color: "rgba(255,255,255,0.82)" }}>
            Ads + CRO + Retention growth systems built for Shopify brands.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 30,
            color: "rgba(255,255,255,0.72)",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          <div>40+ Brands Scaled</div>
          <div>3.2x Avg ROAS</div>
          <div>5Cr+ Revenue Generated</div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}


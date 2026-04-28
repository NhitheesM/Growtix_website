import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};


export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 18,
          padding: "56px 64px",
          background: "linear-gradient(145deg, #0A0F1C 0%, #111827 50%, #151B30 100%)",
          color: "#FFFFFF",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 800, maxWidth: 950 }}>
          Growtix Shopify Growth Engine
        </div>
        <div style={{ fontSize: 42, lineHeight: 1.15, fontWeight: 700, color: "#6DD55A", maxWidth: 920 }}>
          Profit-focused scaling with Ads, CRO, and Retention
        </div>
        <div style={{ fontSize: 28, lineHeight: 1.35, color: "rgba(255,255,255,0.82)" }}>
          Free growth audit in 24 hours.
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}


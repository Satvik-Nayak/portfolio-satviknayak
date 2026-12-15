import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Satvik Nayak — Software Developer, Computer Science Engineer & Founder of SN Tech Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #05070e 0%, #0a1022 60%, #111936 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #22d3ee, #3b82f6, #a855f7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#05070e",
            }}
          >
            SN
          </div>
          <span style={{ fontSize: "22px", color: "#38bdf8", fontWeight: 600 }}>
            satviknayak.dev · SN Tech Solutions
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.05 }}>
            Satvik Nayak
          </div>
          <div style={{ fontSize: "30px", color: "#cbd5e1", fontWeight: 500 }}>
            Software Developer | Computer Science Engineer | Technology Entrepreneur
          </div>
          <div style={{ fontSize: "22px", color: "#94a3b8" }}>
            Turning Ideas into Intelligent Digital Solutions · Founder &amp; CEO – SN Tech Solutions
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", color: "#38bdf8" }}>
          <span>Ankola, Karnataka · Bengaluru / Remote</span>
          <span>B.E. CSE (2026) · AI &amp; Full-Stack</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

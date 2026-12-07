import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Aaditya Sharma — Developer & AI/ML Student Portfolio";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFDF70",
          color: "#111111",
          padding: "48px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            background: "#FFFFFF",
            border: "2px solid #111111",
            borderRadius: "28px",
            padding: "56px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 20,
              letterSpacing: "0.14em",
              color: "#555555",
              textTransform: "uppercase",
            }}
          >
            <span>Developer Portfolio</span>
            <span
              style={{
                background: "#9365E8",
                color: "#FFFFFF",
                padding: "8px 18px",
                borderRadius: "9999px",
                fontSize: 16,
              }}
            >
              2026
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 88,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 0.95,
              }}
            >
              AADITYA SHARMA
            </div>
            <div
              style={{
                marginTop: 20,
                fontSize: 28,
                color: "#555555",
              }}
            >
              B.Tech CSE (AI &amp; ML) · Geeta University · Web, Data &amp; Applied AI
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(17,17,17,0.16)",
              paddingTop: 24,
              fontSize: 20,
              color: "#555555",
            }}
          >
            <span>github.com/adityasharma-jdp</span>
            <span>Panipat / Jodhpur · India</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

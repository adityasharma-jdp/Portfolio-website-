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
          background: "#080808",
          color: "#F1F1F1",
          padding: "56px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            background: "#F1F1F1",
            color: "#111111",
            borderRadius: "28px",
            padding: "56px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 20,
              letterSpacing: "0.2em",
              color: "#777777",
              textTransform: "uppercase",
            }}
          >
            <span>Developer Portfolio</span>
            <span>2026</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 90,
                fontWeight: 700,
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
                color: "#777777",
              }}
            >
              B.Tech CSE (AI &amp; ML) · Geeta University · Web &amp; Applied AI
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(17,17,17,0.16)",
              paddingTop: 24,
              fontSize: 20,
              color: "#777777",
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

import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";
import { siteConfig } from "@/data/site";

export const alt = "StackNova — Digital Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const markBase64 = readFileSync(
    join(process.cwd(), "public/images/stacknova-mark-dark.png")
  ).toString("base64");
  const markSrc = `data:image/png;base64,${markBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          backgroundColor: "#070A18",
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(124, 42, 232, 0.34), transparent 46%), radial-gradient(circle at 86% 78%, rgba(232, 155, 45, 0.24), transparent 44%)",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img
            src={markSrc}
            width={118}
            height={85}
            style={{ objectFit: "contain" }}
            alt="StackNova"
          />
          <div
            style={{
              display: "flex",
              fontSize: "44px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Stack</span>
            <span style={{ color: "#B87DFF" }}>Nova</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "940px",
          }}
        >
          <div
            style={{
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
            }}
          >
            Your Vision. Our Technology. Infinite Possibilities.
          </div>
          <div style={{ fontSize: "26px", color: "#A8AECC", lineHeight: 1.4 }}>
            {siteConfig.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A8AECC",
          }}
        >
          <span>{siteConfig.domain}</span>
          <span style={{ color: "#F0B042" }}>{siteConfig.instagramHandle}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.tagline}`;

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
          background: "#101C2C",
          color: "#F5F7FA",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#B9A47E" }}>
          JOTPM CONSULTING
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, lineHeight: 1.1 }}>{site.tagline}</div>
          <div style={{ fontSize: 24, color: "#B2BECE", maxWidth: 780 }}>
            Independent business and technology consulting.
          </div>
        </div>
        <div style={{ color: "#B2BECE", fontSize: 20 }}>
          Founder-led · Practical implementation
        </div>
      </div>
    ),
    size,
  );
}

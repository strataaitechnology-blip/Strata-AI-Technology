import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social preview (1200×630). Uses the built-in font, no network. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo-lockup-dark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "linear-gradient(135deg, #050b19 0%, #0a1a3f 100%)",
          color: "#f1f5ff",
        }}
      >
        <img src={logoSrc} width={420} height={117} alt="STRATA AI Technologies" />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
            }}
          >
            Technology That Builds What&apos;s Next.
          </div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#a3b2cf" }}>
            Software, AI &amp; Digital Solutions
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

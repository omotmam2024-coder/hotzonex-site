import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when a Hotzonex link is shared on WhatsApp, Facebook or LinkedIn. */
export default async function OpengraphImage() {
  // Rendered at build time, so the mark is read from disk and inlined as a data URI.
  const mark = await readFile(join(process.cwd(), "public/brand/hotzonex-mark-512.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  const services = ["Business internet", "Starlink", "Networks & MikroTik", "CCTV", "IT support", "Websites"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          background: "#161c5c",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ display: "flex", padding: 8, borderRadius: 20, background: "#ffffff" }}>
            <img src={markSrc} alt="" width={84} height={84} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 46, fontWeight: 800, letterSpacing: -1 }}>HOTZONEX</span>
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: 7, color: "#d6f24b" }}>IT SOLUTIONS</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2, maxWidth: 960 }}>
            Internet, networks and IT for organizations in South Sudan
          </div>
          <div style={{ marginTop: 20, fontSize: 28, color: "#c3c9f5" }}>
            {`Juba, South Sudan · ${siteConfig.contact.phone}`}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {services.map((service) => (
            <div
              key={service}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                fontSize: 24,
              }}
            >
              {service}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

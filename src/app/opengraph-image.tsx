import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { lowestVoucherPrice } from "@/lib/guide";

export const alt = "Hotzonex Wi-Fi — internet access and support in Juba, South Sudan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when a Hotzonex link is shared on WhatsApp, Facebook or X. */
export default async function OpengraphImage() {
  // Rendered at build time, so the logo is read from disk and inlined as a data URI.
  const logo = await readFile(join(process.cwd(), "public/brand/hotzonex-mark-512.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  const facts = [
    `${siteConfig.locations.length} offices in Juba`,
    lowestVoucherPrice ? `Vouchers from ${lowestVoucherPrice}` : "Prepaid Wi-Fi vouchers",
    "Wi-Fi 24/7 at Gorom",
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0a2558 0%, #1450b4 100%)",
          color: "#ffffff",
        }}
      >
        {/* The mark is dark blue: the white tile keeps it readable on the blue card. */}
        <div
          style={{
            position: "absolute",
            right: 64,
            top: 120,
            width: 330,
            height: 330,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 48,
            background: "#ffffff",
          }}
        >
          <img src={logoSrc} alt="" width={290} height={290} />
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
          <span>HOTZONEX</span>
          <span style={{ marginLeft: 14, color: "#f5a01e" }}>Wi-Fi</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, maxWidth: 700 }}>
            Internet access and support for everyday life in Juba.
          </div>
          <div style={{ marginTop: 22, fontSize: 27, color: "#b9cdee", maxWidth: 700 }}>
            Wi-Fi vouchers · Home & office internet · Starlink · MikroTik · IT support
          </div>
        </div>

        <div style={{ display: "flex", gap: 18 }}>
          {facts.map((fact) => (
            <div
              key={fact}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.14)",
                border: "1px solid rgba(255, 255, 255, 0.28)",
                fontSize: 26,
              }}
            >
              {fact}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

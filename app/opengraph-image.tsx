import { ImageResponse } from "next/og";
import { BUSINESS } from "@/lib/data/business";
import { OG_IMAGE } from "@/lib/site";

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

const GOLD = "#d4b46a";
const CREAM = "#f1e9d8";
const INK = "#141210";

/** Branded share card. Default font only, so nothing is fetched at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, #2a241c 0%, ${INK} 70%)`,
          border: `16px solid ${INK}`,
          outline: `2px solid ${GOLD}`,
          color: CREAM,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 12, color: GOLD, textTransform: "uppercase" }}>
          Barbershop
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 120, fontWeight: 700 }}>{BUSINESS.name}</div>
        <div style={{ display: "flex", width: 160, height: 4, marginTop: 28, background: GOLD }} />
        <div style={{ display: "flex", marginTop: 28, fontSize: 44 }}>{BUSINESS.tagline}</div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 28, color: GOLD }}>Barbershop · Book on WhatsApp</div>
      </div>
    ),
    size,
  );
}

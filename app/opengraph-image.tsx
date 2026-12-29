import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Roof Engine AI: Stop Paying for Leads You Never Convert.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#101D32", color: "#fff", padding: 72 }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d="M560 630 L1000 410 L1200 510" fill="none" stroke="#E87532" strokeWidth="6" />
          <path d="M680 630 L1000 470 L1200 570" fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="2" />
        </svg>
        <div style={{ fontSize: 34 }}>{site.name}</div>
        <div style={{ fontSize: 84, lineHeight: 1.08, letterSpacing: -2.5, maxWidth: 900, marginBottom: 130 }}>Stop Paying for Leads You Never Convert.</div>
      </div>
    ),
    size,
  );
}

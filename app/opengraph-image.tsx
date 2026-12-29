import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Roof Engine AI: Stop Paying for Leads You Never Convert.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFFFFF", color: "#102A56" }}>
        <div style={{ width: 800, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
          <div style={{ fontSize: 32 }}>{site.name}</div>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2.5 }}>Stop Paying for Leads You Never Convert.</div>
        </div>
        <div style={{ width: 400, display: "flex", flexDirection: "column", justifyContent: "flex-end", background: "#081A36", color: "#FFFFFF", fontSize: 28 }}>
          {["Inquiry", "AI reply", "Details", "Follow-up", "Inspection"].map((s, i) => (
            <div key={s} style={{ display: "flex", padding: "26px 40px", borderTop: "1px solid #24406f", background: i === 4 ? "#2C6BDB" : "#081A36" }}>{s}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Roof Engine AI: Stop Paying for Leads You Never Convert.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F3F0E8", color: "#202A27" }}>
        <div style={{ width: 800, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
          <div style={{ fontSize: 32 }}>{site.name}</div>
          <div style={{ fontSize: 80, lineHeight: 1.05, letterSpacing: -2.5 }}>Stop Paying for Leads You Never Convert.</div>
        </div>
        <div style={{ width: 400, display: "flex", flexDirection: "column", justifyContent: "flex-end", background: "#202A27", color: "#F3F0E8", fontSize: 28 }}>
          {["Inquiry", "AI reply", "Details", "Follow-up", "Inspection"].map((s, i) => (
            <div key={s} style={{ display: "flex", padding: "26px 40px", borderTop: "1px solid #4a5551", background: i === 4 ? "#B96D48" : "#202A27" }}>{s}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

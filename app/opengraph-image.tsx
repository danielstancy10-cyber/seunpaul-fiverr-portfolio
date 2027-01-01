import { ImageResponse } from "next/og";

export const alt = "Stancy Group — Web Development, AI Automation and Digital Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px", background: "linear-gradient(135deg,#080d16 0%,#101e32 55%,#163c50 100%)", color: "#fff", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div style={{ width: 58, height: 58, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 18, border: "1px solid #58a6ff", color: "#58a6ff", fontSize: 30, fontWeight: 800 }}>S</div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 800 }}>STANCY GROUP</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
        <div style={{ display: "flex", fontSize: 56, lineHeight: 1.05, fontWeight: 800 }}>Digital experiences that move businesses forward.</div>
        <div style={{ display: "flex", fontSize: 24, lineHeight: 1.35, color: "#b8c9dc" }}>Web development · AI automation · Digital systems · Recruitment landing pages</div>
      </div>
      <div style={{ display: "flex", fontSize: 18, color: "#7f9ab6" }}>stancygroup.vercel.app</div>
    </div>,
    { width: size.width, height: size.height }
  );
}

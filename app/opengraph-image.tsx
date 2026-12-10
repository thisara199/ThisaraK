import { ImageResponse } from "next/og";
export const alt = "Thisara K Rupasinghe — Senior Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#080b11",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        color: "#f1f4f9",
      }}
    >
      <div
        style={{
          color: "#78a8ff",
          fontSize: 24,
          marginBottom: 35,
          letterSpacing: 5,
        }}
      >
        THISARA K RUPASINGHE
      </div>
      <div style={{ fontSize: 88, lineHeight: 1.05, letterSpacing: -4 }}>
        Senior Software
      </div>
      <div
        style={{
          fontSize: 88,
          lineHeight: 1.05,
          color: "#78a8ff",
          letterSpacing: -4,
        }}
      >
        Engineer.
      </div>
      <div style={{ fontSize: 25, color: "#aab4c5", marginTop: 40 }}>
        Engineering intelligent digital ecosystems.
      </div>
    </div>,
    size,
  );
}

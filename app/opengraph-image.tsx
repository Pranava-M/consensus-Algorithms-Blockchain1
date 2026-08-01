import { ImageResponse } from "next/og";

export const alt = "Consensus Algorithms in Blockchain — A Comparative Explorer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#f2ede3",
          backgroundImage:
            "radial-gradient(at 20% 20%, rgba(168,55,31,0.16) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(31,77,61,0.14) 0px, transparent 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 24,
            color: "#a8371f",
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          consensus :: explorer
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 64,
            fontWeight: 600,
            color: "#1c1a15",
            lineHeight: 1.08,
            maxWidth: 950,
          }}
        >
          <span>Consensus Algorithms</span>
          <span>in Blockchain —</span>
          <span style={{ color: "#a8371f", fontStyle: "italic" }}>a comparative explorer</span>
        </div>
        <div style={{ display: "flex", gap: 28, marginTop: 44, fontSize: 22, color: "#6b6250" }}>
          <span>9 algorithms</span>
          <span>·</span>
          <span>20+ real chains</span>
          <span>·</span>
          <span>6 attack vectors</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

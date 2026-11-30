import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Railroot. Reliability runs deep. Unified backend infrastructure.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [logo, font] = await Promise.all([
    readFile(path.join(process.cwd(), "public/branding/wordmark-dark.png")),
    readFile(path.join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf")),
  ]);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", backgroundColor: "#080B12", color: "#F8FAFC", padding: "72px 84px", borderTop: "7px solid #2563EB", fontFamily: "Geist" }}>
      <img src={`data:image/png;base64,${logo.toString("base64")}`} width={222} height={44} alt="" />
      <span style={{ display: "flex", fontSize: 88, letterSpacing: "-5px", marginTop: 49 }}>Reliability runs <span style={{ color: "#60A5FA", marginLeft: 14 }}>deep.</span></span>
      <span style={{ fontSize: 31, color: "#94A3B8", marginTop: 15 }}>The unified infrastructure platform for modern engineering.</span>
      <span style={{ fontSize: 22, color: "#60A5FA", marginTop: 50 }}>Coming soon</span>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 600 }] },
  );
}

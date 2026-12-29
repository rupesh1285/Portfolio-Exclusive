import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Rupesh Agarwal. I build AI systems, then measure where they break.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when the link is shared on LinkedIn, WhatsApp or X. */
export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/Hero.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#050505", color: "#fff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${portrait}`} width={574} height={600} style={{ position: "absolute", right: 20, bottom: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 72, width: 700 }}>
          <div style={{ fontSize: 84, letterSpacing: -2, lineHeight: 1.05 }}>Rupesh Agarwal</div>
          <div style={{ fontSize: 40, marginTop: 28, lineHeight: 1.3, width: 520, color: "#d0d0d0" }}>I build AI systems, then measure where they break.</div>
        </div>
      </div>
    ),
    size,
  );
}

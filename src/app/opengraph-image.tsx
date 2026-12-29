import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { ui } from "@/content/ui";
import { highlight, tokenColor } from "@/lib/highlight";

export const alt = ui.og.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#2D3250";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";
const LIGHT = "#FFD98A";
const SOFT = "#383E63";

/** AI tarmog‘i: [x, y] qatlamlar bo‘yicha */
const layers = [
  [
    [20, 60],
    [20, 120],
  ],
  [
    [95, 25],
    [95, 90],
    [95, 155],
  ],
  [
    [170, 60],
    [170, 120],
  ],
] as const;
const links = [...layers[0].flatMap((a) => layers[1].map((b) => [a, b] as const)), ...layers[1].flatMap((a) => layers[2].map((b) => [a, b] as const))];

export default async function Image() {
  const [font, mono] = await Promise.all(["Fredoka-SemiBold.ttf", "JetBrainsMono-Medium.ttf"].map((file) => readFile(join(process.cwd(), "src/assets", file))));
  const { before, accent, after } = home.hero;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: NAVY, color: CREAM, fontFamily: "Fredoka", position: "relative" }}>
        <div style={{ position: "absolute", right: -90, top: 45, width: 540, height: 540, borderRadius: 540, background: YELLOW, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="190" height="180" viewBox="0 0 190 180" style={{ position: "absolute", left: 130, top: 20 }}>
            {links.map(([a, b], i) => (
              <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={NAVY} strokeWidth="5" />
            ))}
            {layers.flat().map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="15" fill={i % 3 === 1 ? CREAM : NAVY} stroke={NAVY} strokeWidth="5" />
            ))}
          </svg>
          <div style={{ position: "absolute", left: 0, top: 214, width: 440, display: "flex", flexDirection: "column", background: SOFT, borderRadius: 28 }}>
            <div style={{ display: "flex", alignItems: "center", padding: "18px 26px", borderBottom: `3px solid ${NAVY}`, fontFamily: "Mono", fontSize: 21 }}>
              {[YELLOW, LIGHT, CREAM].map((color) => (
                <div key={color} style={{ width: 14, height: 14, borderRadius: 14, background: color, marginRight: 9 }} />
              ))}
              <span style={{ marginLeft: 14 }}>{ui.og.file}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", padding: "26px 26px 34px", fontFamily: "Mono", fontSize: 27, lineHeight: 1.7 }}>
              {ui.og.code.map((line) => (
                <div key={line} style={{ display: "flex", whiteSpace: "pre" }}>
                  {highlight(line).map((token, i) => (
                    <span key={i} style={{ color: tokenColor[token.kind] }}>
                      {token.text}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 46 }}>
            <svg width="72" height="72" viewBox="0 0 100 100" style={{ marginRight: 18 }}>
              <rect width="100" height="100" rx="26" fill={YELLOW} />
              <g transform="translate(-3 -1)" fill={NAVY} stroke={NAVY}>
                <circle cx="36" cy="24" r="9" stroke="none" />
                <rect x="28" y="38" width="16" height="46" rx="8" stroke="none" />
                <line x1="44" y1="58" x2="70" y2="31" strokeWidth="16" strokeLinecap="round" />
                <line x1="48" y1="62" x2="71" y2="80" strokeWidth="16" strokeLinecap="round" />
              </g>
            </svg>
            Code<span style={{ color: YELLOW }}>Kids</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.05 }}>
            <span>{before}</span>
            <span style={{ color: YELLOW }}>{accent}</span>
            <span>{after}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 30, lineHeight: 1.35 }}>
            <span>{ui.og.text}</span>
            <span>{site.area}</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [
        { name: "Fredoka", data: font!, weight: 600, style: "normal" },
        { name: "Mono", data: mono!, weight: 500, style: "normal" },
      ],
    },
  );
}

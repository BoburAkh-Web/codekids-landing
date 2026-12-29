import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { ui } from "@/content/ui";

export const alt = ui.og.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#2D3250";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";

export default async function Image() {
  const font = await readFile(join(process.cwd(), "src/assets/Fredoka-SemiBold.ttf"));
  const { before, accent, after } = home.hero;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: NAVY, color: CREAM, fontFamily: "Fredoka", position: "relative" }}>
        <div style={{ position: "absolute", right: -90, top: 45, width: 540, height: 540, borderRadius: 540, background: YELLOW, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="390" height="390" viewBox="0 0 100 100">
            <path d="M50 18V8" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
            <circle cx="50" cy="7" r="4" fill={CREAM} stroke={NAVY} strokeWidth="2.5" />
            <rect x="28" y="18" width="44" height="28" rx="9" fill={NAVY} />
            <circle cx="41" cy="31" r="5" fill={CREAM} />
            <circle cx="59" cy="31" r="5" fill={CREAM} />
            <path d="M44 40h12" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" />
            <path d="M26 56L12 44M74 56l14-16" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
            <circle cx="11" cy="42" r="5" fill={NAVY} />
            <circle cx="89" cy="38" r="5" fill={NAVY} />
            <rect x="24" y="50" width="52" height="28" rx="7" fill={NAVY} />
            <circle cx="50" cy="64" r="8" fill={YELLOW} />
            <circle cx="50" cy="64" r="3" fill={NAVY} />
            <circle cx="33" cy="86" r="9" fill={NAVY} />
            <circle cx="33" cy="86" r="3.5" fill={CREAM} />
            <circle cx="67" cy="86" r="9" fill={NAVY} />
            <circle cx="67" cy="86" r="3.5" fill={CREAM} />
          </svg>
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
    { ...size, fonts: [{ name: "Fredoka", data: font, weight: 600, style: "normal" }] },
  );
}

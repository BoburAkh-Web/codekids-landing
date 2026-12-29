import { cn } from "cn";
import type { CSSProperties } from "react";
import type { TrackId } from "@/content/tracks";

const NAVY = "#2D3250";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";

const fly = (x: number, y: number, r: number, delay: number) =>
  ({ "--fx": `${x}px`, "--fy": `${y}px`, "--fr": `${r}deg`, "--fd": `${delay}ms` }) as CSSProperties;

interface Props {
  className?: string;
  /** Sahifa ochilganda qismlari uchib kelib yig‘iladi */
  assemble?: boolean;
  /** Yo‘nalishga mos anjom */
  kit?: TrackId;
  mood?: "happy" | "lost";
}

/** Brend maskoti. Bezak sifatida ishlatiladi, ekran o‘quvchidan yashirin. */
export function RobotSvg({ className, assemble, kit, mood = "happy" }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={cn("rb overflow-visible", assemble && "rb-assemble", className)}
    >
      <g className="rb-fly" style={fly(-46, 34, -200, 60)}>
        <circle cx="33" cy="86" r="9" fill={NAVY} />
        <circle cx="33" cy="86" r="3.5" fill={CREAM} />
      </g>
      <g className="rb-fly" style={fly(48, 30, 200, 120)}>
        <circle cx="67" cy="86" r="9" fill={NAVY} />
        <circle cx="67" cy="86" r="3.5" fill={CREAM} />
      </g>
      <g className="rb-fly" style={fly(-60, -6, -90, 260)}>
        <g className="rb-arm-l">
          <path d="M26 56L12 44" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
          <circle cx="11" cy="42" r="5" fill={NAVY} />
        </g>
      </g>
      <g className="rb-fly" style={fly(60, -20, 90, 320)}>
        <g className="rb-arm-r">
          <path d="M74 56l14-16" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
          <circle cx="89" cy="38" r="5" fill={NAVY} />
        </g>
      </g>
      <g className="rb-fly" style={fly(0, 50, 20, 0)}>
        <rect x="24" y="50" width="52" height="28" rx="7" fill={NAVY} />
        <circle cx="50" cy="64" r="8" fill={YELLOW} />
        <circle cx="50" cy="64" r="3" fill={NAVY} />
      </g>
      <g className="rb-fly" style={fly(-14, -60, -40, 180)}>
        <g className="rb-look">
          <path d="M50 18V8" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
          <circle cx="50" cy="7" r="4" fill={CREAM} stroke={NAVY} strokeWidth="2.5" />
          <rect x="28" y="18" width="44" height="28" rx="9" fill={NAVY} />
          <g className="rb-lids">
            <circle cx="41" cy="31" r="5" fill={CREAM} />
            <circle cx="59" cy="31" r="5" fill={CREAM} />
            <g className="rb-pupils" fill={NAVY}>
              <circle cx="41" cy="31" r="2.2" />
              <circle cx="59" cy="31" r="2.2" />
            </g>
          </g>
          {mood === "happy" ? (
            <path d="M44 40h12" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" />
          ) : (
            <path d="M44 41q3-3 6 0t6 0" fill="none" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" />
          )}
          {kit === "junior" && (
            <path d="M50-5l3.500 7.200 7.900 1.100-5.700 5.600 1.300 7.900L50 13l-7 3.800 1.300-7.900-5.700-5.600 7.900-1.100Z" fill={CREAM} stroke={NAVY} strokeWidth="2.500" strokeLinejoin="round" />
          )}
          {kit === "pro" && (
            <g fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round">
              <path d="M26 30C24 8 76 8 74 30" />
              <path d="M26 28v8M74 28v8" stroke={YELLOW} strokeWidth="7" />
            </g>
          )}
        </g>
      </g>
      {kit === "robototexnika" && (
        <g className="rb-fly" style={fly(30, 30, 90, 420)}>
          <path d="M84 40l10-14" stroke={CREAM} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M91 28a6.5 6.5 0 1 1 8-7l-5 1-1 4Z" fill={CREAM} stroke={CREAM} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="88" cy="38" r="5" fill={NAVY} />
        </g>
      )}
      {kit === "junior" && (
        <g className="rb-fly" style={fly(0, 40, -40, 420)}>
          <rect x="31" y="56" width="38" height="19" rx="9.5" fill={CREAM} stroke={NAVY} strokeWidth="2.5" />
          <path d="M41 61.500v8M37 65.500h8" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
          <circle cx="57" cy="67.500" r="2.500" fill={YELLOW} stroke={NAVY} strokeWidth="1.200" />
          <circle cx="62.500" cy="63" r="2.500" fill={NAVY} />
        </g>
      )}
      {kit === "pro" && (
        <g className="rb-fly" style={fly(0, 40, 30, 420)}>
          <rect x="29" y="53" width="42" height="25" rx="4" fill={CREAM} stroke={NAVY} strokeWidth="2.5" />
          <path d="M43 60l-5 5.500 5 5.500M57 60l5 5.500-5 5.500" fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 80h52" stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

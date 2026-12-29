import { cn } from "cn";
import type { CSSProperties } from "react";

const NAVY = "#2D3250";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";

const fly = (x: number, y: number, r: number, delay: number) =>
  ({ "--fx": `${x}px`, "--fy": `${y}px`, "--fr": `${r}deg`, "--fd": `${delay}ms` }) as CSSProperties;

interface Props {
  className?: string;
  /** Sahifa ochilganda qismlari uchib kelib yig‘iladi */
  assemble?: boolean;
}

/** Faqat robototexnika yo‘nalishida ishlatiladi. Bezak, ekran o‘quvchidan yashirin. */
export function RobotSvg({ className, assemble }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={cn("rb overflow-visible", assemble && "assemble", className)}
    >
      <g className="fly" style={fly(-46, 34, -200, 60)}>
        <circle cx="33" cy="86" r="9" fill={NAVY} />
        <circle cx="33" cy="86" r="3.5" fill={CREAM} />
      </g>
      <g className="fly" style={fly(48, 30, 200, 120)}>
        <circle cx="67" cy="86" r="9" fill={NAVY} />
        <circle cx="67" cy="86" r="3.5" fill={CREAM} />
      </g>
      <g className="fly" style={fly(-60, -6, -90, 260)}>
        <g className="rb-arm-l">
          <path d="M26 56L12 44" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
          <circle cx="11" cy="42" r="5" fill={NAVY} />
        </g>
      </g>
      <g className="fly" style={fly(60, -20, 90, 320)}>
        <g className="rb-arm-r">
          <path d="M74 56l14-16" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
          <circle cx="89" cy="38" r="5" fill={NAVY} />
        </g>
      </g>
      <g className="fly" style={fly(0, 50, 20, 0)}>
        <rect x="24" y="50" width="52" height="28" rx="7" fill={NAVY} />
        <circle cx="50" cy="64" r="8" fill={YELLOW} />
        <circle cx="50" cy="64" r="3" fill={NAVY} />
      </g>
      <g className="fly" style={fly(-14, -60, -40, 180)}>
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
          <path d="M44 40h12" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

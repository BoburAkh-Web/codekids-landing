import { cn } from "cn";
import type { CSSProperties } from "react";
import { RobotSvg } from "@/components/robot/robot-svg";
import { home } from "@/content/home";
import type { TrackId } from "@/content/tracks";
import { Code, CodeWindow } from "./code";

const NAVY = "#2D3250";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";
const LIGHT = "#FFD98A";
const t = home.tracks.visuals;

const fly = (x: number, y: number, r: number, delay: number) =>
  ({ "--fx": `${x}px`, "--fy": `${y}px`, "--fr": `${r}deg`, "--fd": `${delay}ms` }) as CSSProperties;

function Motor() {
  return (
    <svg viewBox="0 0 100 60" aria-hidden="true" className="block w-full">
      <path d="M6 20h16M6 40h16" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <rect x="20" y="10" width="40" height="40" rx="8" fill={NAVY} />
      <path d="M30 20v20M40 20v20M50 20v20" stroke={YELLOW} strokeWidth="4" strokeLinecap="round" />
      <path d="M60 30h12" stroke={NAVY} strokeWidth="7" />
      <g className="motor-spin">
        {[0, 60, 120].map((angle) => (
          <rect key={angle} x="75" y="10" width="8" height="40" rx="2" fill={NAVY} transform={`rotate(${angle} 79 30)`} />
        ))}
        <circle cx="79" cy="30" r="14" fill={NAVY} />
        <circle cx="79" cy="30" r="5" fill={CREAM} />
      </g>
    </svg>
  );
}

/** Yopiq kartochkadagi kichik ko‘rinish */
export function RobotCorner() {
  return (
    <div className="rounded-full bg-yellow-soft p-[14%]">
      <RobotSvg className="block w-full" />
    </div>
  );
}

function RobotVisual({ assemble }: { assemble: boolean }) {
  return (
    <div className="mx-auto max-w-68">
      <div className="rounded-full bg-yellow-soft p-[13%]">
        <RobotSvg assemble={assemble} className="block w-full" />
      </div>
      <div className="relative -mt-10 ml-auto w-2/5 rounded-chip bg-cream p-3">
        <Motor />
      </div>
    </div>
  );
}

function BlockShape({ y, w, fill, hat, children }: { y: number; w: number; fill: string; hat?: boolean; children: string }) {
  const top = hat ? `M10 ${y + 6}q22-14 44 0` : `M10 ${y}h10l5 6h12l5-6`;
  return (
    <>
      <path
        d={`${top}H${w}a6 6 0 0 1 6 6v${hat ? 16 : 22}a6 6 0 0 1-6 6H42l-5 6H25l-5-6H10a6 6 0 0 1-6-6V${y + (hat ? 12 : 6)}a6 6 0 0 1 6-6Z`}
        fill={fill}
        stroke={NAVY}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text x="15" y={y + 23} fontSize="13.5" fontWeight="800" fill={fill === NAVY ? CREAM : NAVY}>
        {children}
      </text>
    </>
  );
}

/** 10–13 yosh: bloklar va ular boshqaradigan o‘yin */
export function JuniorVisual({ assemble = false, className }: { assemble?: boolean; className?: string }) {
  const [start, repeat, move] = t.junior.blocks;
  return (
    <svg viewBox="0 0 240 262" aria-hidden="true" className={cn("block w-full overflow-visible", assemble && "assemble", className)}>
      <g className="fly" style={fly(50, -60, 12, 0)}>
        <rect x="20" y="4" width="216" height="142" rx="16" fill={NAVY} />
        <path d="M20 30h216" stroke={CREAM} strokeOpacity="0.15" strokeWidth="2" />
        <circle cx="36" cy="17" r="4" fill={YELLOW} />
        <circle cx="49" cy="17" r="4" fill={LIGHT} />
        <text x="222" y="22" textAnchor="end" fontSize="13" fontWeight="700" fill={CREAM} className="font-mono">
          {t.junior.score}
        </text>
        <path d="M36 128h70M124 102h44M184 76h38" stroke={YELLOW} strokeWidth="12" strokeLinecap="round" />
        <circle cx="146" cy="80" r="7" fill={LIGHT} />
        <path d="M203 38l5 10 11 1.6-8 7.8 1.9 11-9.9-5.2-9.9 5.2 1.9-11-8-7.8 11-1.6z" fill={YELLOW} />
        <rect x="60" y="96" width="25" height="25" rx="6" fill={CREAM} className="game-hop" />
      </g>
      <g className="fly" style={fly(-70, 30, -20, 120)}>
        <BlockShape y={132} w={156} fill={YELLOW} hat>
          {start}
        </BlockShape>
      </g>
      <g className="fly" style={fly(-80, 50, 16, 220)}>
        <BlockShape y={172} w={136} fill={CREAM}>
          {repeat}
        </BlockShape>
      </g>
      <g className="fly" style={fly(-60, 80, -12, 320)}>
        <BlockShape y={212} w={176} fill={NAVY}>
          {move}
        </BlockShape>
      </g>
    </svg>
  );
}

/** 14–18 yosh: kod, bot suhbati va AI so‘rovi */
function ProVisual() {
  return (
    <div aria-hidden="true">
      <CodeWindow file="bot.js">
        <Code code={t.pro.code} still className="px-4 py-3 text-[0.8125rem] md:text-[0.8125rem]" />
      </CodeWindow>
      <div className="relative z-10 -mt-3 flex flex-col gap-2 px-3 font-bold text-navy">
        <p className="self-end rounded-chip rounded-br-sm bg-yellow px-4 py-2 font-mono text-sm">{t.pro.command}</p>
        <p className="self-start rounded-chip rounded-bl-sm bg-cream px-4 py-2">{t.pro.reply}</p>
      </div>
      <div className="mt-4 rounded-chip border-2 border-cream/25 px-4 py-3 text-cream">
        <p className="text-sm font-extrabold text-yellow">{t.pro.promptLabel}</p>
        <p className="font-mono text-sm">{t.pro.prompt}</p>
      </div>
    </div>
  );
}

export function TrackVisual({ id, assemble }: { id: TrackId; assemble: boolean }) {
  if (id === "robototexnika") return <RobotVisual assemble={assemble} />;
  if (id === "junior") return <JuniorVisual assemble={assemble} className="mx-auto max-w-76" />;
  return <ProVisual />;
}

"use client";

import { cn } from "cn";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { home } from "@/content/home";
import type { TrackId } from "@/content/tracks";

const NAVY = "#2D3250";
const SOFT = "#383E63";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";
const LIGHT = "#FFD98A";

/** Harakat vaqti: `wait` kechikish (ms), `x`/`y` siljish (SVG birligida) */
const at = (wait: number, x = 0, y = 0) => ({ "--w": `${wait}ms`, "--mx": `${x}px`, "--my": `${y}px` }) as CSSProperties;
const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Frame({ x = 10, y = 9, w = 100, h = 62, fill = CREAM, children }: { x?: number; y?: number; w?: number; h?: number; fill?: string; children?: ReactNode }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} />
      <path d={`M${x} ${y + 10}h${w}`} stroke={fill === CREAM ? NAVY : CREAM} strokeOpacity="0.18" strokeWidth="1.5" />
      <circle cx={x + 7} cy={y + 5} r="1.8" fill={YELLOW} />
      <circle cx={x + 13} cy={y + 5} r="1.8" fill={fill === CREAM ? NAVY : LIGHT} />
      {children}
    </>
  );
}

/** Yozilayotgan kod qatorlari: [chekinish, uzunlik, rang] */
function Lines({ x, y, gap = 8, rows }: { x: number; y: number; gap?: number; rows: [number, number, string][] }) {
  return rows.map(([indent, width, color], i) => (
    <rect key={i} x={x + indent} y={y + i * gap} width={width} height="3.6" rx="1.8" fill={color} className="art-type" style={at(i * 260)} />
  ));
}

function Mono({ x, y, size = 9, fill = CREAM, middle, className, wait = 0, children }: { x: number; y: number; size?: number; fill?: string; middle?: boolean; className?: string; wait?: number; children: string }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight="700" fill={fill} textAnchor={middle ? "middle" : undefined} className={cn("font-mono", className)} style={at(wait)}>
      {children}
    </text>
  );
}

function Gear({ x, y, r, className }: { x: number; y: number; r: number; className?: string }) {
  return (
    <g className={className}>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={x - r * 0.17} y={y - r * 1.25} width={r * 0.34} height={r * 0.5} rx="1" fill={NAVY} transform={`rotate(${i * 45} ${x} ${y})`} />
      ))}
      <circle cx={x} cy={y} r={r} fill={NAVY} />
      <circle cx={x} cy={y} r={r * 0.38} fill={YELLOW} />
    </g>
  );
}

const Pointer = ({ x, y, style, className }: { x: number; y: number; style?: CSSProperties; className?: string }) => (
  <path d={`M${x} ${y}l4.5 13 2.7-5.3 5.6-2z`} fill={YELLOW} stroke={NAVY} strokeWidth="1.6" strokeLinejoin="round" className={className} style={style} />
);

const art: Record<TrackId, ReactNode[]> = {
  robototexnika: [
    // Elektr sxema: tok yuradi, chiroq yonadi
    <g key="r1">
      <path d="M22 56V22H98V56H72M48 56H22" {...line} stroke={NAVY} strokeWidth="4" />
      <path d="M48 46v20M56 50v12M64 46v20M72 50v12" {...line} stroke={NAVY} strokeWidth="4" />
      <circle cx="60" cy="22" r="12" fill={CREAM} stroke={NAVY} strokeWidth="4" />
      <path d="M53 15l14 14M67 15L53 29" {...line} stroke={NAVY} strokeWidth="3" />
      <g className="art-blink" stroke={YELLOW} strokeWidth="4" strokeLinecap="round">
        <path d="M60 5V2M43 11l-3-3M77 11l3-3" />
      </g>
      <circle cx="22" cy="56" r="4" fill={YELLOW} stroke={NAVY} strokeWidth="2" className="art-move" style={at(0, 0, -34)} />
    </g>,
    // 3D model
    <g key="r2">
      <path d="M12 68H108M28 74l12-16M92 74L80 58" stroke={NAVY} strokeOpacity="0.3" strokeWidth="2" />
      <g stroke={NAVY} strokeWidth="3" strokeLinejoin="round">
        <path d="M60 10l28 14-28 14-28-14z" fill={CREAM} className="art-show" style={at(700)} />
        <path d="M32 24l28 14v30L32 54z" fill={YELLOW} className="art-show" style={at(0)} />
        <path d="M88 24L60 38v30l28-14z" fill={NAVY} className="art-show" style={at(350)} />
      </g>
      <circle cx="60" cy="24" r="5" fill={NAVY} className="art-show" style={at(1050)} />
    </g>,
    // Motor va g‘ildirak
    <g key="r3">
      <rect x="14" y="26" width="42" height="28" rx="6" fill={NAVY} />
      <path d="M22 33v14M30 33v14" {...line} stroke={YELLOW} strokeWidth="3" />
      <path d="M56 40h24" stroke={NAVY} strokeWidth="6" />
      <Gear x={84} y={40} r={18} className="art-spin" />
      <path d="M14 34C4 34 6 14 20 12M14 46C4 46 6 66 20 68" {...line} stroke={NAVY} strokeWidth="3" />
    </g>,
    // Buyruqlar va yo‘l
    <g key="r4">
      <rect x="10" y="10" width="34" height="16" rx="5" fill={NAVY} className="art-show" style={at(0)} />
      <rect x="10" y="32" width="34" height="16" rx="5" fill={NAVY} className="art-show" style={at(350)} />
      <rect x="10" y="54" width="34" height="16" rx="5" fill={NAVY} className="art-show" style={at(700)} />
      <path d="M27 22v-8M23.5 17l3.5-3.5 3.5 3.5M20 43v-3h12M29 36.5l3.5 3.5-3.5 3.5M27 58v8M23.5 63l3.5 3.5 3.5-3.5" {...line} stroke={YELLOW} strokeWidth="2.6" />
      <path d="M60 66V34h36V18" {...line} stroke={NAVY} strokeOpacity="0.25" strokeWidth="8" />
      <path d="M60 66V34h36V18" {...line} stroke={NAVY} strokeWidth="4" pathLength="1" className="art-draw" style={at(400)} />
      <circle cx="96" cy="16" r="6" fill={YELLOW} stroke={NAVY} strokeWidth="3" />
    </g>,
  ],
  junior: [
    // Papkalar
    <g key="j1">
      <Frame />
      {[24, 53, 82].map((x, i) => (
        <g key={x} className="art-show" style={at(i * 300)}>
          <path d={`M${x - 5} 30h8l3 4h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H${x - 5}a2 2 0 0 1-2-2V32a2 2 0 0 1 2-2z`} fill={i === 1 ? NAVY : YELLOW} />
          <rect x={x - 5} y="57" width="18" height="3" rx="1.5" fill={NAVY} opacity="0.35" />
        </g>
      ))}
      <Pointer x={88} y={44} className="art-move" style={at(0, -28, 4)} />
    </g>,
    // Bloklar ulanadi
    <g key="j2">
      {[
        { y: 8, w: 62, c: YELLOW },
        { y: 27, w: 78, c: NAVY },
        { y: 46, w: 54, c: CREAM },
      ].map(({ y, w, c }, i) => (
        <g key={y} className="art-show" style={at(i * 400)}>
          <path d={`M22 ${y}h6l3 4h8l3-4h${w - 20}a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H42l-3 4h-8l-3-4h-6a4 4 0 0 1-4-4V${y + 4}a4 4 0 0 1 4-4z`} fill={c} stroke={NAVY} strokeWidth="2" />
          <rect x="28" y={y + 8} width={w * 0.42} height="3.6" rx="1.8" fill={c === NAVY ? CREAM : NAVY} />
          <circle cx={28 + w * 0.42 + 8} cy={y + 9.8} r="4" fill={c === NAVY ? YELLOW : c === YELLOW ? CREAM : LIGHT} />
        </g>
      ))}
    </g>,
    // Ballli o‘yin
    <g key="j3">
      <Frame fill={NAVY}>
        <path d="M18 62h30M58 50h20M86 38h16" stroke={YELLOW} strokeWidth="5" strokeLinecap="round" />
        <rect x="27" y="47" width="11" height="11" rx="2.5" fill={CREAM} className="art-jump" />
        <path d="M94 22l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" fill={YELLOW} className="art-blink" />
        <circle cx="68" cy="40" r="3.5" fill={LIGHT} />
        <Mono x={18} y={33} size={9}>120</Mono>
      </Frame>
    </g>,
    // Birinchi sahifa
    <g key="j4">
      <Frame>
        <text x="20" y="38" fontSize="14" fontWeight="600" fill={NAVY} className="art-show font-display">
          {home.hero.scene.page.title}
        </text>
        <rect x="20" y="44" width="40" height="3.5" rx="1.7" fill={NAVY} opacity="0.4" className="art-type" style={at(300)} />
        <rect x="20" y="51" width="32" height="3.5" rx="1.7" fill={NAVY} opacity="0.4" className="art-type" style={at(500)} />
        <rect x="70" y="26" width="32" height="36" rx="4" fill={YELLOW} className="art-show" style={at(800)} />
      </Frame>
    </g>,
    // Kamera ramkasi narsani taniydi
    <g key="j5">
      <rect x="10" y="9" width="100" height="62" rx="6" fill={NAVY} />
      <path d="M46 34h26v16a8 8 0 0 1-8 8H54a8 8 0 0 1-8-8zM72 38h5a6 6 0 0 1 0 12h-5" fill={CREAM} stroke={CREAM} strokeWidth="2" fillOpacity="1" />
      <path d="M74 39.5h3a4.5 4.5 0 0 1 0 9h-3z" fill={NAVY} />
      <g className="art-focus" fill="none" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 34v-8h8M82 26h8v8M90 58v8h-8M42 66h-8v-8" />
      </g>
      <g className="art-show" style={at(1100)}>
        <rect x="16" y="14" width="26" height="9" rx="3" fill={YELLOW} />
        <path d="M21 18.5l2 2 4-4" {...line} stroke={NAVY} strokeWidth="2" />
        <rect x="30" y="17" width="8" height="3" rx="1.5" fill={NAVY} />
      </g>
    </g>,
    // Ovoz to‘lqini
    <g key="j6">
      <rect x="10" y="9" width="100" height="62" rx="6" fill={NAVY} />
      {[10, 22, 34, 18, 42, 28, 46, 24, 36, 14, 26, 10].map((h, i) => (
        <rect key={i} x={19 + i * 7} y={40 - h / 2} width="4" height={h} rx="2" fill={i % 3 ? CREAM : YELLOW} className="art-wave" style={at(i * 110)} />
      ))}
    </g>,
    // Dizayn ramkasi va kursor
    <g key="j7">
      <rect x="20" y="12" width="52" height="56" rx="4" fill={CREAM} />
      <rect x="27" y="19" width="38" height="18" rx="3" fill={LIGHT} />
      <rect x="27" y="43" width="26" height="3.5" rx="1.7" fill={NAVY} opacity="0.4" />
      <g className="art-move" style={at(0, 26, -8)}>
        <rect x="27" y="52" width="24" height="10" rx="5" fill={NAVY} />
        <path d="M24 49h30v16H24z" fill="none" stroke={NAVY} strokeWidth="1.5" strokeDasharray="3 2.5" />
        <Pointer x={48} y={60} />
      </g>
      <circle cx="98" cy="22" r="6" fill={YELLOW} />
      <circle cx="98" cy="40" r="6" fill={NAVY} />
      <circle cx="98" cy="58" r="6" fill={CREAM} />
    </g>,
    // Taqdimot
    <g key="j8">
      <path d="M60 58v8M44 74l16-10 16 10" {...line} stroke={NAVY} strokeWidth="4" />
      <rect x="14" y="8" width="92" height="50" rx="5" fill={NAVY} />
      <rect x="22" y="16" width="34" height="5" rx="2.5" fill={YELLOW} className="art-type" />
      <rect x="22" y="26" width="26" height="3.5" rx="1.7" fill={CREAM} className="art-type" style={at(300)} />
      <rect x="22" y="33" width="30" height="3.5" rx="1.7" fill={CREAM} className="art-type" style={at(500)} />
      <rect x="64" y="16" width="34" height="34" rx="4" fill={CREAM} />
      <path d="M77 26l12 7-12 7z" fill={NAVY} className="art-blink" />
    </g>,
  ],
  pro: [
    // Kod va sahifa yonma-yon
    <g key="p1">
      <Frame x={6} y={10} w={56} h={60} fill={SOFT}>
        <Lines x={13} y={27} rows={[[0, 26, YELLOW], [4, 32, CREAM], [4, 22, LIGHT], [0, 28, YELLOW]]} />
      </Frame>
      <Frame x={58} y={18} w={56} h={52}>
        <rect x="65" y="35" width="30" height="6" rx="2" fill={NAVY} className="art-show" style={at(900)} />
        <rect x="65" y="46" width="40" height="3.5" rx="1.7" fill={NAVY} opacity="0.4" className="art-show" style={at(1200)} />
        <rect x="65" y="54" width="20" height="8" rx="4" fill={YELLOW} className="art-show" style={at(1500)} />
      </Frame>
    </g>,
    // Moslashuvchan sahifa
    <g key="p2">
      <Frame x={8} y={9} w={74} h={56}>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={15 + i * 21} y="38" width="18" height="20" rx="3" fill={i === 1 ? NAVY : LIGHT} />
        ))}
        <rect x="15" y="25" width="34" height="6" rx="2" fill={NAVY} />
      </Frame>
      <g className="art-show" style={at(500)}>
        <rect x="78" y="22" width="34" height="52" rx="6" fill={CREAM} stroke={NAVY} strokeWidth="4" />
        <rect x="85" y="30" width="16" height="4.5" rx="2" fill={NAVY} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x="85" y={39 + i * 10} width="20" height="7.5" rx="2" fill={i === 1 ? NAVY : YELLOW} className="art-show" style={at(800 + i * 250)} />
        ))}
      </g>
    </g>,
    // Git tarmoqlari
    <g key="p3">
      <path d="M14 54H106" {...line} stroke={CREAM} strokeWidth="4" pathLength="1" className="art-draw" />
      <path d="M34 54C44 54 42 26 54 26H72C84 26 82 54 92 54" {...line} stroke={YELLOW} strokeWidth="4" pathLength="1" className="art-draw" style={at(500)} />
      {[14, 34, 92].map((x, i) => (
        <circle key={x} cx={x} cy="54" r="6" fill={NAVY} stroke={CREAM} strokeWidth="4" className="art-show" style={at(i * 500)} />
      ))}
      {[54, 72].map((x, i) => (
        <circle key={x} cx={x} cy="26" r="6" fill={NAVY} stroke={YELLOW} strokeWidth="4" className="art-show" style={at(700 + i * 250)} />
      ))}
    </g>,
    // Shart, takrorlash, funksiya
    <g key="p4">
      <Mono x={12} y={24} fill={YELLOW} className="art-show">{"if (ok) {"}</Mono>
      <Mono x={23} y={38} className="art-show" wait={350}>{"run();"}</Mono>
      <Mono x={12} y={52} fill={YELLOW} className="art-show" wait={700}>{"}"}</Mono>
      <Mono x={12} y={66} fill={LIGHT} className="art-show" wait={1050}>{"for (…) { }"}</Mono>
      <path d="M100 14v44M94 52l6 7 6-7" {...line} stroke={CREAM} strokeWidth="3" pathLength="1" className="art-draw" style={at(400)} />
    </g>,
    // Bosiladigan sayt
    <g key="p5">
      <Frame>
        <text x="60" y="42" textAnchor="middle" fontSize="18" fontWeight="600" fill={NAVY} className="font-display">
          +1
        </text>
        <g className="art-press">
          <rect x="38" y="48" width="44" height="14" rx="7" fill={YELLOW} />
          <rect x="48" y="53.5" width="24" height="3.5" rx="1.7" fill={NAVY} />
        </g>
        <Pointer x={72} y={56} className="art-press" />
      </Frame>
    </g>,
    // Bot suhbati
    <g key="p6">
      <g className="art-show">
        <rect x="58" y="9" width="50" height="17" rx="7" fill={YELLOW} />
        <Mono x={83} y={20.5} size={8} fill={NAVY} middle>/start</Mono>
      </g>
      <g className="art-show" style={at(700)}>
        <rect x="12" y="31" width="58" height="17" rx="7" fill={CREAM} />
        <rect x="20" y="37.5" width="40" height="4" rx="2" fill={NAVY} />
      </g>
      <g className="art-show" style={at(1300)}>
        <rect x="12" y="54" width="30" height="15" rx="5" fill={SOFT} stroke={CREAM} strokeWidth="2" />
        <rect x="47" y="54" width="30" height="15" rx="5" fill={SOFT} stroke={CREAM} strokeWidth="2" />
        <rect x="19" y="60" width="16" height="3.5" rx="1.7" fill={CREAM} />
        <rect x="54" y="60" width="16" height="3.5" rx="1.7" fill={CREAM} />
      </g>
    </g>,
    // So‘rov va tekshiruv ro‘yxati
    <g key="p7">
      <rect x="10" y="9" width="100" height="22" rx="6" fill={SOFT} />
      <Mono x={17} y={23.5} fill={YELLOW}>{">"}</Mono>
      <rect x="28" y="18" width="60" height="4" rx="2" fill={CREAM} className="art-type" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="14" y={38 + i * 12.5} width="8" height="8" rx="2" fill="none" stroke={CREAM} strokeWidth="1.8" />
          <path d={`M15.5 ${42 + i * 12.5}l2.5 2.5 5-6`} {...line} stroke={YELLOW} strokeWidth="2.6" pathLength="1" className="art-draw" style={at(700 + i * 400)} />
          <rect x="30" y={40 + i * 12.5} width={[58, 44, 66][i]} height="4" rx="2" fill={CREAM} opacity="0.75" />
        </g>
      ))}
    </g>,
    // AI mahsulot: kirish, tarmoq, natija
    <g key="p8">
      <g stroke={CREAM} strokeOpacity="0.5" strokeWidth="2">
        <path d="M30 40L52 20M30 40L52 40M30 40L52 60M52 20L74 30M52 40L74 30M52 60L74 50M52 40L74 50M52 20L74 50M52 60L74 30" />
      </g>
      <rect x="8" y="31" width="22" height="18" rx="5" fill={CREAM} />
      <rect x="13" y="38" width="12" height="4" rx="2" fill={NAVY} />
      {[
        [52, 20],
        [52, 40],
        [52, 60],
        [74, 30],
        [74, 50],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5.5" fill={YELLOW} className="art-blink" style={at(i < 3 ? 200 : 700)} />
      ))}
      <path d="M80 40h6" stroke={CREAM} strokeWidth="3" strokeLinecap="round" />
      <g className="art-show" style={at(1100)}>
        <rect x="88" y="28" width="24" height="24" rx="5" fill={YELLOW} />
        <path d="M94 40l4.5 5 8-10" {...line} stroke={NAVY} strokeWidth="3.5" />
      </g>
    </g>,
  ],
};

/** Shu oyda yasaladigan narsaning kichik jonli rasmi. Faqat ekranda ko‘ringanda harakatlanadi. */
export function MonthArt({ track, index, className }: { track: TrackId; index: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => el.classList.toggle("art-live", entry?.isIntersecting ?? false), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} viewBox="0 0 120 80" aria-hidden="true" className={cn("art block rounded-chip", track === "pro" ? "bg-navy" : "bg-yellow-soft", className)}>
      {art[track][index]}
    </svg>
  );
}

import type { ReactNode } from "react";
import { LogoGlyph } from "@/components/ui/logo";

const NAVY = "#2D3250";
const SOFT = "#383E63";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";
const LIGHT = "#FFD98A";
const line = { fill: "none", stroke: NAVY, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Hammasi 120×100 maydonda, pastki cheti (y=100) javonga tegib turadi. */
const art: Record<string, ReactNode> = {
  stickers: (
    <>
      <g transform="rotate(-14 34 62)">
        <rect x="10" y="38" width="46" height="46" rx="12" fill={NAVY} stroke={CREAM} strokeWidth="4" />
        <path d="M28 53l-8 8 8 8M39 53l8 8-8 8" {...line} stroke={YELLOW} strokeWidth="5" />
      </g>
      <g transform="rotate(12 88 60)">
        <circle cx="88" cy="62" r="24" fill={LIGHT} stroke={NAVY} strokeWidth="3" />
        <path d="M88 46l5 10.5 11.5 1.5-8.5 8 2.2 11.400L88 72l-10.2 5.400L80 66l-8.5-8L83 56.500z" fill={NAVY} />
      </g>
      <path d="M36 28a12 12 0 0 1 12-12h28a12 12 0 0 1 12 12v44L72 88H48a12 12 0 0 1-12-12z" fill={YELLOW} stroke={NAVY} strokeWidth="3" />
      <path d="M88 72H78a6 6 0 0 0-6 6v10z" fill={CREAM} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
      <LogoGlyph transform="translate(40 29) scale(0.4)" />
    </>
  ),
  keychain: (
    <>
      <circle cx="44" cy="24" r="17" {...line} strokeWidth="5" />
      <path d="M57 35l6 6" {...line} stroke={SOFT} strokeWidth="9" />
      <path d="M57 35l6 6" {...line} stroke={LIGHT} strokeWidth="4" />
      <g transform="rotate(-10 74 68)">
        <rect x="50" y="42" width="48" height="52" rx="14" fill={YELLOW} stroke={NAVY} strokeWidth="3.5" />
        <circle cx="61" cy="51" r="3.5" fill={CREAM} stroke={NAVY} strokeWidth="2.5" />
        <LogoGlyph transform="translate(55 51) scale(0.38)" />
      </g>
    </>
  ),
  headphones: (
    <>
      <path d="M32 58V46a28 28 0 0 1 56 0v12" {...line} strokeWidth="6" />
      <path d="M46 24a28 28 0 0 1 28 0" {...line} stroke={YELLOW} strokeWidth="6" />
      <path d="M32 76c0 20 22 20 30 14s16-8 22 0 14 4 18 2" {...line} strokeWidth="3.5" />
      <rect x="99" y="86" width="13" height="8" rx="2.5" fill={YELLOW} stroke={NAVY} strokeWidth="2.5" />
      <path d="M112 90h6" {...line} strokeWidth="3" />
      <circle cx="32" cy="64" r="13" fill={YELLOW} stroke={NAVY} strokeWidth="3.5" />
      <circle cx="88" cy="64" r="13" fill={YELLOW} stroke={NAVY} strokeWidth="3.5" />
      <circle cx="32" cy="64" r="5" fill={NAVY} />
      <circle cx="88" cy="64" r="5" fill={NAVY} />
    </>
  ),
  mouse: (
    <>
      <path d="M60 38C60 20 78 30 80 18S96 6 106 12" {...line} strokeWidth="3.5" />
      <path d="M34 62a26 26 0 0 1 52 0v12a26 24 0 0 1-52 0z" fill={NAVY} />
      <path d="M60 36a26 26 0 0 1 26 26v3H60z" fill={YELLOW} stroke={NAVY} strokeWidth="3" />
      <path d="M34 65h52" {...line} stroke={CREAM} strokeWidth="2.5" />
      <rect x="55" y="43" width="10" height="17" rx="5" fill={CREAM} stroke={NAVY} strokeWidth="3" />
      <path d="M50 84h20" {...line} stroke={LIGHT} strokeWidth="3.5" />
    </>
  ),
  discount: (
    <g transform="rotate(-7 60 66)">
      <path d="M12 46a6 6 0 0 1 6-6h84a6 6 0 0 1 6 6v10a9 9 0 0 0 0 18v10a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V74a9 9 0 0 0 0-18z" fill={YELLOW} stroke={NAVY} strokeWidth="3.5" />
      <path d="M46 43v44" {...line} strokeWidth="3" strokeDasharray="4 6" />
      <LogoGlyph transform="translate(17 52) scale(0.26)" />
      <text x="77" y="71" textAnchor="middle" fontSize="19" fontWeight="600" fill={NAVY} className="font-display">
        so‘m
      </text>
    </g>
  ),
  wireless: (
    <>
      <path d="M36 60V50a24 24 0 0 1 48 0v10" {...line} strokeWidth="12" />
      <path d="M46 34a24 24 0 0 1 28 0" {...line} stroke={LIGHT} strokeWidth="4" />
      <rect x="22" y="52" width="25" height="42" rx="12.5" fill={NAVY} />
      <rect x="73" y="52" width="25" height="42" rx="12.5" fill={NAVY} />
      <rect x="41" y="57" width="9" height="32" rx="4.5" fill={YELLOW} />
      <rect x="70" y="57" width="9" height="32" rx="4.5" fill={YELLOW} />
      <path d="M14 60q-6 13 0 26M106 60q6 13 0 26M6 53q-9 20 0 40M114 53q9 20 0 40" {...line} strokeWidth="3" />
    </>
  ),
};

/** Ro‘yxatga yangi sovg‘a qo‘shilsa va rasmi hali chizilmagan bo‘lsa */
const box = (
  <>
    <rect x="28" y="52" width="64" height="46" rx="6" fill={YELLOW} stroke={NAVY} strokeWidth="3.5" />
    <rect x="22" y="38" width="76" height="18" rx="6" fill={LIGHT} stroke={NAVY} strokeWidth="3.5" />
    <path d="M60 38v60M60 38c-8-18-28-16-24-4 2 5 14 4 24 4s22 1 24-4c4-12-16-14-24 4z" {...line} strokeWidth="4" />
  </>
);

export function GiftArt({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      {art[id] ?? box}
    </svg>
  );
}

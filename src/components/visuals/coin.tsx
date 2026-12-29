import { LogoGlyph } from "@/components/ui/logo";

/** CodeKids tangasi: o‘rtasida logodagi "K" */
export function CoinFace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="47.5" fill="#FFD98A" stroke="#2D3250" strokeWidth="5" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#2D3250" strokeOpacity="0.45" strokeWidth="4" strokeDasharray="2 4.44" />
      <circle cx="50" cy="50" r="35.5" fill="#FFC233" stroke="#2D3250" strokeWidth="2.5" />
      <LogoGlyph transform="translate(50 50) scale(0.56) translate(-53.5 -51)" />
    </svg>
  );
}

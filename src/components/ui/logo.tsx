import { cn } from "cn";

/** Logodagi "K" belgisi, 100×100 maydon uchun */
export function LogoGlyph({ transform = "translate(-3 -1)" }: { transform?: string }) {
  return (
    <g transform={transform} fill="#2D3250" stroke="#2D3250">
      <circle cx="36" cy="24" r="9" stroke="none" />
      <rect x="28" y="38" width="16" height="46" rx="8" stroke="none" />
      <line x1="44" y1="58" x2="70" y2="31" strokeWidth="16" strokeLinecap="round" />
      <line x1="48" y1="62" x2="71" y2="80" strokeWidth="16" strokeLinecap="round" />
    </g>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" rx="26" fill="#FFC233" />
      <LogoGlyph />
    </svg>
  );
}

export function Logo({ on = "dark", className }: { on?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-10" />
      <span className={cn("font-display text-2xl leading-none font-semibold", on === "dark" ? "text-cream" : "text-navy")}>
        Code<span className={on === "dark" ? "text-yellow" : undefined}>Kids</span>
      </span>
    </span>
  );
}

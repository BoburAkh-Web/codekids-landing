import { cn } from "cn";

export type ButtonTone = "yellow" | "navy" | "quiet-dark" | "quiet-light";

const tones: Record<ButtonTone, string> = {
  yellow: "bg-yellow text-navy shadow-[0_6px_0_var(--key,rgb(255_217_138/0.4))]",
  navy: "bg-navy text-cream shadow-[0_6px_0_rgb(45_50_80/0.28)]",
  "quiet-dark": "bg-navy-soft text-cream",
  "quiet-light": "bg-navy/10 text-navy",
};

/** Klaviatura tugmasiday: bosilganda pastga tushadi. */
export function buttonClass(tone: ButtonTone = "yellow", className?: string) {
  return cn(
    "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-center text-base leading-tight font-extrabold",
    "transition-transform duration-200 ease-soft hover:-translate-y-0.5 active:translate-y-1 active:duration-75",
    "disabled:pointer-events-none disabled:bg-navy-soft disabled:text-cream/75 disabled:shadow-none",
    tones[tone],
    className,
  );
}

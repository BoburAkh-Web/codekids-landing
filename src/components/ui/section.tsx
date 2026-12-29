import { cn } from "cn";
import type { ReactNode } from "react";

export type Tone = "navy" | "cream" | "yellow" | "soft";

const bg: Record<Tone, string> = {
  navy: "bg-navy text-cream",
  cream: "bg-cream text-navy [--key:var(--color-navy)]",
  yellow: "bg-yellow text-navy",
  soft: "bg-yellow-soft text-navy [--key:var(--color-navy)]",
};
const fill: Record<Tone, string> = { navy: "text-navy", cream: "text-cream", yellow: "text-yellow", soft: "text-yellow-soft" };

const curves = {
  hill: "M0 120V84C260 10 620-8 900 34c240 36 400 62 540 34v52Z",
  valley: "M0 120V20c300 110 1140 110 1440 0v100Z",
  arc: "M0 120V110C360-34 1080-34 1440 110v10Z",
  wave: "M0 120V60c180-60 380-60 580-10s380 60 560 6 220-44 300-30v94Z",
  tilt: "M0 120V96C420 100 980 70 1440 6v114Z",
} as const;

interface Props {
  id?: string;
  tone: Tone;
  curve?: keyof typeof curves;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

/** Bo‘lim oldingisining ustiga egri chiziq bilan chiqadi. */
export function Section({ id, tone, curve, labelledBy, className, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative overflow-x-clip pt-14 pb-[calc(clamp(36px,8vw,120px)+3.5rem)] md:pt-20 md:pb-[calc(clamp(36px,8vw,120px)+5rem)]", bg[tone], className)}
    >
      {curve && (
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={cn("pointer-events-none absolute bottom-[calc(100%-1px)] left-0 h-[clamp(36px,8vw,120px)] w-full", fill[tone])}
        >
          <path d={curves[curve]} fill="currentColor" />
        </svg>
      )}
      {children}
    </section>
  );
}

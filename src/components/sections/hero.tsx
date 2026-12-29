import { ArrowDown } from "lucide-react";
import { HeroStage } from "@/components/hero-scene/hero-stage";
import { CtaLink } from "@/components/ui/cta-link";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { ui } from "@/content/ui";

export function Hero() {
  const t = home.hero;
  return (
    <section className="relative overflow-hidden bg-navy pt-26 pb-[calc(clamp(36px,8vw,120px)+3rem)] text-cream lg:pt-28">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-0 size-full text-navy-soft"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <path d="M-80 800C220 560 420 960 760 760S1160 180 1560 260" strokeWidth="120" />
      </svg>
      <div className="shell relative grid items-center gap-10 lg:min-h-[min(calc(100svh-15rem),44rem)] lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)] lg:gap-6">
        <div className="relative z-10">
          <h1 className="text-hero tracking-[-0.015em]">
            {t.before}{" "}
            <span className="relative inline-block whitespace-nowrap text-yellow lg:my-[0.04em]">
              <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-[0.1em] left-0 h-[0.14em] w-full origin-left motion-safe:animate-[swipe_600ms_var(--ease-soft)_500ms_both]">
                <path d="M8 12C80 4 210 4 292 11" stroke="#FFC233" strokeWidth="13" strokeLinecap="round" fill="none" />
              </svg>
              {/* Fon rangidagi hoshiya harf dumini chiziqdan ajratadi */}
              <span className="relative [-webkit-text-stroke:0.12em_var(--color-navy)] [paint-order:stroke_fill]">{t.accent}</span>
            </span>{" "}
            {t.after}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-cream/90 lg:mt-8 lg:text-xl">{t.text}</p>
          {site.openingDate && (
            <p className="mt-3 text-lg font-extrabold text-yellow-soft">
              {ui.opening}: {site.openingDate}
            </p>
          )}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 lg:mt-9">
            <div data-hide-sticky>
              <CtaLink className="w-full sm:w-auto lg:min-h-15 lg:px-9 lg:text-lg" />
            </div>
            <a href="#yonalishlar" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-2 font-extrabold underline decoration-yellow decoration-3 underline-offset-8">
              {t.secondary}
              <ArrowDown aria-hidden="true" className="size-5 transition-transform duration-200 group-hover:translate-y-1" strokeWidth={3} />
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[26rem] lg:-mr-[6%] lg:w-[108%] lg:max-w-none">
          <HeroStage />
        </div>
      </div>
    </section>
  );
}

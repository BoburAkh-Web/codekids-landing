"use client";

import { cn } from "cn";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CtaLink } from "@/components/ui/cta-link";
import { MonthArt } from "@/components/visuals/month-art";
import { RobotCorner, TrackVisual } from "@/components/visuals/track-visual";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { trackList, type TrackId } from "@/content/tracks";
import { ui } from "@/content/ui";
import { setChildAge } from "@/lib/child-age";
import { loadMotion } from "@/lib/motion";
import { AGES, trackForAge } from "@/lib/tracks";

const t = home.tracks;
/** Yosh o‘sgan sari ko‘rinish jiddiylashadi */
const look: Record<TrackId, { card: string; button: string; dark: boolean; column: string }> = {
  robototexnika: { card: "bg-yellow text-navy", button: "bg-navy text-cream", dark: false, column: "lg:grid-cols-[minmax(0,1fr)_minmax(0,17rem)]" },
  junior: { card: "bg-cream text-navy [--key:var(--color-navy)]", button: "bg-yellow text-navy", dark: false, column: "lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]" },
  pro: { card: "bg-navy text-cream", button: "bg-yellow text-navy", dark: true, column: "lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]" },
};
const spring = { type: "spring", duration: 0.6, bounce: 0.18 } as const;

export function TrackPicker() {
  const [age, setAge] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const [selected, setSelected] = useState<TrackId>("junior");

  const cards = useRef<HTMLDivElement>(null);
  const [lib, setLib] = useState<Awaited<ReturnType<typeof loadMotion>> | null>(null);

  // Motion bo‘lim yaqinlashganda yuklanadi. Kartochkalar holati shu komponentda, shuning uchun almashish sezilmaydi.
  useEffect(() => {
    const el = cards.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        loadMotion().then(
          (module) => setLib(module),
          () => undefined,
        );
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function pickAge(value: number) {
    setAge(value);
    setTouched(true);
    setSelected(trackForAge(value));
    setChildAge(value);
  }

  return (
    <>
      {site.showAges && (
        <fieldset className="mt-8">
          <legend className="sr-only">{t.pickLabel}</legend>
          <div className="grid max-w-4xl grid-cols-6 gap-2 md:grid-cols-12">
            {AGES.map((value) => (
              <label
                key={value}
                className={cn(
                  "relative grid aspect-square min-h-11 cursor-pointer place-items-center rounded-chip font-display text-2xl font-semibold transition-transform duration-200 ease-bouncy hover:-translate-y-1 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-navy",
                  age === value
                    ? "scale-108 bg-navy text-cream"
                    : trackForAge(value) === selected
                      ? "bg-cream text-navy"
                      : "bg-navy/12",
                )}
              >
                <input
                  type="radio"
                  name="oquvchi-yoshi"
                  value={value}
                  checked={age === value}
                  onChange={() => pickAge(value)}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
                {value}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div ref={cards} className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-stretch">
        {trackList.map((track) => {
          const open = track.id === selected;
          const style = look[track.id];
          const cardClass = cn(
            "relative overflow-hidden lg:min-h-120",
            style.card,
            open ? "order-first lg:order-none lg:flex-[3.4]" : "lg:min-w-0 lg:flex-1",
          );
          const bodyClass = cn("h-full", open ? "p-6 md:p-10" : "p-6");
          const body = (
            <>
              <div className={cn(open && "lg:grid lg:gap-10", open && style.column)}>
                <div>
                  <h3
                    className={cn("font-display font-semibold", open ? "text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-none" : "text-2xl")}
                  >
                    {track.name}
                  </h3>
                  <p className={cn("mt-2 font-extrabold", open && "text-lg")}>
                    {site.showAges && `${track.ages[0]}–${track.ages[1]} ${ui.years}, `}
                    {track.months.length} {ui.months}
                  </p>
                  <p className={cn("mt-3", open && "text-lg")}>{track.short}</p>
                  {!open && (
                    <button
                      type="button"
                      aria-label={`${track.name}: ${t.open}`}
                      onClick={() => {
                        setTouched(true);
                        setSelected(track.id);
                      }}
                      className={cn(
                        "mt-5 inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-extrabold transition-transform duration-200 after:absolute after:inset-0 hover:-translate-y-0.5 active:translate-y-0.5",
                        style.button,
                      )}
                    >
                      <Plus aria-hidden="true" className="size-5" strokeWidth={3} />
                      {t.open}
                    </button>
                  )}
                  <p className={cn("nojs-show mt-3", !open && "hidden")}>{track.summary}</p>
                </div>
                {open && (
                  <div className="mt-6 lg:mt-0">
                    <TrackVisual id={track.id} assemble={touched} />
                  </div>
                )}
              </div>
              <div className={cn("nojs-show mt-8", !open && "hidden")}>
                <h4 className="font-display text-xl font-semibold">{t.programTitle}</h4>
                <ol className="mt-3 grid gap-x-8 sm:grid-cols-2">
                  {track.months.map((month, i) => (
                    <li key={month.title} className="flex items-center gap-3 border-b-2 border-current/15 py-2.5 font-bold">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-yellow font-display text-navy ring-2 ring-navy">{i + 1}</span>
                      {month.title}
                    </li>
                  ))}
                </ol>
                <p className="mt-5 text-lg">
                  <strong>{t.result}:</strong> {track.result}.
                </p>
                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                  <CtaLink tone={track.id === "robototexnika" ? "navy" : "yellow"} />
                  <Link
                    href={`/${track.id}`}
                    className="inline-flex min-h-12 items-center justify-center gap-2 font-extrabold underline decoration-current/40 decoration-3 underline-offset-8"
                  >
                    <span className="sr-only">{track.name}: </span>
                    {t.more}
                    <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
                  </Link>
                </div>
              </div>
            </>
          );
          const corner = !open && (
            <div className="absolute inset-x-6 bottom-6 hidden lg:block">
              {track.id === "robototexnika" ? (
                <RobotCorner />
              ) : (
                <MonthArt track={track.id} index={track.id === "junior" ? 2 : 5} className={cn("w-full", style.dark && "bg-navy-soft")} />
              )}
            </div>
          );
          return lib ? (
            <lib.motion.article key={track.id} layout transition={spring} style={{ borderRadius: 40 }} className={cardClass}>
              <lib.motion.div layout="position" transition={spring} className={bodyClass}>
                {body}
              </lib.motion.div>
              {corner}
            </lib.motion.article>
          ) : (
            <article key={track.id} style={{ borderRadius: 40 }} className={cardClass}>
              <div className={bodyClass}>{body}</div>
              {corner}
            </article>
          );
        })}
      </div>
    </>
  );
}

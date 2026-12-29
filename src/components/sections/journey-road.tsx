"use client";

import { Tabs } from "radix-ui";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MonthArt } from "@/components/visuals/month-art";
import { home } from "@/content/home";
import { trackList, tracks, type Track, type TrackId } from "@/content/tracks";

const SCENE = "(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";
const PHONE = "((max-width: 63.99rem) or (max-height: 39.99rem)) and (prefers-reduced-motion: no-preference)";

const W = 1200;
/** Yo‘l egallagan qism: balandlik bo‘sh joyga ketmasin */
const TOP = 118;
const H = 212;
const POINTS = 160;
const WAVE = 240;
/** Telefondagi nuqta o‘lchami */
const DOT = 32;

/** Yo‘l formulasi: f 0..1 oralig‘ida. */
const road = (f: number) => ({
  x: 90 + f * (W - 180),
  y: 225 + Math.sin(f * Math.PI * 3.2 + 0.4) * 52,
});
/** Telefondagi vertikal yo‘l: takrorlanadigan sinus, choklari bilinmaydi */
const sway = (y: number) => Math.sin((y / WAVE) * Math.PI * 2) * 13;
const round = (n: number) => Math.round(n * 10) / 10;
const points = Array.from({ length: POINTS + 1 }, (_, i) => road(i / POINTS));
const roadPath = points.map((p, i) => `${i ? "L" : "M"}${round(p.x)} ${round(p.y)}`).join("");
/** Yo‘l boshidan har nuqtagacha bo‘lgan uzunlik: chiziq aynan nuqtagacha chiziladi */
const lengths = points.reduce<number[]>((sum, p, i) => {
  const before = points[i - 1];
  return [...sum, before ? sum[i - 1]! + Math.hypot(p.x - before.x, p.y - before.y) : 0];
}, []);
const roadLength = Math.ceil(lengths[POINTS]!);
function lengthAt(f: number) {
  const i = Math.min(POINTS - 1, Math.floor(f * POINTS));
  return lengths[i]! + (lengths[i + 1]! - lengths[i]!) * (f * POINTS - i);
}
const lane = Array.from({ length: 36 }, (_, i) => `${i ? "L" : "M"}${round(32 + sway(i * 8 - 20))} ${i * 8 - 20}`).join("");
/** Scroll ulushini bekatlarga ajratadi: nuqta har bekatda to‘xtab turadi. */
function stationAt(progress: number, count: number) {
  const raw = Math.min(progress * count, count - 0.001);
  const index = Math.floor(raw);
  const rest = raw - index;
  if (index >= count - 1 || rest < 0.45) return index;
  const k = (rest - 0.45) / 0.55;
  return index + k * k * (3 - 2 * k);
}

function MonthCard({ track, index }: { track: Track; index: number }) {
  const month = track.months[index] ?? track.months[0]!;
  return (
    <div
      key={`${track.id}-${index}`}
      className="mx-auto flex max-w-4xl animate-pop-in items-center gap-7 rounded-panel bg-yellow py-5 pr-5 pl-8"
    >
      <p className="shrink-0 font-display leading-none font-semibold">
        <span className="text-[5rem]">{index + 1}</span>
        <span className="text-2xl">-{home.journey.month}</span>
      </p>
      <div>
        <p className="font-display text-2xl font-semibold">{month.title}</p>
        <p className="mt-1.5 text-lg">{month.make}</p>
      </div>
      <MonthArt track={track.id} index={index} className="ml-auto w-52 shrink-0" />
    </div>
  );
}

const laneImage = (stroke: string, width: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='${WAVE}' fill='none'><path d='${lane}' stroke='${stroke}' stroke-width='${width}'/></svg>`,
  )}")`;
/** Yo‘l nuqta markazidan boshlanadi, shuning uchun naqsh yarim nuqtaga suriladi */
const laneStyle = { backgroundSize: `64px ${WAVE}px`, backgroundPosition: `0 ${-DOT / 2}px` };

function RoadList({ track, live }: { track: Track; live: boolean }) {
  return (
    <div className="relative mx-auto mt-8 max-w-2xl pl-18 md:pl-24" data-road={track.id}>
      <div
        aria-hidden="true"
        className="absolute inset-y-4 left-0 w-16 bg-repeat-y"
        style={{ ...laneStyle, backgroundImage: laneImage("#2D3250", 20) }}
      />
      <div
        aria-hidden="true"
        data-trail
        className="absolute inset-y-4 left-0 w-16 bg-repeat-y [clip-path:inset(0_0_100%_0)]"
        style={{ ...laneStyle, backgroundImage: laneImage("#FFC233", 7) }}
      />
      <span
        aria-hidden="true"
        data-walker
        className="absolute top-0 left-4 z-10 rounded-full border-4 border-navy bg-yellow ring-4 ring-cream"
        style={{ width: DOT, height: DOT }}
      />
      <ol className="space-y-4 pt-2 pb-6">
        {track.months.map((month, i) => (
          <li key={month.title} className="rounded-card border-3 border-navy/15 p-5 md:flex md:items-center md:justify-between md:gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold">
                {i + 1}-{home.journey.month}. {month.title}
              </h3>
              <p className="mt-1">{month.make}</p>
            </div>
            {/* Joyi oldindan band: rasm keyin chiqsa ham sahifa surilmaydi */}
            <div className="mt-4 aspect-3/2 w-full max-w-60 shrink-0 md:mt-0 md:w-44">{live && <MonthArt track={track.id} index={i} className="w-full" />}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function JourneyRoad({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const walker = useRef<SVGGElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const [trackId, setTrackId] = useState<TrackId>("junior");
  const [station, setStation] = useState(0);
  const [near, setNear] = useState(false);
  const [wide, setWide] = useState(false);
  const track = tracks[trackId];
  const count = track.months.length;

  // GSAP faqat bo‘lim yaqinlashganda yuklanadi.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Desktop sahnasi telefonda umuman yaratilmaydi.
  useEffect(() => {
    const media = matchMedia(SCENE);
    const update = () => setWide(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!near || !el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add(SCENE, () => {
        const state = { p: 0 };
        const paint = () => {
          const at = stationAt(state.p, count);
          const f = at / (count - 1);
          const p = road(f);
          gsap.set(walker.current, { x: p.x, y: p.y });
          if (trail.current) trail.current.style.strokeDashoffset = String(roadLength - lengthAt(f));
          setStation(Math.round(at));
        };
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: paint,
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.5 },
        });
        paint();
      });

      mm.add(PHONE, () => {
        const list = el.querySelector<HTMLElement>(`[data-road="${trackId}"]`);
        const dot = list?.querySelector<HTMLElement>("[data-walker]");
        const line = list?.querySelector<HTMLElement>("[data-trail]");
        if (!list || !dot || !line) return;
        gsap.fromTo(
          dot,
          { y: 0 },
          {
            y: () => list.offsetHeight - DOT,
            ease: "none",
            onUpdate: () => {
              const y = Number(gsap.getProperty(dot, "y")) + DOT / 2;
              gsap.set(dot, { x: sway(y) });
              line.style.clipPath = `inset(0 0 ${Math.max(0, list.offsetHeight - DOT / 2 - y)}px 0)`;
            },
            scrollTrigger: { trigger: list, start: "top 45%", end: "bottom 60%", scrub: 0.4, invalidateOnRefresh: true },
          },
        );
      });
      revert = () => mm.revert();
    });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, [near, wide, trackId, count]);

  const start = road(0);

  return (
    <div ref={wrap} className="nojs-auto scene:h-[360vh]">
      <Tabs.Root
        value={trackId}
        onValueChange={(value) => {
          const next = trackList.find((item) => item.id === value);
          if (next) setTrackId(next.id);
        }}
        className="nojs-auto scene:sticky scene:top-0 scene:flex scene:h-svh scene:flex-col scene:justify-center scene:pt-16"
      >
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>{children}</div>
            <Tabs.List
              aria-label={home.journey.tabsLabel}
              className="flex gap-1 self-start rounded-full bg-navy p-1.5 text-cream lg:self-auto"
            >
              {trackList.map((item) => (
                <Tabs.Trigger
                  key={item.id}
                  value={item.id}
                  className="min-h-11 rounded-full px-3.5 text-[0.9375rem] font-extrabold transition-colors duration-150 data-[state=active]:bg-yellow data-[state=active]:text-navy sm:px-6 sm:text-base"
                >
                  {item.name}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </div>

          {wide && (
            <div aria-hidden="true" className="hidden scene:block">
              <svg viewBox={`0 ${TOP} ${W} ${H}`} className="mt-8 w-full overflow-visible" style={{ maxHeight: "38svh" }}>
                <path d={roadPath} fill="none" stroke="#2D3250" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
                <path
                  ref={trail}
                  d={roadPath}
                  fill="none"
                  stroke="#FFC233"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={roadLength}
                  strokeDashoffset={roadLength}
                />
                {/* Nuqta bekat ostidan o‘tadi, halqasi esa bekatni ajratib turadi */}
                <g ref={walker} transform={`translate(${start.x} ${start.y})`}>
                  <circle r="40" fill="none" stroke="#FFC233" strokeWidth="7" />
                  <circle r="19" fill="#FFC233" stroke="#2D3250" strokeWidth="5" />
                </g>
                {track.months.map((month, i) => {
                  const p = road(i / (count - 1));
                  const on = i <= station;
                  return (
                    <g key={month.title} transform={`translate(${round(p.x)} ${round(p.y)})`}>
                      <circle r="27" fill="#FFF7EC" stroke="#2D3250" strokeWidth="7" />
                      <circle r="23.500" fill="#FFC233" style={{ opacity: on ? 1 : 0, transition: "opacity 200ms" }} />
                      <text textAnchor="middle" y="9" fontSize="26" fontWeight="600" fill="#2D3250" className="font-display">
                        {i + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="mt-5 min-h-44">
                <MonthCard track={track} index={Math.min(station, count - 1)} />
              </div>
            </div>
          )}

          {trackList.map((item) => (
            <Tabs.Content key={item.id} value={item.id} forceMount className="nojs-show scene:sr-only data-[state=inactive]:hidden">
              <RoadList track={item} live={!wide && near && item.id === trackId} />
            </Tabs.Content>
          ))}
        </div>
      </Tabs.Root>
    </div>
  );
}

"use client";

import { Tabs } from "radix-ui";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { RobotIcon } from "@/components/robot/robot-icon";
import { RobotSvg } from "@/components/robot/robot-svg";
import { home } from "@/content/home";
import { trackList, tracks, type Track, type TrackId } from "@/content/tracks";

const SCENE = "(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";
const PHONE = "((max-width: 63.99rem) or (max-height: 39.99rem)) and (prefers-reduced-motion: no-preference)";

const W = 1200;
const H = 330;
const ROBOT = 150;
const DOTS = 56;
const WAVE = 240;

/** Yo‘l formulasi: f 0..1 oralig‘ida. */
const road = (f: number) => ({
  x: 90 + f * (W - 180),
  y: 225 + Math.sin(f * Math.PI * 3.2 + 0.4) * 52,
});
/** Telefondagi vertikal yo‘l: takrorlanadigan sinus, choklari bilinmaydi */
const sway = (y: number) => Math.sin((y / WAVE) * Math.PI * 2) * 13;
const round = (n: number) => Math.round(n * 10) / 10;
const roadPath = Array.from({ length: 81 }, (_, i) => {
  const p = road(i / 80);
  return `${i ? "L" : "M"}${round(p.x)} ${round(p.y)}`;
}).join("");
const lane = Array.from({ length: 36 }, (_, i) => `${i ? "L" : "M"}${round(32 + sway(i * 8 - 20))} ${i * 8 - 20}`).join("");
const dots = Array.from({ length: DOTS }, (_, i) => {
  const f = i / (DOTS - 1);
  const p = road(f);
  return { f, x: round(p.x), y: round(p.y) };
});

/** Scroll ulushini bekatlarga ajratadi: robot har bekatda to‘xtab turadi. */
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
      className="mx-auto flex max-w-3xl animate-pop-in items-center gap-7 rounded-panel bg-yellow px-8 py-6"
    >
      <p className="shrink-0 font-display leading-none font-semibold">
        <span className="text-[5rem]">{index + 1}</span>
        <span className="text-2xl">-{home.journey.month}</span>
      </p>
      <div>
        <p className="font-display text-2xl font-semibold">{month.title}</p>
        <p className="mt-1.5 text-lg">{month.make}</p>
      </div>
    </div>
  );
}

function RoadList({ track }: { track: Track }) {
  return (
    <div className="relative mx-auto mt-8 max-w-2xl pl-20 md:pl-28" data-road={track.id}>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-16 bg-repeat-y"
        style={{
          backgroundSize: `64px ${WAVE}px`,
          backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='${WAVE}' fill='none'><path d='${lane}' stroke='#2D3250' stroke-width='22'/><path d='${lane}' stroke='#FFC233' stroke-width='4' stroke-dasharray='12 12.05'/></svg>`,
          )}")`,
        }}
      />
      <div aria-hidden="true" data-walker className="absolute top-0 left-0 z-10 w-16">
        <span className="absolute -inset-1 rounded-full bg-yellow ring-4 ring-cream" />
        <RobotIcon className="relative block w-full p-1.5" />
      </div>
      <ol className="space-y-4 pt-2 pb-6">
        {track.months.map((month, i) => (
          <li key={month.title} className="rounded-card border-3 border-navy/15 p-5">
            <h3 className="font-display text-xl font-semibold">
              {i + 1}-{home.journey.month}. {month.title}
            </h3>
            <p className="mt-1">{month.make}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function JourneyRoad({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const walker = useRef<SVGGElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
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
          const ahead = road(Math.min(1, f + 0.01));
          const moving = Math.abs(at - Math.round(at)) > 0.02;
          const tilt = moving ? (Math.atan2(ahead.y - p.y, ahead.x - p.x) * 180) / Math.PI : 0;
          gsap.set(walker.current, { x: p.x - ROBOT / 2, y: p.y - ROBOT * 0.98, rotation: tilt * 0.45, transformOrigin: "50% 100%" });
          dotsRef.current?.childNodes.forEach((node, i) => {
            if (node instanceof SVGElement) node.style.opacity = dots[i]!.f <= f + 0.002 ? "1" : "0";
          });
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
        const robot = list?.querySelector<HTMLElement>("[data-walker]");
        if (!list || !robot) return;
        const max = () => list.offsetHeight - robot.offsetHeight;
        gsap.fromTo(
          robot,
          { y: 0 },
          {
            y: max,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 45%",
              end: "bottom 60%",
              scrub: 0.4,
              invalidateOnRefresh: true,
              onUpdate: () => {
                const y = Number(gsap.getProperty(robot, "y"));
                gsap.set(robot, { x: sway(y + 32) });
              },
            },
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
              <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full overflow-visible" style={{ maxHeight: "44svh" }}>
                <path d={roadPath} fill="none" stroke="#2D3250" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
                <g fill="#FFF7EC" opacity="0.35">
                  {dots.map((d) => (
                    <circle key={d.f} cx={d.x} cy={d.y} r="3.500" />
                  ))}
                </g>
                <g ref={dotsRef} fill="#FFC233">
                  {dots.map((d, i) => (
                    <circle key={d.f} cx={d.x} cy={d.y} r="5" style={{ opacity: i ? 0 : 1 }} />
                  ))}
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
                <g ref={walker} transform={`translate(${start.x - ROBOT / 2} ${start.y - ROBOT * 0.98})`}>
                  <g transform="translate(0 -26)">
                    <RobotSizer trackId={trackId} />
                  </g>
                </g>
              </svg>
              <div className="mt-5 min-h-34">
                <MonthCard track={track} index={Math.min(station, count - 1)} />
              </div>
            </div>
          )}

          {trackList.map((item) => (
            <Tabs.Content key={item.id} value={item.id} forceMount className="nojs-show scene:sr-only data-[state=inactive]:hidden">
              <RoadList track={item} />
            </Tabs.Content>
          ))}
        </div>
      </Tabs.Root>
    </div>
  );
}

function RobotSizer({ trackId }: { trackId: TrackId }) {
  return (
    <svg width={ROBOT} height={ROBOT} viewBox="0 0 100 100" overflow="visible">
      <RobotSvg key={trackId} kit={trackId} />
    </svg>
  );
}

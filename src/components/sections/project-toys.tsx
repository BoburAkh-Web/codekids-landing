"use client";

import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { home } from "@/content/home";
import { loadMotion } from "@/lib/motion";

const t = home.projects;

/** Toshkent vaqti. Formatlagich og‘ir, shuning uchun faqat soat ekranga kelganda yaratiladi. */
let formatter: Intl.DateTimeFormat | undefined;
function tashkentTime(): string {
  formatter ??= new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tashkent",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  return formatter.format(new Date());
}

export function Clock() {
  const box = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState("00:00:00");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (!entry?.isIntersecting) return;
        setTime(tashkentTime());
        timer = window.setInterval(() => setTime(tashkentTime()), 500);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div
      ref={box}
      role="img"
      aria-label={t.clock.title}
      className="flex aspect-[5/2] items-center justify-center gap-[1.2%] rounded-panel bg-yellow px-[4%] font-display font-semibold"
    >
      {time.split("").map((char, i) =>
        char === ":" ? (
          <span key={i} className="flex flex-col gap-3 px-[0.5%] md:gap-5">
            <i className="size-2 rounded-full bg-navy md:size-3.5" />
            <i className="size-2 rounded-full bg-navy md:size-3.5" />
          </span>
        ) : (
          <span
            key={i}
            className="grid aspect-[3/4.4] w-[13.5%] place-items-center overflow-hidden rounded-[18%] bg-navy text-[clamp(1.75rem,6.4vw,5.25rem)] leading-none text-cream"
          >
            <span key={char} className="motion-safe:animate-[pop-in_200ms_var(--ease-soft)]">
              {char}
            </span>
          </span>
        ),
      )}
    </div>
  );
}

const palettes = [
  "linear-gradient(120deg,#FFC233,#FF8A5B,#FFF7EC)",
  "linear-gradient(200deg,#3BA7FF,#6CE5C2,#FFF7EC)",
  "linear-gradient(60deg,#FF6F91,#FFC75F,#F9F871)",
  "linear-gradient(150deg,#4D5BD6,#B07CF2,#FFC9DE)",
  "linear-gradient(30deg,#118C6F,#9BE15D,#FFF3B0)",
];

export function GradientToy() {
  const [index, setIndex] = useState(0);
  return (
    <button
      type="button"
      onClick={() => setIndex((i) => (i + 1) % palettes.length)}
      className="group relative block aspect-[5/2] w-full overflow-hidden rounded-panel"
    >
      {palettes.map((background, i) => (
        <span
          key={background}
          aria-hidden="true"
          className={cn("absolute inset-0 transition-opacity duration-500", i === index ? "opacity-100" : "opacity-0")}
          style={{ background }}
        />
      ))}
      <span className="absolute bottom-4 left-4 rounded-full bg-navy px-5 py-3 font-extrabold text-cream transition-transform duration-200 ease-bouncy group-hover:scale-105 group-active:scale-95 md:bottom-6 md:left-6">
        {t.gradient.action}
      </span>
    </button>
  );
}

export function Jumper() {
  const [count, setCount] = useState(0);
  const hero = useRef<HTMLSpanElement>(null);

  async function jump() {
    setCount((c) => c + 1);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { animate } = await loadMotion();
    if (!hero.current) return;
    animate(
      hero.current,
      {
        transform: [
          "translateY(0%) scale(1, 1)",
          "translateY(4%) scale(1.14, 0.8)",
          "translateY(-95%) scale(0.92, 1.1)",
          "translateY(3%) scale(1.12, 0.84)",
          "translateY(0%) scale(1, 1)",
        ],
      },
      { duration: 0.75, times: [0, 0.16, 0.52, 0.84, 1], ease: ["easeOut", "easeOut", "easeIn", "easeOut"] },
    );
  }

  return (
    <button
      type="button"
      onClick={jump}
      aria-label={t.jumper.action}
      className="relative block min-h-80 w-full grow overflow-hidden rounded-panel bg-cream text-navy"
    >
      <span className="absolute top-5 left-6 font-display text-xl font-semibold">
        {t.jumper.count}: {count}
      </span>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[24%] bg-yellow" />
      <span aria-hidden="true" className="absolute bottom-[8%] left-[10%] h-3 w-16 rounded-full bg-navy/15" />
      <span aria-hidden="true" className="absolute right-[8%] bottom-[15%] h-3 w-24 rounded-full bg-navy/15" />
      <span ref={hero} className="absolute bottom-[15%] left-1/2 -ml-20 block w-40 origin-bottom lg:-ml-24 lg:w-48">
        <svg viewBox="0 0 120 120" aria-hidden="true" className="block w-full">
          <path d="M38 98v14M82 98v14" stroke="#2D3250" strokeWidth="11" strokeLinecap="round" />
          <path d="M24 44L20 14 46 28Q60 23 74 28L100 14 96 44Q106 60 100 80 92 104 60 104T20 80Q14 60 24 44Z" fill="#2D3250" stroke="#2D3250" strokeWidth="6" strokeLinejoin="round" />
          <ellipse cx="60" cy="82" rx="22" ry="15" fill="#FFD98A" />
          <circle cx="42" cy="54" r="10" fill="#FFF7EC" />
          <circle cx="78" cy="54" r="10" fill="#FFF7EC" />
          <circle cx="44" cy="55" r="4.500" fill="#2D3250" />
          <circle cx="76" cy="55" r="4.500" fill="#2D3250" />
          <path d="M52 78q8 8 16 0" fill="none" stroke="#2D3250" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </span>
    </button>
  );
}

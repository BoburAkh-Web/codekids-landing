"use client";

import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { home } from "@/content/home";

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

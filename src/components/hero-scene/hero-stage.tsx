"use client";

import { cn } from "cn";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Fallback } from "@/components/stage/fallback";
import { useStage } from "@/components/stage/use-stage";
import { home } from "@/content/home";
import { heroFrame, HERO_START, stepStart, type HeroFrame } from "@/lib/hero-timeline";
import type { Pokes } from "./hero-3d";
import { HeroSvg } from "./hero-svg";
import { boxes, type Box } from "./layout";

const Hero3D = dynamic(() => import("./hero-3d"), { ssr: false });

const t = home.hero.scene;
const TICK_MS = 60;

const sameFrame = (a: HeroFrame, b: HeroFrame) =>
  a.step === b.step &&
  a.typed === b.typed &&
  a.command === b.command &&
  a.reply === b.reply &&
  a.signal === b.signal;

const chatBox: Box = { x: boxes.reply.x - 2, y: 78, w: 82, h: 18 };
const targets = [
  ["editor", boxes.editor],
  ["net", boxes.net],
  ["browser", boxes.browser],
  ["chat", chatBox],
] as const;

export function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);
  const { gaze, mode, active, toSvg, to3d } = useStage(stage);
  const time = useRef(HERO_START);
  const pokes = useRef<Pokes>({ browser: 0, chat: 0, net: 0 });
  const [counts, setCounts] = useState<Pokes>({ browser: 0, chat: 0, net: 0 });
  const [frame, setFrame] = useState(() => heroFrame(HERO_START));
  const [signals, setSignals] = useState(0);
  const flat = mode !== "3d";

  // Sahna soati. Ekrandan chiqqanda to‘xtaydi; 3D ishlayotganda React qayta chizmaydi.
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let before = performance.now();
    let wasSignal = heroFrame(time.current).signal;
    const id = window.setInterval(() => {
      const now = performance.now();
      time.current += Math.min(250, now - before);
      before = now;
      const next = heroFrame(time.current);
      if (next.signal && !wasSignal) setSignals((n) => n + 1);
      wasSignal = next.signal;
      if (flat) setFrame((old) => (sameFrame(old, next) ? old : next));
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [active, flat]);

  function poke(target: "editor" | keyof Pokes) {
    if (target === "editor") {
      const next = (heroFrame(time.current).step + 1) % t.steps.length;
      // Harakat o‘chirilgan bo‘lsa, kod yozilmaydi: tayyor holati chiqadi.
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      time.current = still ? stepStart(next + 1) - 1 : stepStart(next);
      if (still) setFrame(heroFrame(time.current));
      return;
    }
    const next = { ...pokes.current, [target]: pokes.current[target] + 1 };
    pokes.current = next;
    setCounts(next);
  }

  return (
    <div ref={stage} className="relative mx-auto aspect-square w-full">
      <div aria-hidden="true" className="absolute inset-0 rounded-full bg-yellow" />
      <div aria-hidden="true" className="absolute inset-[9%] rounded-full bg-yellow-soft" />
      <div className={cn("tilt absolute inset-0 transition-opacity duration-200", !flat && "opacity-0")}>
        <HeroSvg
          frame={counts.chat > 0 ? { ...frame, reply: true } : frame}
          flipped={counts.browser % 2 === 1}
          reply={t.replies[counts.chat % t.replies.length]!}
          run={signals + counts.net}
          className="size-full"
        />
      </div>
      {mode !== "svg" && (
        <div className={cn("absolute inset-[-25%] transition-opacity duration-200", flat && "opacity-0")}>
          <Fallback onFail={toSvg}>
            <Hero3D active={active} gaze={gaze} time={time} pokes={pokes} onReady={to3d} onLost={toSvg} />
          </Fallback>
        </div>
      )}
      <div role="group" aria-label={t.label}>
        {targets.map(([name, box]) => (
          <button
            key={name}
            type="button"
            aria-label={t.actions[name]}
            onClick={() => poke(name)}
            className="absolute rounded-card"
            style={{ left: `${box.x}%`, top: `${box.y}%`, width: `${box.w}%`, height: `${box.h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

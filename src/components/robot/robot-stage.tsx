"use client";

import { cn } from "cn";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Fallback } from "@/components/stage/fallback";
import { useStage } from "@/components/stage/use-stage";
import { robotStage as t } from "@/content/tracks";
import type { RobotAction, RobotCommand } from "./robot-3d";
import { RobotSvg } from "./robot-svg";

const Robot3D = dynamic(() => import("./robot-3d"), { ssr: false });

const svgAction: Record<RobotAction, string> = {
  wave: "rb-act-wave",
  jump: "rb-act-jump",
  spin: "rb-act-spin",
  hello: "rb-act-wave rb-act-jump",
};

/** /robototexnika sahifasidagi robot */
export function RobotStage() {
  const stage = useRef<HTMLDivElement>(null);
  const { gaze, mode, active, toSvg, to3d } = useStage(stage);
  const [command, setCommand] = useState<RobotCommand | null>(null);

  const run = (type: RobotAction) => setCommand((c) => ({ type, id: (c?.id ?? 0) + 1 }));

  // SVG robot vaqti-vaqti bilan ko‘z qisadi.
  useEffect(() => {
    const el = stage.current;
    if (mode === "3d" || !active || !el) return;
    let off = 0;
    const id = window.setInterval(() => {
      el.classList.add("rb-blink");
      off = window.setTimeout(() => el.classList.remove("rb-blink"), 250);
    }, 4600);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(off);
      el.classList.remove("rb-blink");
    };
  }, [mode, active]);

  return (
    <div className="relative">
      <div ref={stage} className="relative mx-auto aspect-square w-full rounded-full bg-yellow">
        <div aria-hidden="true" className="absolute inset-[9%] rounded-full bg-yellow-soft" />
        <div aria-hidden="true" className="absolute bottom-[15.5%] left-1/2 h-[5%] w-[46%] -translate-x-1/2 rounded-[50%] bg-navy/20" />
        <div className="absolute inset-[17%]">
          <div className={cn("size-full transition-opacity duration-200", mode === "3d" && "opacity-0")}>
            <div key={command?.id ?? 0} className={cn("size-full", command && svgAction[command.type])}>
              <div className="rb-breathe size-full">
                <RobotSvg assemble={!command} className="size-full" />
              </div>
            </div>
          </div>
          {mode !== "svg" && (
            <div className={cn("absolute inset-[-25%] transition-opacity duration-200", mode !== "3d" && "opacity-0")}>
              <Fallback onFail={toSvg}>
                <Robot3D active={active} gaze={gaze} command={command} onReady={to3d} onLost={toSvg} />
              </Fallback>
            </div>
          )}
        </div>
        <button
          type="button"
          aria-label={t.label}
          onClick={() => run("hello")}
          className="absolute inset-[12%] rounded-full"
        />
      </div>
      <div role="group" aria-label={t.commandsLabel} className="pointer-events-none absolute inset-0 motion-reduce:hidden">
        {(
          [
            ["wave", "top-[8%] left-[1%] -rotate-6 bg-cream"],
            ["jump", "top-[45%] right-[-2%] rotate-6 bg-cream"],
            ["spin", "bottom-[3%] left-[10%] rotate-3 bg-cream"],
          ] as const
        ).map(([type, position]) => (
          <button
            key={type}
            type="button"
            onClick={() => run(type)}
            className={cn(
              "pointer-events-auto absolute min-h-12 rounded-chip border-3 border-navy px-4 font-display text-lg font-semibold text-navy transition-transform duration-200 ease-bouncy hover:scale-108 active:scale-95",
              position,
            )}
          >
            {t.commands[type]}
          </button>
        ))}
      </div>
    </div>
  );
}

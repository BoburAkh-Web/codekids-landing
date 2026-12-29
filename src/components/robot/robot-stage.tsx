"use client";

import { cn } from "cn";
import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { home } from "@/content/home";
import type { Gaze, RobotAction, RobotCommand } from "./robot-3d";
import { RobotSvg } from "./robot-svg";

const Robot3D = dynamic(() => import("./robot-3d"), { ssr: false });

/** 3D yuklanmasa yoki xato bersa, SVG robot joyida qoladi. */
class Fallback extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

interface DeviceHints {
  deviceMemory?: number;
  connection?: { saveData?: boolean; effectiveType?: string };
}

function canRun3D(): boolean {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav: Navigator & DeviceHints = navigator;
  if (nav.connection?.saveData || /2g|3g/.test(nav.connection?.effectiveType ?? "")) return false;
  if ((nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4) return false;
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
}

const svgAction: Record<RobotAction, string> = {
  wave: "rb-act-wave",
  jump: "rb-act-jump",
  spin: "rb-act-spin",
  hello: "rb-act-wave rb-act-jump",
};

const t = home.hero;

export function RobotStage() {
  const stage = useRef<HTMLDivElement>(null);
  const gaze = useRef<Gaze>({ x: 0, y: 0 });
  const [mode, setMode] = useState<"svg" | "loading" | "3d">("svg");
  const [active, setActive] = useState(true);
  const [command, setCommand] = useState<RobotCommand | null>(null);

  const run = (type: RobotAction) => setCommand((c) => ({ type, id: (c?.id ?? 0) + 1 }));
  const toSvg = useCallback(() => setMode("svg"), []);
  const to3d = useCallback(() => setMode("3d"), []);

  // 3D sahifa to‘liq ochilib, brauzer bo‘shagandan keyin yuklanadi.
  useEffect(() => {
    let timer = 0;
    let idle = 0;
    const touch = matchMedia("(pointer: coarse)").matches;
    const start = () => {
      timer = window.setTimeout(() => {
        const go = () => {
          if (canRun3D()) setMode("loading");
        };
        if ("requestIdleCallback" in window) idle = window.requestIdleCallback(go, { timeout: 2500 });
        else go();
      }, touch ? 300 : 900);
    };
    // Telefonda birinchi teginish yoki scroll’dan keyin: sahifa ochilayotganda protsessor band bo‘lmaydi.
    const events = ["pointerdown", "scroll", "keydown"] as const;
    const stopListening = () => events.forEach((name) => window.removeEventListener(name, onFirst));
    const onFirst = () => {
      stopListening();
      start();
    };
    const onLoad = () => {
      if (touch) events.forEach((name) => window.addEventListener(name, onFirst, { passive: true }));
      else start();
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      stopListening();
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth * 0.4)));
      const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height * 0.35) / (innerHeight * 0.5)));
      gaze.current = { x, y };
      el.style.setProperty("--gx", x.toFixed(2));
      el.style.setProperty("--gy", y.toFixed(2));
    };
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });

    let visible = true;
    const update = () => setActive(visible && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
      document.removeEventListener("visibilitychange", update);
      io.disconnect();
    };
  }, []);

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
          aria-label={t.robotLabel}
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

"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

export interface Gaze {
  x: number;
  y: number;
}
export type StageMode = "svg" | "loading" | "3d";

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

/**
 * 3D sahnalar uchun umumiy boshqaruv: qachon yuklash, qachon to‘xtatish,
 * sichqoncha qayerda. Shu paytgacha va kuchsiz qurilmada SVG turadi.
 */
export function useStage(stage: RefObject<HTMLElement | null>) {
  const gaze = useRef<Gaze>({ x: 0, y: 0 });
  const [mode, setMode] = useState<StageMode>("svg");
  const [active, setActive] = useState(true);
  const toSvg = useCallback(() => setMode("svg"), []);
  const to3d = useCallback(() => setMode("3d"), []);

  useEffect(() => {
    let timer = 0;
    let idle = 0;
    const touch = matchMedia("(pointer: coarse)").matches;
    const start = () => {
      timer = window.setTimeout(
        () => {
          const go = () => {
            if (canRun3D()) setMode("loading");
          };
          if ("requestIdleCallback" in window) idle = window.requestIdleCallback(go, { timeout: 2500 });
          else go();
        },
        touch ? 300 : 900,
      );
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
  }, [stage]);

  return { gaze, mode, active, toSvg, to3d };
}

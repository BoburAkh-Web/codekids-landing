"use client";

import { useEffect, useRef } from "react";
import { onceInView } from "@/lib/motion";

/** HTML’da yakuniy son turadi, JavaScript bo‘lsa 0 dan sanab chiqadi. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = onceInView(
      el,
      0.6,
      () => undefined,
      ({ animate }) => {
        animate(0, value, {
          duration: 1.1,
          ease: "easeOut",
          onUpdate: (v) => {
            el.textContent = String(Math.round(v));
          },
        });
      },
    );
    return () => {
      stop();
      el.textContent = String(value);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}

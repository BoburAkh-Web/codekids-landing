"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { onceInView } from "@/lib/motion";

const effects = {
  grow: { transform: ["scale(0.86)", "scale(1)"] },
  left: { transform: ["translateX(-48px) rotate(-2deg)", "translateX(0px) rotate(0deg)"] },
  right: { transform: ["translateX(48px) rotate(2deg)", "translateX(0px) rotate(0deg)"] },
  drop: { transform: ["translateY(-36px) rotate(-3deg)", "translateY(0px) rotate(0deg)"] },
} as const;

interface Props {
  effect: keyof typeof effects;
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * HTML’da mazmun doim ko‘rinadi. Yashirish faqat JavaScript ishga tushgach
 * va element hali ekrandan pastda bo‘lsa qilinadi.
 */
export function Reveal({ effect, delay = 0, className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = onceInView(
      el,
      0.15,
      () => {
        el.style.opacity = "0";
      },
      ({ animate }) => {
        animate(el, { opacity: [0, 1] }, { duration: 0.3, delay });
        animate(el, { transform: [...effects[effect].transform] }, { type: "spring", duration: 0.65, bounce: 0.3, delay });
      },
    );
    return () => {
      stop();
      el.style.opacity = "";
    };
  }, [effect, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

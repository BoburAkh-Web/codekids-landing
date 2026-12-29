"use client";

import { cn } from "cn";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { ui } from "@/content/ui";

/**
 * Telefonda pastdagi doimiy tugma. Forma yoki hero’dagi xuddi shu tugma
 * ekranda bo‘lsa, takrorlanmaslik uchun yashirinadi.
 */
export function StickyCta() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    document.querySelectorAll("[data-hide-sticky]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={hidden}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-transform duration-250 ease-soft lg:hidden",
        hidden && "translate-y-[130%]",
      )}
    >
      <a href="#yozilish" className={buttonClass("yellow", "w-full shadow-none ring-4 ring-navy")}>
        {ui.cta}
      </a>
    </div>
  );
}

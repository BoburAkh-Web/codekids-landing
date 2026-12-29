"use client";

import { useEffect, useRef } from "react";
import { home } from "@/content/home";
import { onceInView } from "@/lib/motion";

const messages = home.why.report.messages;

/** Xabarlar ketma-ket "keladi". HTML’da matn boshidan turadi. */
export function ReportChat() {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll("li"));
    const stop = onceInView(
      el,
      0.5,
      () => items.forEach((li) => (li.style.opacity = "0")),
      ({ animate, stagger }) => {
        const delay = stagger(0.55, { startDelay: 0.3 });
        animate(items, { opacity: [0, 1] }, { duration: 0.2, delay });
        animate(
          items,
          { transform: ["translateY(24px) scale(0.9)", "translateY(0px) scale(1)"] },
          { type: "spring", duration: 0.5, bounce: 0.35, delay },
        );
      },
    );
    return () => {
      stop();
      items.forEach((li) => (li.style.opacity = ""));
    };
  }, []);

  return (
    <ul ref={list} className="mt-5 flex grow flex-col justify-end gap-3">
      {messages.map((message) => (
        <li key={message} className="origin-bottom-left rounded-[1.4rem] rounded-bl-md bg-cream px-5 py-3.5 text-navy">
          {message}
        </li>
      ))}
    </ul>
  );
}

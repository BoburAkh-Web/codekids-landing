"use client";

import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { home } from "@/content/home";

const t = home.projects.bot;
const THINK_MS = 550;

interface Message {
  from: "bot" | "me";
  text: string;
}

const opening: Message[] = [
  { from: "me", text: t.command },
  { from: "bot", text: t.hello },
  { from: "bot", text: t.questions[0]!.q },
];

/** Tugmali Telegram bot namunasi: savol, javob, natija */
export function BotChat() {
  const [messages, setMessages] = useState<Message[]>(opening);
  const [question, setQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const current = t.questions[question];
  const buttons = current?.options ?? [t.again];

  function reply(mine: string, answers: string[], next: number, keep: Message[]) {
    setMessages([...keep, { from: "me", text: mine }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMessages((old) => [...old, ...answers.map((text): Message => ({ from: "bot", text }))]);
      setQuestion(next);
      setTyping(false);
    }, THINK_MS);
  }

  function press(index: number) {
    if (typing) return;
    if (!current) {
      setScore(0);
      reply(t.again, [t.questions[0]!.q], 0, []);
      return;
    }
    const right = index === current.answer;
    const total = score + (right ? 1 : 0);
    setScore(total);
    const next = question + 1;
    const after = t.questions[next]?.q ?? t.score(total, t.questions.length);
    reply(current.options[index]!, [`${right ? t.right : t.wrong} ${current.why}`, after], next, messages);
  }

  return (
    <div className="flex h-[31rem] flex-col overflow-hidden rounded-panel bg-cream text-navy lg:h-auto lg:min-h-0 lg:grow">
      <div className="flex items-center gap-3 border-b-3 border-navy/12 px-5 py-3.5">
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-navy font-mono text-lg font-bold text-yellow">
          {"</>"}
        </span>
        <p className="leading-tight font-extrabold">
          {t.name}
          <span className="block text-sm font-normal">{t.status}</span>
        </p>
      </div>
      <div className="relative min-h-0 grow lg:min-h-72">
        <div ref={log} role="log" aria-label={t.log} tabIndex={0} className="absolute inset-0 flex flex-col gap-2.5 overflow-y-auto overscroll-contain p-4 sm:p-5">
          <span className="mt-auto" />
          {messages.map((m, i) => (
            <p
              key={i}
              className={cn(
                "max-w-[86%] animate-pop-in rounded-chip px-4 py-2.5 leading-snug font-bold",
                m.from === "me" ? "self-end rounded-br-sm bg-yellow" : "self-start rounded-bl-sm bg-navy text-cream",
              )}
            >
              {m.text}
            </p>
          ))}
          {typing && (
            <span aria-hidden="true" className="flex gap-1.5 self-start rounded-chip rounded-bl-sm bg-navy px-4 py-4">
              {[0, 1, 2].map((i) => (
                <i key={i} className="size-2 rounded-full bg-cream motion-safe:animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </span>
          )}
        </div>
      </div>
      <div className="grid gap-2 bg-navy/8 p-3 max-lg:auto-cols-fr max-lg:grid-flow-col">
        {buttons.map((label, i) => (
          <button
            key={i}
            type="button"
            aria-disabled={typing}
            onClick={() => press(i)}
            className="min-h-13 rounded-chip bg-navy px-1.5 font-extrabold text-cream transition-transform duration-150 active:scale-96 aria-disabled:opacity-60"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import { cn } from "cn";
import { Check, Plus } from "lucide-react";
import { useState, type ReactNode } from "react";
import { WindowDots } from "@/components/visuals/code";
import { home } from "@/content/home";

const t = home.ai;
const p = t.preview;

type PartId = "goal" | "audience" | "style" | "check";
const isPart = (id: string): id is PartId => t.parts.some((part) => part.id === id);

function SiteFrame({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-card border-3 border-navy bg-cream text-navy">
      <div className="flex h-9 items-center border-b-3 border-navy px-4">
        <WindowDots className="[&>i]:border [&>i]:border-navy" />
      </div>
      <div className={className}>{children}</div>
    </div>
  );
}

/** Kuchsiz so‘rov natijasi: umumiy, bezaksiz sahifa */
export function PlainSite() {
  return (
    <SiteFrame className="min-h-40 p-5">
      <p className="font-bold">{p.plainTitle}</p>
      <p className="mt-2 text-sm">{p.plainText}</p>
      <p className="mt-2 text-sm underline">{p.plainLink}</p>
    </SiteFrame>
  );
}

function BetterSite({ on }: { on: ReadonlySet<PartId> }) {
  const goal = on.has("goal");
  const audience = on.has("audience");
  const style = on.has("style");
  const check = on.has("check");
  return (
    <div className={cn("mx-auto w-full transition-[max-width] duration-400 ease-soft", audience ? "max-w-64" : "max-w-lg")}>
      <SiteFrame className={cn("flex min-h-76 flex-col p-5 transition-colors duration-300", style && "bg-navy text-cream")}>
        {style && (
          <ul className="mb-5 flex flex-wrap gap-x-3 gap-y-1 text-sm font-extrabold text-yellow">
            {p.sections.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
        <p className={cn("leading-tight", style ? "font-display text-[1.75rem]/tight font-semibold" : "font-bold", goal && !check && "underline decoration-yellow decoration-wavy decoration-2 underline-offset-4")}>
          {goal ? (check ? p.title : p.typo) : p.plainTitle}
        </p>
        <p className="mt-2 text-sm">{goal ? p.text : p.plainText}</p>
        {audience && <p className="mt-2 text-sm font-bold">{p.audience}</p>}
        <div className="mt-auto pt-5">
          {goal ? (
            <span
              className={cn(
                "block py-2.5 text-center text-sm font-extrabold whitespace-nowrap",
                check ? "w-full rounded-full" : "w-[calc(100%+6rem)] rounded-chip",
                style ? "bg-yellow text-navy" : "border-2 border-navy",
              )}
            >
              {p.button}
            </span>
          ) : (
            <span className="text-sm underline">{p.plainLink}</span>
          )}
        </div>
      </SiteFrame>
      <ul className={cn("mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-extrabold transition-opacity duration-200", !check && "invisible opacity-0")}>
        {p.checked.map((name) => (
          <li key={name} className="flex items-center gap-1">
            <Check aria-hidden="true" className="size-4" strokeWidth={4} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AiPrompt() {
  const [on, setOn] = useState<ReadonlySet<PartId>>(new Set(["goal"]));
  const [last, setLast] = useState<PartId>("goal");

  function toggle(id: PartId) {
    const next = new Set(on);
    if (!next.delete(id)) next.add(id);
    setOn(next);
    setLast(id);
  }

  const shown = on.has(last) ? last : [...on].pop();
  const effect = t.parts.find((part) => part.id === shown)?.effect ?? t.empty;

  return (
    <div className="rounded-panel bg-yellow p-5 text-navy md:p-7">
      <h3 className="text-2xl">{t.strong.title}</h3>
      <div role="group" aria-label={t.partsLabel} className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {t.parts.map(({ id, name }) => {
          if (!isPart(id)) return null;
          const pressed = on.has(id);
          const Icon = pressed ? Check : Plus;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={pressed}
              onClick={() => toggle(id)}
              className={cn(
                "flex min-h-12 items-center gap-2 rounded-full px-4 font-extrabold transition-colors duration-150 sm:px-5",
                pressed ? "bg-navy text-cream" : "bg-cream text-navy",
              )}
            >
              <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={3.5} />
              {name}
            </button>
          );
        })}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="flex flex-col rounded-card bg-navy p-5 font-mono text-[0.9375rem] leading-relaxed text-cream max-md:order-last">
          <p>
            <span aria-hidden="true" className="text-yellow">
              {"> "}
            </span>
            {t.weak.prompt}
          </p>
          {t.parts.map(({ id, name, line }) => {
            const visible = isPart(id) && on.has(id);
            const rest = line.slice(name.length);
            return (
              <p key={id} className={cn("nojs-show mt-3", visible ? "animate-pop-in" : "hidden")}>
                <span className="text-yellow">{name}</span>
                {rest}
              </p>
            );
          })}
        </div>
        <div>
          <BetterSite on={on} />
          <p role="status" className="mt-2 min-h-13 leading-snug font-bold">
            <span className="sr-only">{t.strong.result}: </span>
            {effect}
          </p>
        </div>
      </div>
    </div>
  );
}

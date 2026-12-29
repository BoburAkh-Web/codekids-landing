"use client";

import { cn } from "cn";
import { Check } from "lucide-react";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { CoinFace } from "@/components/visuals/coin";
import { coins, type EarnItem } from "@/config/coins";
import { coinText } from "@/content/coins";
import { isToggle, limitOf, marketCoins, maxMonthlyCoins, monthlyCoins, timesOf, type CoinCounts } from "@/lib/coins";
import { formatSum } from "@/lib/tracks";
import { CoinGifts } from "./coin-gifts";

const t = coinText.calc;
const sliders = coins.earn.filter((item) => !isToggle(item));
const toggles = coins.earn.filter(isToggle);
/** Bir vaqtda uchishi mumkin bo‘lgan tangalar. Ketma-ket surilsa, navbat bilan qayta ishlatiladi. */
const FLYING = 12;
const FLY_MS = 620;
const THUMB = 36;
/** Hamyondan ko‘rinib turadigan tangalarning balandligi (%) */
const peeks = [26, 52, 70, 46, 30];

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Son eskisidan yangisiga sanab o‘tadi. HTML’da va ekran o‘quvchida doim yakuniy qiymat turadi. */
function Tally({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useLayoutEffect(() => {
    const el = ref.current;
    const from = shown.current;
    if (!el || from === value) return;
    if (calm()) {
      shown.current = value;
      return;
    }
    el.textContent = formatSum(from);
    const started = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const p = Math.min(1, Math.max(0, (now - started) / 750));
      shown.current = Math.round(from + (value - from) * (1 - (1 - p) ** 3));
      el.textContent = formatSum(shown.current);
      if (p < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatSum(value)}
    </span>
  );
}

export function CoinCalculator() {
  const [counts, setCounts] = useState<CoinCounts>(coins.start);
  const panel = useRef<HTMLDivElement>(null);
  const wallet = useRef<HTMLDivElement>(null);
  const flying = useRef<HTMLDivElement>(null);
  const turn = useRef(0);

  const month = monthlyCoins(counts);
  const market = marketCoins(month);
  const level = month === 0 ? 0 : Math.max(1, Math.round((month / maxMonthlyCoins) * peeks.length));

  /** Tangalar `x`, `y` nuqtadan (ekran koordinatasi) hamyonga uchadi. */
  function fly(x: number, y: number, amount: number) {
    if (!panel.current || !wallet.current || !flying.current || calm()) return;
    const base = panel.current.getBoundingClientRect();
    const goal = wallet.current.getBoundingClientRect();
    const toX = goal.left + goal.width / 2 - base.left;
    const toY = goal.top + 24 - base.top;
    const fromX = x - base.left;
    const fromY = y - base.top;
    for (let i = 0; i < amount; i++) {
      const el = flying.current.children[turn.current++ % FLYING];
      const spread = (i - (amount - 1) / 2) * 14;
      const at = (left: number, top: number, scale: number) => `translate(${left}px, ${top}px) translate(-50%, -50%) scale(${scale})`;
      el?.animate(
        [
          { transform: at(fromX, fromY, 0.5), opacity: 1, easing: "ease-out" },
          { transform: at((fromX + toX) / 2 + spread, Math.min(fromY, toY) - 34, 1.1), opacity: 1, offset: 0.5, easing: "ease-in" },
          { transform: at(toX + spread, toY, 0.7), opacity: 1, offset: 0.96 },
          { transform: at(toX + spread, toY, 0.7), opacity: 0 },
        ],
        { duration: FLY_MS, delay: i * 55, fill: "backwards" },
      );
    }
    wallet.current.animate([{ transform: "none" }, { transform: "translateY(5px) scale(1.015, 0.985)" }, { transform: "none" }], {
      duration: 260,
      delay: FLY_MS,
      easing: "ease-out",
    });
  }

  function change(item: EarnItem, value: number, x: number, y: number) {
    const next = { ...counts, [item.id]: value };
    const gained = monthlyCoins(next) - month;
    setCounts(next);
    if (gained > 0) fly(x, y, Math.min(6, Math.ceil(gained / 12)));
  }

  return (
    <>
      <div ref={panel} className="relative mt-10 grid gap-x-14 gap-y-8 rounded-panel bg-navy p-4 pb-7 text-cream sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:p-12">
        <div className="px-1 sm:px-0">
          <h3 className="text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] leading-tight">{t.title}</h3>
          <p className="mt-2 text-lg">{t.text}</p>

          <div className="mt-7 space-y-5">
            {sliders.map((item) => {
              const value = timesOf(item, counts);
              const limit = limitOf(item, counts);
              const id = `coin-${item.id}`;
              const limited = item.id === "homework";
              return (
                <div key={item.id}>
                  <div className="flex items-end justify-between gap-4">
                    <div className="leading-snug">
                      <label htmlFor={id} className="block text-lg font-extrabold">
                        {item.label}
                      </label>
                      <span id={`${id}-coin`}>{t.each(item.coins)}</span>
                    </div>
                    <span aria-hidden="true" className="shrink-0 font-display text-3xl leading-none font-semibold text-yellow tabular-nums">
                      {value} <span className="text-lg text-cream">{t.count}</span>
                    </span>
                  </div>
                  <input
                    id={id}
                    type="range"
                    min={0}
                    max={item.timesPerMonth}
                    value={value}
                    aria-valuetext={`${value} ${t.count}, ${value * item.coins} ${t.unit}`}
                    aria-describedby={limited ? `${id}-coin ${id}-limit` : `${id}-coin`}
                    onChange={(e) => {
                      const to = Math.min(Number(e.target.value), limit);
                      const box = e.target.getBoundingClientRect();
                      const x = box.left + THUMB / 2 + (to / item.timesPerMonth) * (box.width - THUMB);
                      change(item, to, x, box.top + box.height / 2);
                    }}
                    className="coin-range mt-1 max-lg:scroll-mt-40"
                    style={{ "--p": value / item.timesPerMonth, "--cap": limit / item.timesPerMonth } as CSSProperties}
                  />
                  {limited && <p id={`${id}-limit`}>{t.lessonLimit}</p>}
                </div>
              );
            })}
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {toggles.map((item) => {
              const on = (counts[item.id] ?? 0) > 0;
              return (
                <label
                  key={item.id}
                  className={cn(
                    "relative flex min-h-16 cursor-pointer items-center gap-3.5 rounded-chip p-4 leading-snug transition-colors duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-cream sm:flex-col sm:items-start",
                    on ? "bg-yellow text-navy" : "bg-navy-soft",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={(e) => {
                      const box = e.target.getBoundingClientRect();
                      change(item, e.target.checked ? 1 : 0, box.left + 32, box.top + 32);
                    }}
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                  <span aria-hidden="true" className={cn("grid size-8 shrink-0 place-items-center rounded-lg border-3", on ? "border-navy bg-navy text-yellow" : "border-cream/70")}>
                    {on && <Check className="size-5" strokeWidth={4} />}
                  </span>
                  <span>
                    <span className="block font-extrabold">{item.label}</span>
                    {item.timesPerMonth === 1 ? t.once(item.coins) : t.eachLesson(item.coins)}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Telefonda hamyon tepada yopishib turadi: slider surilganda yig‘indi ko‘z oldida bo‘ladi. */}
        <div className="sticky top-20 z-10 order-first lg:static lg:order-none lg:self-center">
          <div aria-hidden="true" className="hidden h-28 items-end justify-center lg:flex">
            {peeks.map((peek, i) => (
              <span key={i} className="-mx-2.5 transition-transform duration-500 ease-bouncy" style={{ transform: `translateY(${i < level ? 100 - peek : 115}%)` }}>
                <CoinFace className="size-20 xl:size-24" />
              </span>
            ))}
          </div>
          <div ref={wallet} className="relative rounded-card bg-yellow p-2 text-navy ring-4 ring-navy lg:rounded-panel lg:p-4 lg:ring-0">
            <div className="rounded-[1.35rem] border-3 border-dashed border-navy/35 px-3 py-2.5 lg:rounded-[1.7rem] lg:px-8 lg:pt-7 lg:pb-9">
              <p className="hidden font-display text-2xl font-semibold lg:block">{t.wallet}</p>
              <div aria-hidden="true" className="grid grid-cols-[1fr_1.35fr] gap-x-3 lg:mt-5 lg:grid-cols-1 lg:gap-y-5">
                <p className="leading-tight font-bold">
                  {t.month}
                  <span className="mt-1 block font-display text-2xl leading-none font-semibold whitespace-nowrap lg:text-4xl">
                    <Tally value={month} /> <span className="text-lg lg:text-2xl">{t.unit}</span>
                  </span>
                </p>
                <p className="leading-tight font-bold lg:text-lg">
                  {t.market}
                  <span className="mt-1 block font-display text-3xl leading-none font-semibold whitespace-nowrap lg:mt-2 lg:text-7xl">
                    <Tally value={market} /> <span className="text-lg lg:text-3xl">{t.unit}</span>
                  </span>
                </p>
              </div>
              <output className="sr-only">{t.summary(month, market)}</output>
            </div>
            <span aria-hidden="true" className="absolute top-12 right-0 hidden h-20 w-20 items-center rounded-l-full bg-navy-soft pl-5 lg:flex">
              <span className="size-9 rounded-full bg-yellow-soft" />
            </span>
          </div>
        </div>

        <div ref={flying} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          {Array.from({ length: FLYING }, (_, i) => (
            <span key={i} className="absolute top-0 left-0 size-10 opacity-0">
              <CoinFace className="size-full" />
            </span>
          ))}
        </div>
      </div>

      <CoinGifts amount={market} />
    </>
  );
}

import { cn } from "cn";
import { Check } from "lucide-react";
import { GiftArt } from "@/components/visuals/gift-art";
import { coins } from "@/config/coins";
import { coinText } from "@/content/coins";
import { keepNumber } from "@/lib/coins";

const t = coinText.market;

/** Vitrina: coin yetgan sovg‘aning chirog‘i yonadi. */
export function CoinGifts({ amount }: { amount: number }) {
  return (
    <div className="mt-6 overflow-hidden rounded-panel border-4 border-navy bg-navy">
      <div className="bg-navy px-5 py-6 text-cream md:px-10 lg:flex lg:items-baseline lg:gap-6">
        <h3 className="shrink-0 text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] leading-tight">{t.title}</h3>
        <p className="mt-1 text-lg">{t.text}</p>
      </div>
      <ul className="grid grid-cols-2 bg-cream lg:grid-cols-3">
        {coins.gifts.map((gift) => {
          const missing = gift.price - amount;
          const lit = missing <= 0;
          return (
            <li key={gift.id} data-lit={lit} className="flex flex-col">
              <div className="relative flex h-36 items-end justify-center border-b-8 border-navy sm:h-48 lg:h-56">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-[6%] inset-y-0 origin-top bg-yellow-soft transition-[opacity,transform] duration-400 ease-soft [clip-path:polygon(38%_0,62%_0,100%_100%,0_100%)]",
                    !lit && "scale-y-50 opacity-0",
                  )}
                />
                <span aria-hidden="true" className="absolute top-0 left-1/2 h-3 w-[26%] -translate-x-1/2 rounded-b-full bg-navy" />
                <GiftArt
                  id={gift.id}
                  className={cn("relative h-[68%] transition-[opacity,transform] duration-400 ease-bouncy", lit ? "scale-100" : "origin-bottom scale-90 opacity-35")}
                />
              </div>
              <div className="flex grow flex-col items-center px-2 pt-4 pb-7 text-center sm:px-5">
                <p className="text-lg leading-snug font-extrabold">{keepNumber(gift.label)}</p>
                {coins.showGiftPrices && <p className="mt-0.5">{t.price(gift.price)}</p>}
                <span aria-hidden="true" className="min-h-3 grow" />
                <p
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1 leading-tight font-extrabold transition-colors duration-250",
                    lit ? "bg-navy text-cream" : "bg-navy/10",
                  )}
                >
                  {lit && <Check aria-hidden="true" className="size-4.5 text-yellow" strokeWidth={4} />}
                  {lit ? t.enough : coins.showGiftPrices ? t.more(missing) : t.notEnough}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

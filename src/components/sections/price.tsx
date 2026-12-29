import { Check } from "lucide-react";
import { CtaLink } from "@/components/ui/cta-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { formatSum } from "@/lib/tracks";

const t = home.price;

export function Price() {
  if (!site.showPrice) return null;
  return (
    <Section id="narx" tone="cream" curve="valley" labelledBy="narx-title">
      <div className="shell">
        <h2 id="narx-title" className="text-title">
          {t.title}
        </h2>
        <Reveal effect="grow" className="mt-10 grid overflow-hidden rounded-panel bg-navy text-cream lg:grid-cols-[1.35fr_1fr]">
          <div className="flex flex-col justify-center p-7 md:p-12 lg:p-16">
            <p className="font-display leading-none font-semibold">
              <span className="block text-[clamp(3.25rem,9vw,8rem)] whitespace-nowrap text-yellow">{formatSum(site.priceMonthly)}</span>
              <span className="mt-2 block text-3xl">
                {t.currency} {t.per}
              </span>
            </p>
            {site.showPromo && (
              <p className="mt-6 self-start rounded-chip bg-yellow px-5 py-3 text-lg font-extrabold text-navy">
                {t.promo}: {formatSum(site.promoFirstMonth)} {t.currency}
              </p>
            )}
            <p className="mt-6 max-w-md text-lg">{t.trial}</p>
            <CtaLink className="mt-7 self-stretch [--key:rgb(255_217_138/0.4)] sm:self-start" />
          </div>
          <div className="relative flex flex-col justify-center border-t-4 border-dashed border-cream/40 p-7 md:p-12 lg:border-t-0 lg:border-l-4">
            <span aria-hidden="true" className="absolute -top-5 -left-5 size-10 rounded-full bg-cream lg:-top-6 lg:-left-6 lg:size-11" />
            <span aria-hidden="true" className="absolute -top-5 -right-5 size-10 rounded-full bg-cream lg:top-auto lg:right-auto lg:-bottom-6 lg:-left-6 lg:size-11" />
            <h3 className="text-2xl">{t.includesTitle}</h3>
            <ul className="mt-5 space-y-4">
              {t.includes.map((item) => (
                <li key={item} className="flex gap-3.5 text-lg leading-snug">
                  <Check aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-yellow" strokeWidth={4} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

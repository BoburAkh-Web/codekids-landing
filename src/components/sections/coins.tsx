import { Check } from "lucide-react";
import { CtaLink } from "@/components/ui/cta-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { coins } from "@/config/coins";
import { coinText as t } from "@/content/coins";
import { CoinCalculator } from "./coin-calculator";
import { CoinSpin } from "./coin-spin";

export function Coins() {
  if (!coins.enabled) return null;
  return (
    <Section id="coin" tone="soft" curve="wave" labelledBy="coin-title">
      <div className="shell">
        <div className="grid items-center gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 id="coin-title" className="text-title">
              {t.title}
            </h2>
            <p className="mt-5 max-w-2xl text-lg">{t.text}</p>
          </div>
          <Reveal effect="drop" className="justify-self-center lg:mr-10">
            <CoinSpin label={t.spin} />
          </Reveal>
        </div>

        <CoinCalculator />

        <div className="mt-14 grid gap-x-14 gap-y-5 lg:grid-cols-[1fr_1.7fr]">
          <h3 className="text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] leading-tight">{t.rulesTitle}</h3>
          <div>
            <ul>
              {t.rules.map((rule) => (
                <li key={rule} className="flex gap-4 border-b-2 border-navy/20 py-4 text-lg leading-snug font-bold first:pt-1">
                  <Check aria-hidden="true" className="size-6 shrink-0" strokeWidth={4} />
                  {rule}
                </li>
              ))}
            </ul>
            <p className="mt-5">{t.note}</p>
            <CtaLink className="mt-7 w-full sm:w-auto" />
          </div>
        </div>
      </div>
    </Section>
  );
}

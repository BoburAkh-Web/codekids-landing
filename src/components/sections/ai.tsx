import { Section } from "@/components/ui/section";
import { home } from "@/content/home";
import { AiPrompt, PlainSite } from "./ai-prompt";

const t = home.ai;

export function Ai() {
  return (
    <Section id="ai" tone="navy" curve="arc" labelledBy="ai-title">
      <div className="shell">
        <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 id="ai-title" className="text-title">
            {t.title}
          </h2>
          <div className="lg:pb-1">
            <p className="text-lg text-cream/90">{t.text}</p>
            <p className="mt-1 font-extrabold text-yellow">{t.where}</p>
          </div>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.35fr)]">
          <div className="flex flex-col rounded-panel bg-navy-soft p-5 md:p-7">
            <h3 className="text-2xl">{t.weak.title}</h3>
            <p className="mt-4 rounded-chip bg-navy p-4 font-mono text-[0.9375rem]">
              <span aria-hidden="true" className="text-yellow">
                {"> "}
              </span>
              {t.weak.prompt}
            </p>
            <div className="mt-4">
              <PlainSite />
            </div>
            <p className="mt-4 text-cream/90">{t.weak.result}</p>
          </div>
          <AiPrompt />
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="rounded-full bg-yellow-soft px-3 py-1 text-sm font-extrabold text-navy">{t.sample}</span>
          <span className="text-cream/90">{t.sampleNote}</span>
        </p>
        <p className="mt-10 max-w-4xl font-display text-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] leading-tight font-semibold">{t.conclusion}</p>
      </div>
    </Section>
  );
}

import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { LogoMark } from "@/components/ui/logo";
import { home } from "@/content/home";
import { ReportChat } from "./report-chat";

const t = home.why;

/** Logodagi qo‘l ko‘targan bola: guruhdagi o‘rinlar */
function Pupil({ extra }: { extra?: boolean }) {
  return (
    <svg viewBox="22 10 62 80" className={extra ? "w-full opacity-35" : "w-full"}>
      <g fill="#2D3250" stroke="#2D3250">
        <circle cx="36" cy="24" r="9" stroke="none" />
        <rect x="28" y="38" width="16" height="46" rx="8" stroke="none" />
        <line x1="44" y1="58" x2="70" y2="31" strokeWidth="16" strokeLinecap="round" />
        <line x1="48" y1="62" x2="71" y2="80" strokeWidth="16" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const keys = ["K", "O", "D", "Y", "O", "Z"];

export function Why() {
  return (
    <Section tone="cream" curve="arc" labelledBy="nega-title">
      <div className="shell">
        <h2 id="nega-title" className="text-title">
          {t.title}
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Reveal effect="left" className="grid gap-6 rounded-panel bg-yellow p-7 md:p-10 lg:col-span-7 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p aria-hidden="true" className="font-display text-[clamp(4.5rem,9vw,7.5rem)] leading-none font-semibold">
                {t.group.value}
              </p>
              <h3 className="mt-3 text-2xl">{t.group.title}</h3>
              <p className="mt-2">{t.group.text}</p>
            </div>
            <div aria-hidden="true" className="grid grid-cols-5 gap-3 md:gap-4">
              {Array.from({ length: 10 }, (_, i) => (
                <Pupil key={i} extra={i > 7} />
              ))}
            </div>
          </Reveal>

          <Reveal effect="right" className="flex flex-col rounded-panel bg-navy p-7 text-cream md:p-10 lg:col-span-5 lg:row-span-2">
            <h3 className="text-2xl">{t.report.title}</h3>
            <p className="mt-2 text-cream/90">{t.report.text}</p>
            <div className="mt-7 flex grow flex-col rounded-card bg-navy-soft p-4 md:p-5">
              <div className="flex items-center gap-3">
                <LogoMark className="size-11" />
                <p className="font-extrabold">{t.report.sender}</p>
                <p className="ml-auto rounded-full bg-yellow-soft px-3 py-1 text-sm font-extrabold text-navy">{t.report.sample}</p>
              </div>
              <ReportChat />
            </div>
          </Reveal>

          <Reveal effect="grow" className="rounded-panel border-4 border-navy p-7 md:p-10 lg:col-span-7">
            <h3 className="text-2xl">{t.ai.title}</h3>
            <p className="mt-2 max-w-xl">{t.ai.text}</p>
            <ol className="mt-6 flex flex-col gap-3 md:flex-row">
              {t.ai.steps.map((s, i) => (
                <li
                  key={s}
                  className={
                    i === 1
                      ? "flex flex-1 items-center gap-3 rounded-chip bg-navy/10 p-4 leading-snug font-bold"
                      : "flex flex-1 items-center gap-3 rounded-chip bg-yellow p-4 leading-snug font-bold"
                  }
                >
                  {i === 2 ? (
                    <Check aria-hidden="true" className="size-7 shrink-0" strokeWidth={4} />
                  ) : (
                    <span aria-hidden="true" className="font-display text-2xl font-semibold">
                      {i + 1}
                    </span>
                  )}
                  {s}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal effect="drop" className="grid gap-7 rounded-panel bg-yellow-soft p-7 md:p-10 lg:col-span-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h3 className="text-2xl">{t.platform.title}</h3>
              <p className="mt-2">{t.platform.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {t.platform.items.map((item) => (
                  <li key={item} className="rounded-full bg-navy px-5 py-2.5 font-extrabold text-cream">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden="true" className="grid grid-cols-6 gap-2 sm:gap-3">
              {keys.map((key, i) => (
                <span
                  key={i}
                  className="grid aspect-square place-items-center rounded-[24%] bg-cream font-display text-[clamp(1.5rem,4vw,3rem)] font-semibold shadow-[0_6px_0_var(--color-navy)] motion-safe:animate-[key-press_3s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * 260}ms` }}
                >
                  {key}
                </span>
              ))}
              <span className="col-span-6 mt-1 h-9 rounded-chip bg-cream shadow-[0_6px_0_var(--color-navy)] sm:h-12" />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

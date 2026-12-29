import { CountUp } from "@/components/ui/count-up";
import { Section } from "@/components/ui/section";
import { site } from "@/config/site";
import { home } from "@/content/home";

const t = home.teacher;
const label = "mt-2 max-w-52 text-lg leading-snug";

export function Teacher() {
  return (
    <Section tone="navy" curve="hill" labelledBy="ustoz-title">
      <div className="shell">
        <div className="grid gap-x-14 gap-y-5 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="ustoz-title" className="text-title">
            {t.title}
          </h2>
          <div>
            {site.founderName && (
              <p className="mb-2 font-display text-2xl font-semibold text-yellow">
                {site.founderName}
                <span className="block font-sans text-base font-bold text-cream/90">{t.founder}</span>
              </p>
            )}
            <p className="text-lg text-cream/90">{t.text}</p>
          </div>
        </div>
        <dl className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:flex-nowrap lg:gap-0">
          <div className="flex size-64 flex-col-reverse items-center justify-center rounded-full bg-navy-soft p-6 text-center lg:size-80">
            <dt className={label}>{t.coding.label}</dt>
            <dd className="font-display leading-none font-semibold">
              <span className="text-7xl lg:text-8xl">
                <CountUp value={t.coding.value} />
              </span>{" "}
              <span className="text-3xl">{t.coding.after}</span>
            </dd>
          </div>
          <div className="z-10 flex size-80 flex-col-reverse items-center justify-center rounded-full bg-yellow p-6 text-center text-navy lg:-mx-6 lg:size-[27rem]">
            <dt className={label}>{t.students.label}</dt>
            <dd className="font-display text-[7rem] leading-none font-semibold lg:text-[10rem]">
              <CountUp value={t.students.value} />
              {t.students.after}
            </dd>
          </div>
          <div className="flex size-64 flex-col-reverse items-center justify-center rounded-full bg-cream p-6 text-center text-navy lg:size-80">
            <dt className={label}>{t.teaching.label}</dt>
            <dd className="font-display leading-none font-semibold">
              <span className="text-7xl lg:text-8xl">
                <CountUp value={t.teaching.value} />
              </span>
              <span className="text-3xl">{t.teaching.after}</span>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}

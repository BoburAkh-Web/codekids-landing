import { cn } from "cn";
import { ArrowDown, Check } from "lucide-react";
import Link from "next/link";
import { RobotSvg } from "@/components/robot/robot-svg";
import { CtaLink } from "@/components/ui/cta-link";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { StickyCta } from "@/components/sticky-cta";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { trackList, tracks, type TrackId } from "@/content/tracks";
import { ui } from "@/content/ui";
import { courseJsonLd } from "@/lib/seo";
import { formatSum } from "@/lib/tracks";
import { Enroll } from "./enroll";
import { Faq } from "./faq";

export function TrackPage({ id }: { id: TrackId }) {
  const track = tracks[id];
  const t = track.page;
  const facts = [
    site.showAges && `${track.ages[0]}–${track.ages[1]} ${ui.years}`,
    `${track.months.length} ${ui.months}`,
    site.showPrice && `${formatSum(site.priceMonthly)} ${home.price.currency} ${home.price.per}`,
  ].filter((f): f is string => Boolean(f));

  return (
    <main id="asosiy">
      <JsonLd data={courseJsonLd(track)} />
      <section className="relative overflow-hidden bg-navy pt-28 pb-[calc(clamp(36px,8vw,120px)+3rem)] text-cream lg:pt-36">
        <div className="shell grid items-center gap-10 lg:grid-cols-[1.45fr_1fr]">
          <div>
            <h1 className="text-[clamp(2.5rem,1.6rem+3.8vw,5rem)] leading-[1.04]">{t.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-cream/90 lg:text-xl">{t.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {facts.map((fact) => (
                <li key={fact} className="rounded-full bg-navy-soft px-5 py-2.5 font-extrabold">
                  {fact}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <div data-hide-sticky>
                <CtaLink className="w-full sm:w-auto" />
              </div>
              <a href="#dastur" className="inline-flex min-h-12 items-center justify-center gap-2 font-extrabold underline decoration-yellow decoration-3 underline-offset-8">
                {home.tracks.programTitle}
                <ArrowDown aria-hidden="true" className="size-5" strokeWidth={3} />
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-88 rounded-full bg-yellow p-[15%] lg:max-w-none">
            <div className="rb-breathe">
              <RobotSvg assemble kit={id} className="block w-full" />
            </div>
          </div>
        </div>
      </section>

      <Section id="dastur" tone="cream" curve={id === "junior" ? "wave" : id === "pro" ? "tilt" : "hill"} labelledBy="dastur-title">
        <div className="shell">
          <h2 id="dastur-title" className="text-title">
            {t.programTitle}
          </h2>
          <ol className={cn("mt-10 grid gap-x-12", track.months.length > 4 && "lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4")}>
            {track.months.map((month, i) => (
              <li key={month.title} className="flex gap-5 border-t-3 border-navy/15 py-7 md:gap-8">
                <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-yellow font-display text-3xl font-semibold md:size-20 md:text-4xl">
                  {i + 1}
                </span>
                <div className="max-w-2xl">
                  <h3 className="text-2xl">
                    <span className="sr-only">
                      {i + 1}-{home.journey.month}:{" "}
                    </span>
                    {month.title}
                  </h3>
                  <p className="mt-2 text-lg font-bold">{month.make}</p>
                  <p className="mt-1.5">{month.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="navy" curve="valley" labelledBy="natija-title">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="natija-title" className="text-title">
              {t.resultTitle}
            </h2>
            <p className="mt-4 max-w-lg text-lg text-cream/90">{t.resultText}</p>
          </div>
          <ul className="space-y-3">
            {t.resultItems.map((item) => (
              <li key={item} className="flex items-center gap-4 rounded-card bg-navy-soft px-6 py-5 text-lg leading-snug font-bold">
                <Check aria-hidden="true" className="size-7 shrink-0 text-yellow" strokeWidth={4} />
                {item}
              </li>
            ))}
          </ul>
          <div className="rounded-panel bg-yellow p-7 text-navy md:p-10 lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-12">
            <h3 className="text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] leading-tight">{t.nextTitle}</h3>
            <div>
              <p className="mt-3 text-lg lg:mt-0">{t.nextText}</p>
              <ul className="mt-3 flex flex-wrap gap-x-6">
                {trackList
                  .filter((other) => other.id !== id)
                  .map((other) => (
                    <li key={other.id}>
                      <Link href={`/${other.id}`} className="inline-flex min-h-11 min-w-11 items-center font-extrabold underline underline-offset-4">
                        {other.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Faq title={t.faqTitle} items={t.faq} tone="cream" curve="arc" />
      <Enroll track={id} />
      <StickyCta />
    </main>
  );
}

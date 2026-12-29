import { Section } from "@/components/ui/section";
import type { TrackId } from "@/content/tracks";
import { ui } from "@/content/ui";
import { LeadForm } from "./lead-form";

export function Enroll({ track }: { track?: TrackId }) {
  return (
    <Section id="yozilish" tone="yellow" curve="arc" labelledBy="yozilish-title" className="scroll-mt-0 pb-[calc(clamp(36px,8vw,120px)+3rem)] md:pb-[calc(clamp(36px,8vw,120px)+4rem)]">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="yozilish-title" className="text-title">
            {ui.form.title}
          </h2>
          <p className="mt-4 max-w-md text-lg">{ui.form.text}</p>
          <div className="mt-9 hidden max-w-md lg:block">
            <h3 className="text-2xl">{ui.form.stepsTitle}</h3>
            <ol className="relative mt-5 space-y-6 before:absolute before:top-6 before:bottom-6 before:left-[1.375rem] before:w-1 before:bg-navy">
              {ui.form.steps.map((text, i) => (
                <li key={text} className="relative flex items-center gap-4 text-lg font-extrabold">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy font-display text-xl text-cream">{i + 1}</span>
                  {text}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div data-hide-sticky className="rounded-panel bg-cream p-5 sm:p-9">
          <LeadForm defaultTrack={track} />
        </div>
      </div>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className="absolute bottom-[-1px] left-0 h-[clamp(36px,8vw,120px)] w-full text-navy">
        <path d="M0 120V60c180-60 380-60 580-10s380 60 560 6 220-44 300-30v94Z" fill="currentColor" />
      </svg>
    </Section>
  );
}

import { RobotIcon } from "@/components/robot/robot-icon";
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
          <RobotIcon className="mt-8 hidden w-72 lg:block xl:w-80" />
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

import { Section } from "@/components/ui/section";
import { home } from "@/content/home";
import { JourneyRoad } from "./journey-road";

export function Journey() {
  return (
    <Section id="oquv-yoli" tone="cream" curve="wave" labelledBy="oquv-yoli-title" className="scene:pt-0 scene:pb-[clamp(36px,8vw,120px)]">
      <JourneyRoad>
        <h2 id="oquv-yoli-title" className="text-title scene:text-[clamp(2.25rem,3.4vw,3.5rem)]">
          {home.journey.title}
        </h2>
        <p className="mt-3 text-lg">{home.journey.text}</p>
      </JourneyRoad>
    </Section>
  );
}

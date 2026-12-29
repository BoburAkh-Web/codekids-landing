import { Section } from "@/components/ui/section";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { TrackPicker } from "./track-picker";

export function Tracks() {
  const t = home.tracks;
  return (
    <Section id="yonalishlar" tone="navy" curve="valley" labelledBy="yonalishlar-title">
      <div className="shell">
        <h2 id="yonalishlar-title" className="max-w-4xl text-title">
          {site.showAges ? t.title : t.titleNoAges}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-cream/90">{site.showAges ? t.text : t.textNoAges}</p>
        <TrackPicker />
      </div>
    </Section>
  );
}

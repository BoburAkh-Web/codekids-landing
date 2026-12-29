import type { Metadata } from "next";
import { Ai } from "@/components/sections/ai";
import { Coins } from "@/components/sections/coins";
import { Enroll } from "@/components/sections/enroll";
import { Faq } from "@/components/sections/faq";
import { Game } from "@/components/sections/game";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { Price } from "@/components/sections/price";
import { Projects } from "@/components/sections/projects";
import { Teacher } from "@/components/sections/teacher";
import { Tracks } from "@/components/sections/tracks";
import { Why } from "@/components/sections/why";
import { StickyCta } from "@/components/sticky-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/config/site";
import { coinFaq } from "@/content/coins";
import { home } from "@/content/home";
import { trackList } from "@/content/tracks";
import { courseJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/", home.meta.title, home.meta.description);

function faqItems() {
  const { items, where, noAgesGroup } = home.faq;
  const place = site.address ? `${site.area}. ${where.known}: ${site.address}.` : `${site.area}. ${where.unknown}`;
  return [
    ...items.map((item, i) => (i === 3 && !site.showAges ? { ...item, a: noAgesGroup } : item)),
    ...coinFaq,
    { q: where.q, a: place },
  ];
}

export default function HomePage() {
  return (
    <main id="asosiy">
      <JsonLd data={organizationJsonLd()} />
      {trackList.map((track) => (
        <JsonLd key={track.id} data={courseJsonLd(track)} />
      ))}
      <Hero />
      <Game />
      <Ai />
      <Tracks />
      <Journey />
      <Projects />
      <Why />
      <Coins />
      <Teacher />
      <Price />
      <Faq title={home.faq.title} items={faqItems()} tone={site.showPrice ? "navy" : "cream"} curve="tilt" />
      <Enroll />
      <StickyCta />
    </main>
  );
}

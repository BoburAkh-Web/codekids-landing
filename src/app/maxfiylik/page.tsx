import { Send } from "lucide-react";
import type { Metadata } from "next";
import { buttonClass } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { site, telegramUrl } from "@/config/site";
import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/maxfiylik", `${privacy.title} | ${site.name}`, privacy.description);

export default function PrivacyPage() {
  return (
    <main id="asosiy">
      <div className="bg-navy pt-32 pb-[calc(clamp(36px,8vw,120px)+2.5rem)] text-cream md:pt-40">
        <div className="shell">
          <h1 className="max-w-3xl text-title">{privacy.h1}</h1>
          <p className="mt-4 text-lg text-cream/90">{privacy.intro}</p>
        </div>
      </div>
      <Section tone="cream" curve="tilt" className="pb-16 md:pb-24">
        <div className="shell">
          <div className="max-w-2xl space-y-9">
            {privacy.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-2xl">{section.title}</h2>
                <p className="mt-2 text-lg">{section.text}</p>
              </section>
            ))}
            {telegramUrl && (
              <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("navy")}>
                <Send aria-hidden="true" className="size-5" />
                {privacy.contact}
              </a>
            )}
          </div>
        </div>
      </Section>
    </main>
  );
}

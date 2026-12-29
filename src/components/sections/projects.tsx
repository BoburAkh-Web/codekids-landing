import { Section } from "@/components/ui/section";
import { home } from "@/content/home";
import { BotChat } from "./bot-chat";
import { Clock, GradientToy } from "./project-toys";

const t = home.projects;

function Caption({ title, text }: { title: string; text: string }) {
  return (
    <div className="px-2 pt-4">
      <h3 className="text-2xl">{title}</h3>
      <p className="mt-1 text-cream/90">{text}</p>
    </div>
  );
}

export function Projects() {
  return (
    <Section tone="navy" curve="tilt" labelledBy="loyihalar-title">
      <div className="shell">
        <h2 id="loyihalar-title" className="text-title">
          {t.title}
        </h2>
        <p className="mt-4 max-w-xl text-lg text-cream/90">{t.text}</p>
        <div className="mt-10 grid gap-x-6 gap-y-10 lg:grid-cols-[1.45fr_1fr] lg:grid-rows-[auto_auto]">
          <div>
            <Clock />
            <Caption title={t.clock.title} text={t.clock.text} />
          </div>
          <div className="flex flex-col lg:row-span-2">
            <BotChat />
            <Caption title={t.bot.title} text={t.bot.text} />
          </div>
          <div>
            <GradientToy />
            <Caption title={t.gradient.title} text={t.gradient.text} />
          </div>
        </div>
      </div>
    </Section>
  );
}

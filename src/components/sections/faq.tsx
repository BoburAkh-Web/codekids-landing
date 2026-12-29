import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section, type Tone } from "@/components/ui/section";
import { cn } from "cn";

interface Props {
  title: string;
  items: { q: string; a: string }[];
  tone: Extract<Tone, "navy" | "cream">;
  curve: "arc" | "tilt" | "wave";
}

export function Faq({ title, items, tone, curve }: Props) {
  return (
    <Section id="savollar" tone={tone} curve={curve} labelledBy="savollar-title">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <h2 id="savollar-title" className="text-title">
          {title}
        </h2>
        <Accordion type="single" collapsible defaultValue="0" className="space-y-3">
          {items.map((item, i) => (
            <AccordionItem key={item.q} value={String(i)} className={cn(tone === "navy" ? "bg-navy-soft" : "bg-yellow-soft/60")}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent className="text-lg">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

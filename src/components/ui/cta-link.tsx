import { ui } from "@/content/ui";
import { buttonClass, type ButtonTone } from "./button";

export function CtaLink({ tone = "yellow", href = "#yozilish", className }: { tone?: ButtonTone; href?: string; className?: string }) {
  return (
    <a href={href} className={buttonClass(tone, className)}>
      {ui.cta}
    </a>
  );
}

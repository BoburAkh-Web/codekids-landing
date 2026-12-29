import { Section } from "@/components/ui/section";
import { home } from "@/content/home";
import { GameBoard } from "./game-board";

export function Game() {
  return (
    <Section id="oyin" tone="cream" curve="hill" labelledBy="oyin-title">
      <div className="shell">
        <div className="grid gap-x-12 gap-y-3 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="oyin-title" className="text-title">
            {home.game.title}
          </h2>
          <p className="max-w-lg text-lg lg:pb-2">{home.game.text}</p>
        </div>
        <GameBoard />
      </div>
    </Section>
  );
}

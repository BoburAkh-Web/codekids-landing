import { home } from "@/content/home";

export const heroSteps = home.hero.scene.steps.map((s) => ({ ...s, lines: s.code.split("\n") }));

const CHAR_MS = 62;
const PAUSE_MS = 500;
const HOLD_MS = 3400;

export interface HeroFrame {
  step: number;
  /** Yozilgan belgilar soni */
  typed: number;
  title: boolean;
  text: boolean;
  command: boolean;
  reply: boolean;
  signal: boolean;
}

const durations = heroSteps.map((s) => PAUSE_MS + s.code.length * CHAR_MS + HOLD_MS);
const total = durations.reduce((a, b) => a + b, 0);

/** Sahna birinchi kod yozib bo‘lingan holatdan boshlanadi: HTML’dagi rasm bilan bir xil. */
export const HERO_START = PAUSE_MS + heroSteps[0]!.code.length * CHAR_MS + 400;

export function stepStart(step: number): number {
  return durations.slice(0, step).reduce((a, b) => a + b, 0);
}

/** Vaqtdan sahna holatini hisoblaydi. SVG ham, 3D ham shu bitta manbadan chizadi. */
export function heroFrame(ms: number): HeroFrame {
  let t = ms % total;
  let step = 0;
  while (t >= durations[step]!) t -= durations[step++]!;
  const code = heroSteps[step]!.code;
  const typed = Math.max(0, Math.min(code.length, Math.floor((t - PAUSE_MS) / CHAR_MS)));
  const done = t - PAUSE_MS - code.length * CHAR_MS;
  return {
    step,
    typed,
    title: step > 0 || typed >= heroSteps[0]!.lines[0]!.length,
    text: step > 0 || typed >= code.length,
    command: step > 1 || (step === 1 && done > 150),
    reply: step > 1 || (step === 1 && done > 900),
    signal: step === 2 && done > 100,
  };
}

/** Kodning yozilgan qismi, qatorlarga bo‘lingan */
export function typedLines(frame: HeroFrame): string[] {
  return heroSteps[frame.step]!.code.slice(0, frame.typed).split("\n");
}

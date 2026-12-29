"use client";

import { cn } from "cn";
import { ArrowUp, CornerUpLeft, CornerUpRight, Play, RotateCcw, Star, Trash2, TriangleAlert, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { RobotTop } from "@/components/robot/robot-top";
import { buttonClass } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { CtaLink } from "@/components/ui/cta-link";
import { home } from "@/content/home";
import { directionOf, levels, MAX_PROGRAM, same, SIZE, startPose, step, type Cell, type Command, type Pose } from "@/lib/game";

const t = home.game;
const STEP_MS = 460;
const icons = { F: ArrowUp, L: CornerUpLeft, R: CornerUpRight };
const commands: Command[] = ["F", "L", "R"];

type Status = "edit" | "running" | "won" | "crashed" | "short";
interface Block {
  id: number;
  command: Command;
}

const cellName = (c: Cell) => t.cell(c.y + 1, c.x + 1);

export function GameBoard() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [program, setProgram] = useState<Block[]>([]);
  const [status, setStatus] = useState<Status>("edit");
  const [active, setActive] = useState(-1);
  const [pose, setPose] = useState<Pose>(() => startPose(levels[0]!));
  const [solved, setSolved] = useState<ReadonlySet<number>>(new Set());
  const [winText, setWinText] = useState("");
  const board = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const timer = useRef(0);

  const level = levels[levelIndex]!;
  const running = status === "running";
  const isLast = levelIndex === levels.length - 1;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function reset() {
    window.clearTimeout(timer.current);
    setPose(startPose(level));
    setStatus("edit");
    setActive(-1);
  }

  function openLevel(index: number) {
    window.clearTimeout(timer.current);
    setLevelIndex(index);
    setProgram([]);
    setPose(startPose(levels[index]!));
    setStatus("edit");
    setActive(-1);
  }

  function add(command: Command) {
    if (running || status === "won" || program.length >= MAX_PROGRAM) return;
    if (status !== "edit") reset();
    nextId.current += 1;
    setProgram([...program, { id: nextId.current, command }]);
  }

  function remove(index: number) {
    if (running || status === "won") return;
    if (status !== "edit") reset();
    setProgram(program.filter((_, i) => i !== index));
  }

  function run() {
    if (running || program.length === 0) return;
    // Telefonda maydon ekrandan chiqib qolgan bo‘lsa, robot ko‘rinsin.
    board.current?.scrollIntoView({ block: "nearest" });
    let current = startPose(level);
    setPose(current);
    setStatus("running");
    setActive(-1);

    const tick = (i: number) => {
      const block = program[i];
      if (!block) {
        setStatus("short");
        setActive(-1);
        return;
      }
      setActive(i);
      const result = step(level, current, block.command);
      if (result.crashed) {
        setStatus("crashed");
        return;
      }
      current = result.pose;
      setPose(current);
      if (same(current, level.star)) {
        timer.current = window.setTimeout(() => {
          const now = new Set(solved).add(levelIndex);
          setWinText(solved.size === 0 ? t.firstWin : now.size === levels.length ? t.lastWin : t.nextWin);
          setSolved(now);
          setStatus("won");
        }, STEP_MS);
        return;
      }
      timer.current = window.setTimeout(() => tick(i + 1), STEP_MS);
    };
    timer.current = window.setTimeout(() => tick(0), 200);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const map: Partial<Record<string, Command>> = { ArrowUp: "F", ArrowLeft: "L", ArrowRight: "R" };
    const command = map[e.key];
    if (command) {
      e.preventDefault();
      add(command);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      remove(program.length - 1);
    }
  }

  const failed = program[active];
  const message =
    status === "crashed" && failed
      ? t.crash(active + 1, t.commands[failed.command])
      : status === "short"
        ? t.short
        : status === "won"
          ? winText
          : program.length >= MAX_PROGRAM
            ? t.full
            : t.hints[levelIndex];

  const levelTabs = (className: string) => (
    <div role="group" aria-label={t.levels} className={cn("gap-2", className)}>
      {levels.map((_, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={i === levelIndex}
          onClick={() => openLevel(i)}
          className={cn(
            "flex min-h-11 grow items-center justify-center gap-1.5 rounded-full px-3 font-extrabold whitespace-nowrap transition-transform duration-200 active:scale-95 lg:grow-0 lg:px-5",
            i === levelIndex ? "bg-navy text-cream lg:bg-cream lg:text-navy" : "bg-navy/12 lg:bg-navy-soft",
          )}
        >
          {i + 1}-{t.level}
          {solved.has(i) && <Star aria-hidden="true" className="size-4 fill-yellow text-navy" strokeWidth={2.5} />}
        </button>
      ))}
    </div>
  );

  return (
    <div
      role="group"
      aria-labelledby="oyin-title"
      onKeyDown={onKeyDown}
      className="mt-7 grid gap-3 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-0"
    >
      {levelTabs("flex lg:hidden")}

      {/* Maydon */}
      <div ref={board} className="relative z-10 mx-auto w-full max-w-[min(100%,17.5rem,38svh)] scroll-mt-20 rounded-card bg-yellow p-3 sm:max-w-md sm:p-6 lg:mx-0 lg:my-8 lg:-mr-8 lg:w-auto lg:max-w-none lg:rounded-panel lg:p-7">
        <div
          role="img"
          aria-label={t.boardLabel(cellName(pose), t.directions[directionOf(pose)]!, cellName(level.star), level.blocks.map(cellName).join(", "))}
          className="relative aspect-square"
        >
          <div className="grid size-full grid-cols-5 grid-rows-5">
            {Array.from({ length: SIZE * SIZE }, (_, i) => {
              const cell = { x: i % SIZE, y: Math.floor(i / SIZE) };
              const block = level.blocks.some((b) => same(b, cell));
              const star = same(level.star, cell);
              return (
                <div key={i} className="p-[5%]">
                  <div className={cn("relative grid size-full place-items-center rounded-[22%]", block ? "bg-navy-soft" : "bg-yellow-soft")}>
                    {block && (
                      <span className="grid size-3/5 grid-cols-2 gap-[12%]">
                        {[0, 1, 2, 3].map((k) => (
                          <span key={k} className="rounded-[28%] bg-navy" />
                        ))}
                      </span>
                    )}
                    {star && status !== "won" && (
                      <Star
                        className="size-3/4 fill-cream text-navy motion-safe:animate-[twinkle_1.8s_ease-in-out_infinite]"
                        strokeWidth={2.2}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div
            key={levelIndex}
            className="absolute top-0 left-0 size-1/5 p-[1.6%] transition-transform duration-400 ease-soft"
            style={{ transform: `translate(${pose.x * 100}%, ${pose.y * 100}%)` }}
          >
            <div className={cn("size-full", status === "crashed" && "animate-shake", status === "won" && "motion-safe:animate-[rb-jump_800ms_ease-in-out_2]")}>
              <div className="size-full transition-transform duration-300 ease-soft" style={{ transform: `rotate(${pose.angle}deg)` }}>
                <RobotTop className="size-full" />
              </div>
            </div>
          </div>
          {status === "won" && <Confetti />}
        </div>
      </div>

      {/* Dastur */}
      <div className="flex flex-col rounded-card bg-navy p-4 text-cream sm:p-8 lg:rounded-panel lg:pl-18">
        {levelTabs("hidden lg:flex")}

        <div className="grid grid-cols-3 lg:mt-5 gap-2 sm:gap-3">
          {commands.map((command) => {
            const Icon = icons[command];
            return (
              <button
                key={command}
                type="button"
                disabled={running || status === "won" || program.length >= MAX_PROGRAM}
                onClick={() => add(command)}
                aria-label={`${t.commands[command]}: ${t.commandHelp[command]}`}
                className="flex min-h-16 flex-col items-center justify-center gap-1 rounded-chip bg-yellow px-1 py-2 lg:min-h-19 lg:rounded-card lg:py-3 font-display text-lg leading-none font-semibold text-navy shadow-[0_5px_0_rgb(255_217_138/0.4)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1 disabled:bg-navy-soft disabled:text-cream/75 disabled:shadow-none"
              >
                <Icon aria-hidden="true" className="size-7" strokeWidth={3} />
                {t.commands[command]}
              </button>
            );
          })}
        </div>

        <p className="font-display text-xl font-semibold max-lg:sr-only lg:mt-6">{t.program}</p>
        <div className="mt-3.5 min-h-17 grow rounded-chip bg-navy-soft p-3 lg:mt-2 lg:min-h-32 lg:rounded-card">
          {program.length === 0 ? (
            <p className="leading-snug text-cream/90 lg:p-2">{t.empty}</p>
          ) : (
            <ol className="flex flex-wrap gap-2">
              {program.map(({ id, command }, i) => {
                const Icon = icons[command];
                const error = status === "crashed" && i === active;
                const current = running && i === active;
                return (
                  <li key={id} className="animate-pop-in">
                    <button
                      type="button"
                      disabled={running || status === "won"}
                      onClick={() => remove(i)}
                      aria-label={`${i + 1}. ${t.commands[command]}, ${t.remove}`}
                      className={cn(
                        "flex min-h-11 items-center gap-1.5 rounded-chip px-3 font-extrabold text-navy transition-transform duration-150",
                        current ? "scale-108 bg-yellow" : error ? "animate-shake bg-yellow ring-4 ring-cream" : "bg-cream",
                      )}
                    >
                      {error ? <TriangleAlert aria-hidden="true" className="size-5" strokeWidth={3} /> : <Icon aria-hidden="true" className="size-5" strokeWidth={3} />}
                      <span className="hidden sm:inline">{t.commands[command]}</span>
                      <X aria-hidden="true" className="size-4 opacity-70" strokeWidth={3} />
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
          {program.length > 0 && status === "edit" && <p className="px-1 pt-2 text-sm text-cream/85">{t.removeHint}</p>}
        </div>

        <div role="status" className={cn("leading-snug max-lg:order-first max-lg:mb-3 max-lg:min-h-12 lg:mt-4 lg:mb-2.5 lg:min-h-13", status === "won" ? "font-display text-2xl font-semibold text-yellow" : "font-bold")}>
          {message}
        </div>

        {status === "won" ? (
          <div className="animate-pop-in">
            <p className="mt-2 mb-5 text-cream/90">{t.winText}</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <CtaLink />
              <button type="button" onClick={() => openLevel(isLast ? 0 : levelIndex + 1)} className={buttonClass("quiet-dark")}>
                {isLast ? t.again : t.next}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-3 max-lg:mt-3">
            <button
              type="button"
              onClick={run}
              disabled={running || program.length === 0}
              className={buttonClass("yellow", "grow sm:grow-0")}
            >
              {status === "crashed" || status === "short" ? (
                <RotateCcw aria-hidden="true" className="size-5" strokeWidth={3} />
              ) : (
                <Play aria-hidden="true" className="size-5 fill-current" />
              )}
              {running ? t.running : status === "crashed" || status === "short" ? t.retry : t.run}
            </button>
            <button
              type="button"
              onClick={() => openLevel(levelIndex)}
              disabled={running || program.length === 0}
              className={buttonClass("quiet-dark", "px-4 sm:px-7")}
            >
              <Trash2 aria-hidden="true" className="size-5" />
              <span className="sr-only sm:not-sr-only">{t.clear}</span>
            </button>
          </div>
        )}
        <p className="mt-5 hidden text-sm text-cream/80 lg:block">{t.keyboard}</p>
      </div>
    </div>
  );
}

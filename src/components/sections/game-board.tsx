"use client";

import { cn } from "cn";
import { ArrowUp, CornerUpLeft, CornerUpRight, Minus, Play, Plus, Repeat, RotateCcw, Star, Trash2, TriangleAlert, Undo2, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { buttonClass } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { CtaLink } from "@/components/ui/cta-link";
import { CodeText } from "@/components/visuals/code";
import { home } from "@/content/home";
import {
  blockNumber,
  compile,
  countBlocks,
  directionOf,
  levels,
  MAX_TIMES,
  MIN_TIMES,
  same,
  SIZE,
  startPose,
  step,
  type Block,
  type Cell,
  type Command,
  type CommandBlock,
  type LoopBlock,
  type Pose,
  type ProgramStep,
} from "@/lib/game";

const t = home.game;
const STEP_MS = 460;
const icons = { F: ArrowUp, L: CornerUpLeft, R: CornerUpRight };
const commands: Command[] = ["F", "L", "R"];

type Status = "edit" | "running" | "won" | "crashed" | "short";
type View = "blocks" | "code";

const cellName = (c: Cell) => t.cell(c.y + 1, c.x + 1);
const pill = "flex min-h-11 items-center justify-center rounded-full font-extrabold whitespace-nowrap transition-transform duration-200 active:scale-95";

export function GameBoard() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [program, setProgram] = useState<Block[]>([]);
  /** Ochiq takrorlash bloki: yangi bloklar uning ichiga tushadi */
  const [openLoop, setOpenLoop] = useState<number | null>(null);
  const [view, setView] = useState<View>("blocks");
  const [status, setStatus] = useState<Status>("edit");
  const [active, setActive] = useState<ProgramStep | null>(null);
  const [pose, setPose] = useState<Pose>(() => startPose(levels[0]!));
  const [trail, setTrail] = useState<Cell[]>([]);
  const [solved, setSolved] = useState<ReadonlySet<number>>(new Set());
  const [winText, setWinText] = useState("");
  const board = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const timer = useRef(0);

  const level = levels[levelIndex]!;
  const running = status === "running";
  const locked = running || status === "won";
  const full = countBlocks(program) >= level.limit;
  const isLast = levelIndex === levels.length - 1;
  const { steps, lines } = compile(program, t.functions);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function reset(index = levelIndex) {
    window.clearTimeout(timer.current);
    setPose(startPose(levels[index]!));
    setTrail([]);
    setStatus("edit");
    setActive(null);
  }

  function openLevel(index: number) {
    setLevelIndex(index);
    setProgram([]);
    setOpenLoop(null);
    reset(index);
  }

  /** Dastur o‘zgarsa, strelka boshlang‘ich joyiga qaytadi. */
  function edit(next: Block[]) {
    if (status !== "edit") reset();
    setProgram(next);
  }

  function add(command: Command) {
    if (locked || full) return;
    nextId.current += 1;
    const block: CommandBlock = { id: nextId.current, kind: "command", command };
    const inLoop = program.some((b) => b.id === openLoop);
    edit(
      inLoop
        ? program.map((b) => (b.kind === "loop" && b.id === openLoop ? { ...b, body: [...b.body, block] } : b))
        : [...program, block],
    );
  }

  function toggleLoop() {
    if (locked || !level.loops) return;
    if (openLoop !== null) {
      setOpenLoop(null);
      return;
    }
    if (full) return;
    nextId.current += 1;
    edit([...program, { id: nextId.current, kind: "loop", times: MIN_TIMES, body: [] }]);
    setOpenLoop(nextId.current);
  }

  function setTimes(id: number, times: number) {
    if (locked) return;
    edit(program.map((b) => (b.kind === "loop" && b.id === id ? { ...b, times } : b)));
  }

  function remove(id: number) {
    if (locked) return;
    if (id === openLoop) setOpenLoop(null);
    edit(
      program
        .filter((b) => b.id !== id)
        .map((b) => (b.kind === "loop" ? { ...b, body: b.body.filter((inner) => inner.id !== id) } : b)),
    );
  }

  function undo() {
    const last = program[program.length - 1];
    if (!last) return;
    const inner = last.kind === "loop" ? last.body[last.body.length - 1] : undefined;
    remove(inner?.id ?? last.id);
  }

  function run() {
    if (running || steps.length === 0) return;
    // Telefonda maydon ekrandan chiqib qolgan bo‘lsa, strelka ko‘rinsin.
    board.current?.scrollIntoView({ block: "nearest" });
    let current = startPose(level);
    setOpenLoop(null);
    setPose(current);
    setTrail([current]);
    setStatus("running");
    setActive(null);

    const tick = (i: number) => {
      const next = steps[i];
      if (!next) {
        setStatus("short");
        setActive(null);
        return;
      }
      setActive(next);
      const result = step(level, current, next.command);
      if (result.crashed) {
        setStatus("crashed");
        return;
      }
      current = result.pose;
      setPose(current);
      setTrail((path) => [...path, result.pose]);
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
    const map: Partial<Record<string, () => void>> = {
      ArrowUp: () => add("F"),
      ArrowLeft: () => add("L"),
      ArrowRight: () => add("R"),
      Backspace: undo,
      KeyF: level.loops ? toggleLoop : undefined,
    };
    const action = map[e.code];
    if (!action) return;
    e.preventDefault();
    action();
  }

  const message =
    status === "crashed" && active
      ? t.crash(blockNumber(program, active.blockId), t.commands[active.command])
      : status === "short"
        ? t.short
        : status === "won"
          ? winText
          : full
            ? level.loops
              ? t.fullLoop
              : t.full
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
            pill,
            "grow gap-1.5 px-3 lg:grow-0 lg:px-5",
            i === levelIndex ? "bg-navy text-cream lg:bg-cream lg:text-navy" : "bg-navy/12 lg:bg-navy-soft",
          )}
        >
          {i + 1}-{t.level}
          {solved.has(i) && <Star aria-hidden="true" className="size-4 fill-yellow text-navy" strokeWidth={2.5} />}
        </button>
      ))}
    </div>
  );

  function chip(block: CommandBlock) {
    const Icon = icons[block.command];
    const here = active?.blockId === block.id;
    const error = status === "crashed" && here;
    return (
      <button
        type="button"
        disabled={locked}
        onClick={() => remove(block.id)}
        aria-label={`${blockNumber(program, block.id)}. ${t.commands[block.command]}, ${t.remove}`}
        className={cn(
          "flex min-h-11 animate-pop-in items-center gap-1.5 rounded-chip px-3 font-extrabold text-navy transition-colors duration-150",
          running && here ? "bg-yellow" : error ? "bg-yellow ring-4 ring-cream" : "bg-cream",
        )}
      >
        {error ? <TriangleAlert aria-hidden="true" className="size-5" strokeWidth={3} /> : <Icon aria-hidden="true" className="size-5" strokeWidth={3} />}
        <span className="hidden sm:inline">{t.commands[block.command]}</span>
        <X aria-hidden="true" className="size-4 opacity-70" strokeWidth={3} />
      </button>
    );
  }

  function loopHeader(block: LoopBlock) {
    const stepper = "grid size-11 place-items-center rounded-full bg-navy text-cream disabled:opacity-40";
    return (
      <div className="flex flex-wrap items-center gap-2 rounded-chip bg-yellow-soft py-1 pr-1 pl-3 font-extrabold text-navy">
        <Repeat aria-hidden="true" className="size-5" strokeWidth={3} />
        <button type="button" className={stepper} aria-label={t.loop.less} disabled={locked || block.times <= MIN_TIMES} onClick={() => setTimes(block.id, block.times - 1)}>
          <Minus aria-hidden="true" className="size-5" strokeWidth={3} />
        </button>
        <span aria-live="polite">
          {block.times} {t.loop.times}
        </span>
        <button type="button" className={stepper} aria-label={t.loop.more} disabled={locked || block.times >= MAX_TIMES} onClick={() => setTimes(block.id, block.times + 1)}>
          <Plus aria-hidden="true" className="size-5" strokeWidth={3} />
        </button>
        <button type="button" className="ml-auto grid size-11 place-items-center" aria-label={`${t.loop.add}, ${t.remove}`} disabled={locked} onClick={() => remove(block.id)}>
          <X aria-hidden="true" className="size-5" strokeWidth={3} />
        </button>
      </div>
    );
  }

  function loop(block: LoopBlock) {
    const open = block.id === openLoop;
    return (
      <div className={cn("animate-pop-in rounded-card border-3 p-2", open ? "border-yellow" : "border-cream/30")}>
        {loopHeader(block)}
        {block.body.length > 0 ? (
          <ol className="flex flex-wrap gap-2 pt-2 pl-4">
            {block.body.map((inner) => (
              <li key={inner.id}>{chip(inner)}</li>
            ))}
          </ol>
        ) : (
          <p className="px-3 pt-2 pb-1 text-cream/90">{t.loop.empty}</p>
        )}
      </div>
    );
  }

  const codeView = (
    <div role="region" aria-label={t.view.code} tabIndex={0} className="overflow-x-auto py-1 font-mono text-[0.875rem] leading-[1.9] md:text-base md:leading-[1.8]">
      {lines.length === 0 ? (
        <p className="px-2 text-cream/80">{t.emptyCode}</p>
      ) : (
        <ol className="w-max min-w-full">
          {lines.map((codeLine, i) => {
            const here = active?.line === i && (running || status === "crashed");
            return (
              <li key={i} aria-current={here ? "step" : undefined} className={cn("flex rounded-lg pr-3 whitespace-pre", here && "bg-yellow text-navy")}>
                <span aria-hidden="true" className={cn("w-8 shrink-0 pr-3 text-right", !here && "text-cream/60")}>
                  {i + 1}
                </span>
                <span>{here ? codeLine.text : <CodeText>{codeLine.text}</CodeText>}</span>
                {here && status === "crashed" && <TriangleAlert aria-hidden="true" className="ml-3 size-5 self-center" strokeWidth={3} />}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );

  const center = (n: number) => n * 20 + 10;

  return (
    <div
      role="group"
      aria-labelledby="oyin-title"
      onKeyDown={onKeyDown}
      className="mt-7 grid gap-3 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-0"
    >
      {levelTabs("flex lg:hidden")}

      {/* Maydon */}
      <div ref={board} className="relative z-10 mx-auto w-full max-w-[min(100%,17.5rem,38svh)] scroll-mt-20 self-start rounded-card bg-yellow p-3 sm:max-w-md sm:p-6 lg:mx-0 lg:my-8 lg:-mr-8 lg:w-auto lg:max-w-none lg:rounded-panel lg:p-7">
        <div
          role="img"
          aria-label={t.boardLabel(cellName(pose), t.directions[directionOf(pose)]!, cellName(level.star), level.blocks.map(cellName).join(", "))}
          className="relative aspect-square"
        >
          <div className="grid size-full grid-cols-5 grid-rows-5">
            {Array.from({ length: SIZE * SIZE }, (_, i) => {
              const cell = { x: i % SIZE, y: Math.floor(i / SIZE) };
              const block = level.blocks.some((b) => same(b, cell));
              return (
                <div key={i} className="p-[4%]">
                  <div className={cn("grid size-full place-items-center rounded-[20%]", block ? "bg-cream" : "bg-navy")}>
                    {block && (
                      <svg viewBox="0 0 40 40" className="size-3/5" stroke="#2D3250" strokeWidth="6" strokeLinecap="round">
                        <path d="M8 8l24 24M32 8L8 32" />
                      </svg>
                    )}
                    {same(level.star, cell) && status !== "won" && (
                      <Star className="size-3/4 fill-yellow-soft text-yellow-soft motion-safe:animate-[twinkle_1.8s_ease-in-out_infinite]" strokeWidth={2} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
            <polyline
              points={trail.map((p) => `${center(p.x)},${center(p.y)}`).join(" ")}
              fill="none"
              stroke="#FFD98A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="0.1 4"
            />
          </svg>
          <div
            key={levelIndex}
            className="absolute top-0 left-0 size-1/5 p-[3.6%] transition-transform duration-400 ease-soft"
            style={{ transform: `translate(${pose.x * 100}%, ${pose.y * 100}%)` }}
          >
            <div className={cn("size-full", status === "crashed" && "animate-shake", status === "won" && "motion-safe:animate-[nudge_500ms_ease-in-out_2]")}>
              <svg viewBox="0 0 100 100" className="size-full transition-transform duration-300 ease-soft" style={{ transform: `rotate(${pose.angle}deg)` }}>
                <path d="M50 8L88 88 50 70 12 88Z" fill="#FFC233" stroke="#FFC233" strokeWidth="10" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          {status === "won" && <Confetti />}
        </div>
      </div>

      {/* Dastur */}
      <div className="flex flex-col rounded-card bg-navy p-4 text-cream sm:p-8 lg:rounded-panel lg:pl-18">
        {levelTabs("hidden lg:flex")}

        {/* Telefonda bajarilish paytida yashirinadi: yonayotgan qator maydon yonida ko‘rinsin */}
        <div className={cn("grid grid-cols-3 gap-2 sm:gap-3 lg:mt-5", locked && "max-lg:hidden")}>
          {commands.map((command) => {
            const Icon = icons[command];
            return (
              <button
                key={command}
                type="button"
                disabled={locked || full}
                onClick={() => add(command)}
                aria-label={`${t.commands[command]}: ${t.commandHelp[command]}`}
                className="flex min-h-16 flex-col items-center justify-center gap-1 rounded-chip bg-yellow px-1 py-2 font-display text-lg leading-none font-semibold text-navy shadow-[0_5px_0_rgb(255_217_138/0.4)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1 disabled:bg-navy-soft disabled:text-cream/75 disabled:shadow-none lg:min-h-19 lg:rounded-card lg:py-3"
              >
                <Icon aria-hidden="true" className="size-7" strokeWidth={3} />
                {t.commands[command]}
              </button>
            );
          })}
          {level.loops && (
            <button
              type="button"
              disabled={locked || (full && openLoop === null)}
              onClick={toggleLoop}
              aria-label={openLoop === null ? `${t.loop.add}: ${t.loop.help}` : t.loop.close}
              className={cn(
                "col-span-3 flex min-h-12 items-center justify-center gap-2.5 rounded-chip font-display text-lg font-semibold transition-colors duration-150 disabled:bg-navy-soft disabled:text-cream/75",
                openLoop === null ? "bg-yellow-soft text-navy" : "bg-cream text-navy",
              )}
            >
              {openLoop === null ? <Repeat aria-hidden="true" className="size-6" strokeWidth={3} /> : <X aria-hidden="true" className="size-6" strokeWidth={3} />}
              {openLoop === null ? t.loop.add : t.loop.close}
            </button>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 lg:mt-6">
          <p className="font-display text-xl font-semibold max-sm:sr-only">{t.program}</p>
          <div role="group" aria-label={t.view.label} className="flex rounded-full bg-navy-soft p-1 max-sm:grow">
            {(["blocks", "code"] as const).map((name) => (
              <button key={name} type="button" aria-pressed={view === name} onClick={() => setView(name)} className={cn(pill, "px-5 max-sm:grow", view === name && "bg-yellow text-navy")}>
                {t.view[name]}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-2 min-h-17 grow rounded-chip bg-navy-soft p-3 lg:min-h-32 lg:rounded-card">
          {view === "code" ? (
            <>
              {/* Kod ko‘rinishida ham ochiq takrorlash sonini o‘zgartirsa bo‘ladi */}
              {program.map((block) => block.kind === "loop" && block.id === openLoop && <div key={block.id}>{loopHeader(block)}</div>)}
              {codeView}
            </>
          ) : program.length === 0 ? (
            <p className="leading-snug text-cream/90 lg:p-2">{t.empty}</p>
          ) : (
            <ol className="flex flex-wrap items-start gap-2">
              {program.map((block) => (
                <li key={block.id} className={cn(block.kind === "loop" && "w-full")}>
                  {block.kind === "loop" ? loop(block) : chip(block)}
                </li>
              ))}
            </ol>
          )}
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
          <div className="flex gap-2 max-lg:mt-3 sm:gap-3">
            <button type="button" onClick={run} disabled={running || steps.length === 0} className={buttonClass("yellow", "grow px-4 sm:grow-0 sm:px-7")}>
              {status === "crashed" || status === "short" ? (
                <RotateCcw aria-hidden="true" className="size-5" strokeWidth={3} />
              ) : (
                <Play aria-hidden="true" className="size-5 fill-current" />
              )}
              {running ? t.running : status === "crashed" || status === "short" ? t.retry : t.run}
            </button>
            <button type="button" onClick={undo} disabled={running || program.length === 0} aria-label={t.undo} className={buttonClass("quiet-dark", "px-4")}>
              <Undo2 aria-hidden="true" className="size-5" strokeWidth={2.75} />
            </button>
            <button type="button" onClick={() => openLevel(levelIndex)} disabled={running || program.length === 0} aria-label={t.clear} className={buttonClass("quiet-dark", "px-4")}>
              <Trash2 aria-hidden="true" className="size-5" strokeWidth={2.5} />
            </button>
          </div>
        )}
        <p className="mt-5 hidden text-sm text-cream/80 lg:block">{t.keyboard}</p>
      </div>
    </div>
  );
}

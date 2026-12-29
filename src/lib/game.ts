export type Command = "F" | "L" | "R";
/** 0 yuqori, 1 o‘ng, 2 past, 3 chap */
export type Direction = 0 | 1 | 2 | 3;
export interface Cell {
  x: number;
  y: number;
}
export interface Level {
  start: Cell;
  dir: Direction;
  star: Cell;
  blocks: Cell[];
  /** Dasturda ruxsat etilgan bloklar soni */
  limit: number;
  /** Takrorlash bloki bormi */
  loops: boolean;
}
export interface Pose extends Cell {
  /** Yig‘ilib boradigan burchak (90 ga karrali), aylanish qisqa yo‘ldan bo‘lsin */
  angle: number;
}

export interface CommandBlock {
  id: number;
  kind: "command";
  command: Command;
}
export interface LoopBlock {
  id: number;
  kind: "loop";
  times: number;
  body: CommandBlock[];
}
export type Block = CommandBlock | LoopBlock;

export const SIZE = 5;
export const MIN_TIMES = 2;
export const MAX_TIMES = 5;

export const levels: Level[] = [
  { start: { x: 0, y: 2 }, dir: 1, star: { x: 3, y: 2 }, blocks: [{ x: 1, y: 1 }, { x: 3, y: 3 }], limit: 14, loops: false },
  { start: { x: 1, y: 4 }, dir: 0, star: { x: 4, y: 1 }, blocks: [{ x: 1, y: 0 }, { x: 2, y: 3 }, { x: 4, y: 3 }], limit: 14, loops: false },
  // Eng qisqa yo‘l 10 qadam, chegara 8 blok: takrorlashsiz yechib bo‘lmaydi.
  { start: { x: 0, y: 4 }, dir: 1, star: { x: 4, y: 0 }, blocks: [{ x: 2, y: 4 }, { x: 0, y: 2 }, { x: 3, y: 2 }], limit: 8, loops: true },
];

const VECTORS: Record<Direction, Cell> = {
  0: { x: 0, y: -1 },
  1: { x: 1, y: 0 },
  2: { x: 0, y: 1 },
  3: { x: -1, y: 0 },
};

export const same = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;

export function startPose(level: Level): Pose {
  return { ...level.start, angle: level.dir * 90 };
}

export function directionOf(pose: Pose): Direction {
  return ((((pose.angle / 90) % 4) + 4) % 4) as Direction;
}

export function step(level: Level, pose: Pose, command: Command): { pose: Pose; crashed: boolean } {
  if (command !== "F") {
    return { pose: { ...pose, angle: pose.angle + (command === "R" ? 90 : -90) }, crashed: false };
  }
  const v = VECTORS[directionOf(pose)];
  const next = { x: pose.x + v.x, y: pose.y + v.y };
  const outside = next.x < 0 || next.y < 0 || next.x >= SIZE || next.y >= SIZE;
  if (outside || level.blocks.some((b) => same(b, next))) return { pose, crashed: true };
  return { pose: { ...pose, ...next }, crashed: false };
}

/** Takrorlash bloki ham, ichidagilar ham sanaladi. */
export function countBlocks(program: Block[]): number {
  return program.reduce((sum, b) => sum + 1 + (b.kind === "loop" ? b.body.length : 0), 0);
}

export interface ProgramStep {
  command: Command;
  blockId: number;
  /** Kod ko‘rinishidagi qator (0 dan) */
  line: number;
}
export interface ProgramLine {
  text: string;
  blockId: number;
}

/** Bloklarni bajariladigan qadamlar va haqiqiy kod qatorlariga aylantiradi. */
export function compile(program: Block[], names: Record<Command, string>): { steps: ProgramStep[]; lines: ProgramLine[] } {
  const steps: ProgramStep[] = [];
  const lines: ProgramLine[] = [];
  for (const block of program) {
    if (block.kind === "command") {
      steps.push({ command: block.command, blockId: block.id, line: lines.length });
      lines.push({ text: `${names[block.command]}();`, blockId: block.id });
      continue;
    }
    lines.push({ text: `for (let i = 0; i < ${block.times}; i++) {`, blockId: block.id });
    const first = lines.length;
    for (const inner of block.body) lines.push({ text: `  ${names[inner.command]}();`, blockId: inner.id });
    lines.push({ text: "}", blockId: block.id });
    for (let i = 0; i < block.times; i++) {
      block.body.forEach((inner, k) => steps.push({ command: inner.command, blockId: inner.id, line: first + k }));
    }
  }
  return { steps, lines };
}

/** Bloklarning ekrandagi tartib raqami: xato xabari uchun. */
export function blockNumber(program: Block[], id: number): number {
  let n = 0;
  for (const block of program) {
    n += 1;
    if (block.id === id) return n;
    if (block.kind === "loop") {
      for (const inner of block.body) {
        n += 1;
        if (inner.id === id) return n;
      }
    }
  }
  return 0;
}

/** Eng qisqa yechim (BFS). Darajalar yechilishini tekshirish uchun. */
export function solve(level: Level): Command[] | null {
  const queue: { pose: Pose; path: Command[] }[] = [{ pose: startPose(level), path: [] }];
  const seen = new Set<string>();
  for (let item = queue.shift(); item; item = queue.shift()) {
    if (same(item.pose, level.star)) return item.path;
    const key = `${item.pose.x},${item.pose.y},${directionOf(item.pose)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    for (const command of ["F", "L", "R"] as const) {
      const result = step(level, item.pose, command);
      if (!result.crashed) queue.push({ pose: result.pose, path: [...item.path, command] });
    }
  }
  return null;
}

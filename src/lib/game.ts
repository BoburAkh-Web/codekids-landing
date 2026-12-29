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
}
export interface Pose extends Cell {
  /** Yig‘ilib boradigan burchak (90 ga karrali), aylanish qisqa yo‘ldan bo‘lsin */
  angle: number;
}

export const SIZE = 5;
export const MAX_PROGRAM = 14;

export const levels: Level[] = [
  { start: { x: 0, y: 2 }, dir: 1, star: { x: 3, y: 2 }, blocks: [{ x: 1, y: 1 }, { x: 3, y: 3 }] },
  { start: { x: 1, y: 4 }, dir: 0, star: { x: 4, y: 1 }, blocks: [{ x: 1, y: 0 }, { x: 2, y: 3 }, { x: 4, y: 3 }] },
  { start: { x: 0, y: 4 }, dir: 1, star: { x: 4, y: 0 }, blocks: [{ x: 2, y: 4 }, { x: 0, y: 2 }, { x: 3, y: 2 }] },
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

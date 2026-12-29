/** Sahna 100x100 birlikda chizilgan. SVG, 3D va bosiladigan maydonlar shu o‘lchamlardan foydalanadi. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const boxes = {
  editor: { x: 10, y: 38, w: 80, h: 37 },
  browser: { x: 47, y: 5, w: 48, h: 29 },
  command: { x: 66, y: 79, w: 23, h: 9 },
  reply: { x: 9, y: 82, w: 50, h: 11 },
  net: { x: 14, y: 6, w: 31, h: 29 },
} satisfies Record<string, Box>;

/** Kod matni: harf o‘lchami, chap chet, birinchi qator va qator oralig‘i */
export const codeType = { size: 4.3, x: 14.5, y: 55, line: 7 };
/** JetBrains Mono harf eni, harf o‘lchamiga nisbatan */
export const MONO = 0.6;

export interface NetNode {
  x: number;
  y: number;
  layer: 0 | 1 | 2;
}
export const nodes: NetNode[] = [
  { x: 18, y: 17, layer: 0 },
  { x: 16, y: 28, layer: 0 },
  { x: 29, y: 9, layer: 1 },
  { x: 29, y: 20, layer: 1 },
  { x: 29, y: 31, layer: 1 },
  { x: 41, y: 14, layer: 2 },
  { x: 41, y: 26, layer: 2 },
];
export const edges = nodes.flatMap((from) =>
  nodes.filter((to) => to.layer === from.layer + 1).map((to) => ({ from, to })),
);

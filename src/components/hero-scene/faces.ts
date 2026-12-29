import { CanvasTexture, SRGBColorSpace } from "three";
import { heroSteps, typedLines, type HeroFrame } from "@/lib/hero-timeline";
import { highlight, tokenColor } from "@/lib/highlight";
import { boxes, codeType, MONO, type Box } from "./layout";

const NAVY = "#2D3250";
const SOFT = "#383E63";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";
const LIGHT = "#FFD98A";

type Ctx = CanvasRenderingContext2D;

/** Oyna yuzasi: canvas’ga sahna birligida chiziladi va tekstura bo‘ladi. */
export class Face {
  readonly texture: CanvasTexture;
  private readonly ctx: Ctx | null;
  private key = "";

  constructor(
    private readonly box: Box,
    width: number,
  ) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = Math.round((width * box.h) / box.w);
    this.ctx = canvas.getContext("2d");
    this.texture = new CanvasTexture(canvas);
    this.texture.colorSpace = SRGBColorSpace;
    this.texture.anisotropy = 4;
  }

  /** Faqat `key` o‘zgarganda qayta chizadi. */
  draw(key: string, paint: (ctx: Ctx) => void) {
    if (key === this.key || !this.ctx) return;
    this.key = key;
    const { ctx, box } = this;
    const scale = ctx.canvas.width / box.w;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.setTransform(scale, 0, 0, scale, -box.x * scale, -box.y * scale);
    paint(ctx);
    this.texture.needsUpdate = true;
  }
}

/** next/font nomlarini CSS o‘zgaruvchidan oladi. */
export function readFonts() {
  const style = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    mono: get("--font-jetbrains", "monospace"),
    display: get("--font-fredoka", "sans-serif"),
    sans: get("--font-nunito", "sans-serif"),
  };
}
export type Fonts = ReturnType<typeof readFonts>;

export function loadFonts(fonts: Fonts): Promise<unknown> {
  return Promise.all([
    document.fonts.load(`500 20px ${fonts.mono}`),
    document.fonts.load(`600 20px ${fonts.display}`),
    document.fonts.load(`800 20px ${fonts.sans}`),
  ]);
}

function dots(ctx: Ctx, x: number, y: number) {
  [YELLOW, LIGHT, CREAM].forEach((color, i) => {
    ctx.beginPath();
    ctx.arc(x + i * 3.4, y, 1.1, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    if (color === CREAM) {
      ctx.strokeStyle = NAVY;
      ctx.lineWidth = 0.3;
      ctx.stroke();
    }
  });
}

export function paintEditor(ctx: Ctx, frame: HeroFrame, fonts: Fonts) {
  const b = boxes.editor;
  ctx.fillStyle = SOFT;
  ctx.fillRect(b.x + 1, b.y + 8.7, b.w - 2, 0.7);
  dots(ctx, b.x + 5, b.y + 4.6);
  ctx.fillStyle = CREAM;
  ctx.font = `500 3.4px ${fonts.mono}`;
  ctx.fillText(heroSteps[frame.step]!.file, b.x + 17, b.y + 5.8);

  const lines = typedLines(frame);
  const advance = codeType.size * MONO;
  ctx.font = `500 ${codeType.size}px ${fonts.mono}`;
  lines.forEach((line, i) => {
    let column = 0;
    for (const token of highlight(line)) {
      ctx.fillStyle = tokenColor[token.kind];
      ctx.fillText(token.text, codeType.x + column * advance, codeType.y + i * codeType.line);
      column += token.text.length;
    }
  });
  const last = lines[lines.length - 1] ?? "";
  ctx.fillStyle = YELLOW;
  ctx.fillRect(codeType.x + last.length * advance + 0.4, codeType.y + (lines.length - 1) * codeType.line - 3.7, 0.8, 4.8);
}

export function paintBrowser(ctx: Ctx, title: string, text: string, fonts: Fonts) {
  const b = boxes.browser;
  dots(ctx, b.x + 5, b.y + 4.8);
  ctx.fillStyle = "rgba(45,50,80,0.14)";
  ctx.beginPath();
  ctx.roundRect(b.x + 16, b.y + 2.6, b.w - 20, 4.4, 2.2);
  ctx.fill();
  ctx.fillStyle = NAVY;
  ctx.font = `600 8.4px ${fonts.display}`;
  ctx.fillText(title, b.x + 5, b.y + 17.5);
  ctx.font = `700 3.7px ${fonts.sans}`;
  ctx.fillText(text, b.x + 5, b.y + 24);
}

export function paintReply(ctx: Ctx, text: string, fonts: Fonts) {
  const r = boxes.reply;
  ctx.fillStyle = NAVY;
  if (!text) {
    [8, 12.5, 17].forEach((x) => {
      ctx.beginPath();
      ctx.arc(r.x + x, r.y + 5.6, 1.3, 0, Math.PI * 2);
      ctx.fill();
    });
    return;
  }
  ctx.font = `800 4.6px ${fonts.sans}`;
  ctx.fillText(text, r.x + 5.5, r.y + 7.2);
}

export function paintCommand(ctx: Ctx, text: string, fonts: Fonts) {
  const c = boxes.command;
  ctx.fillStyle = CREAM;
  ctx.font = `500 3.8px ${fonts.mono}`;
  ctx.textAlign = "center";
  ctx.fillText(text, c.x + c.w / 2, c.y + 5.9);
}

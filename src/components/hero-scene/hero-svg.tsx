import { cn } from "cn";
import { memo, type CSSProperties } from "react";
import { SvgCode } from "@/components/visuals/code";
import { home } from "@/content/home";
import { heroSteps, typedLines, type HeroFrame } from "@/lib/hero-timeline";
import { boxes, codeType, edges, MONO, nodes } from "./layout";

const NAVY = "#2D3250";
const SOFT = "#383E63";
const CREAM = "#FFF7EC";
const YELLOW = "#FFC233";
const LIGHT = "#FFD98A";

const t = home.hero.scene;
const fly = (x: number, y: number, r: number, delay: number) =>
  ({ "--fx": `${x}px`, "--fy": `${y}px`, "--fr": `${r}deg`, "--fd": `${delay}ms` }) as CSSProperties;

function Dots({ x, y }: { x: number; y: number }) {
  return (
    <>
      <circle cx={x} cy={y} r="1.1" fill={YELLOW} />
      <circle cx={x + 3.4} cy={y} r="1.1" fill={LIGHT} />
      <circle cx={x + 6.8} cy={y} r="1.1" fill={CREAM} stroke={NAVY} strokeWidth="0.3" />
    </>
  );
}

function Editor({ frame }: { frame: HeroFrame }) {
  const b = boxes.editor;
  const lines = typedLines(frame);
  const last = lines[lines.length - 1] ?? "";
  return (
    <>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="5" fill={NAVY} />
      <path d={`M${b.x} ${b.y + 9}h${b.w}`} stroke={SOFT} strokeWidth="0.7" />
      <Dots x={b.x + 5} y={b.y + 4.6} />
      <text x={b.x + 17} y={b.y + 5.8} fontSize="3.4" fill={CREAM} className="font-mono">
        {heroSteps[frame.step]!.file}
      </text>
      {lines.map((line, i) => (
        <SvgCode key={i} x={codeType.x} y={codeType.y + i * codeType.line} size={codeType.size} line={line} />
      ))}
      <rect
        x={codeType.x + last.length * MONO * codeType.size + 0.4}
        y={codeType.y + (lines.length - 1) * codeType.line - 3.7}
        width="0.8"
        height="4.8"
        fill={YELLOW}
      />
    </>
  );
}

const Browser = memo(function Browser({ title, text, flipped }: { title: boolean; text: boolean; flipped: boolean }) {
  const b = boxes.browser;
  return (
    <>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="4.5" fill={flipped ? LIGHT : CREAM} stroke={NAVY} strokeWidth="1.2" />
      <Dots x={b.x + 5} y={b.y + 4.8} />
      <rect x={b.x + 16} y={b.y + 2.6} width={b.w - 20} height="4.4" rx="2.2" fill={NAVY} opacity="0.14" />
      <text x={b.x + 5} y={b.y + 17.5} fontSize="8.4" fontWeight="600" fill={NAVY} className="font-display hero-result" data-on={title}>
        {t.page.title}
      </text>
      <text x={b.x + 5} y={b.y + 24} fontSize="3.7" fontWeight="700" fill={NAVY} className="font-sans hero-result" data-on={text}>
        {t.page.text}
      </text>
    </>
  );
});

const Chat = memo(function Chat({ command, reply, text }: { command: boolean; reply: boolean; text: string }) {
  const c = boxes.command;
  const r = boxes.reply;
  return (
    <>
      <g className="hero-result" data-on={command}>
        <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="4" fill={NAVY} stroke={CREAM} strokeWidth="0.8" />
        <text x={c.x + c.w / 2} y={c.y + 5.9} textAnchor="middle" fontSize="3.8" fill={CREAM} className="font-mono">
          {t.command}
        </text>
      </g>
      <path
        d={`M${r.x + 4.5} ${r.y}h${r.w - 9}a4.5 4.5 0 0 1 4.5 4.5v2a4.5 4.5 0 0 1 -4.5 4.5h${-(r.w - 9)}l-6 3.2 1.5 -5v-4.7a4.5 4.5 0 0 1 4.5 -4.5Z`}
        fill={CREAM}
        stroke={NAVY}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <g className="hero-result hero-wait" data-on={!reply} fill={NAVY}>
        <circle cx={r.x + 8} cy={r.y + 5.6} r="1.3" />
        <circle cx={r.x + 12.5} cy={r.y + 5.6} r="1.3" />
        <circle cx={r.x + 17} cy={r.y + 5.6} r="1.3" />
      </g>
      <text x={r.x + 5.5} y={r.y + 7.2} fontSize="4.6" fontWeight="800" fill={NAVY} className="font-sans hero-result" data-on={reply}>
        {text}
      </text>
    </>
  );
});

const Net = memo(function Net({ run }: { run: number }) {
  return (
    <>
      <g stroke={NAVY} strokeWidth="0.9">
        {edges.map(({ from, to }, i) => (
          <path key={i} d={`M${from.x} ${from.y}L${to.x} ${to.y}`} />
        ))}
      </g>
      {run > 0 &&
        edges.map(({ from, to }, i) => (
          <circle
            key={`${run}-${i}`}
            cx={from.x}
            cy={from.y}
            r="1.3"
            fill={CREAM}
            stroke={NAVY}
            strokeWidth="0.6"
            className="hero-signal"
            style={
              { "--sx": `${to.x - from.x}px`, "--sy": `${to.y - from.y}px`, animationDelay: `${from.layer * 650}ms` } as CSSProperties
            }
          />
        ))}
      {nodes.map((n) => (
        <g key={`${n.x}-${n.y}`}>
          <circle cx={n.x} cy={n.y} r="3" fill={NAVY} />
          {run > 0 && (
            <circle
              key={run}
              cx={n.x}
              cy={n.y}
              r="1.7"
              fill={CREAM}
              className="hero-node"
              style={{ animationDelay: `${n.layer * 650}ms` }}
            />
          )}
        </g>
      ))}
    </>
  );
});

interface Props {
  frame: HeroFrame;
  flipped: boolean;
  reply: string;
  run: number;
  className?: string;
}

export function HeroSvg({ frame, flipped, reply, run, className }: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={cn("assemble overflow-visible", className)}>
      <g className="fly" style={fly(-46, -26, -60, 160)}>
        <Net run={run} />
      </g>
      <g className="fly" style={fly(0, 44, 8, 0)}>
        <Editor frame={frame} />
      </g>
      <g className="fly" style={fly(46, -34, 30, 240)}>
        <Browser title={frame.title} text={frame.text} flipped={flipped} />
      </g>
      <g className="fly" style={fly(-40, 40, -24, 320)}>
        <Chat command={frame.command} reply={frame.reply} text={reply} />
      </g>
    </svg>
  );
}

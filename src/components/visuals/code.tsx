import { cn } from "cn";
import type { ReactNode } from "react";
import { highlight, tokenColor, type TokenKind } from "@/lib/highlight";

const tone: Record<TokenKind, string> = {
  text: "",
  key: "text-yellow",
  string: "text-yellow-soft",
  call: "text-yellow",
  note: "text-cream/75",
};

/** To‘q fondagi bitta kod qatori */
export function CodeText({ children }: { children: string }) {
  return highlight(children).map((token, i) =>
    tone[token.kind] ? (
      <span key={i} className={tone[token.kind]}>
        {token.text}
      </span>
    ) : (
      token.text
    ),
  );
}

/** `still`: bezak sifatidagi kod, klaviatura unga to‘xtamaydi */
export function Code({ code, className, still }: { code: string; className?: string; still?: boolean }) {
  return (
    <pre className={cn("overflow-x-auto font-mono text-[0.875rem] leading-[1.75] md:text-[0.9375rem]", className)} tabIndex={still ? undefined : 0}>
      <code>
        {code.split("\n").map((line, i) => (
          <span key={i} className="block min-h-[1.75em]">
            <CodeText>{line}</CodeText>
          </span>
        ))}
      </code>
    </pre>
  );
}

export function WindowDots({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex gap-1.5", className)}>
      <i className="size-2.5 rounded-full bg-yellow" />
      <i className="size-2.5 rounded-full bg-yellow-soft" />
      <i className="size-2.5 rounded-full bg-cream" />
    </span>
  );
}

export function CodeWindow({ file, className, children }: { file: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("overflow-hidden rounded-card bg-navy-soft text-cream", className)}>
      <div className="flex min-h-12 items-center gap-4 border-b-2 border-cream/12 px-5">
        <WindowDots />
        <span className="font-mono text-sm">{file}</span>
      </div>
      {children}
    </div>
  );
}

/** SVG ichidagi kod qatori. `size` SVG birligida. */
export function SvgCode({ x, y, size, line, dark = true }: { x: number; y: number; size: number; line: string; dark?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight="500" className="font-mono" style={{ whiteSpace: "pre" }} fill={dark ? tokenColor.text : "#2D3250"}>
      {dark
        ? highlight(line).map((token, i) => (
            <tspan key={i} fill={tokenColor[token.kind]}>
              {token.text}
            </tspan>
          ))
        : line}
    </text>
  );
}

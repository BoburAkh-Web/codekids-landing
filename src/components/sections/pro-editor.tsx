"use client";

import { Check } from "lucide-react";
import { Tabs } from "radix-ui";
import { Code, WindowDots } from "@/components/visuals/code";
import { proEditor as t } from "@/content/tracks";

/** Har fayl uchun natija: bot suhbati, sahifa yoki terminal javobi */
function Output({ file, lines }: { file: string; lines: string[] }) {
  if (file === "bot.js") {
    return (
      <div className="flex flex-col gap-2 font-bold">
        <p className="self-end rounded-chip rounded-br-sm bg-yellow px-4 py-2 font-mono text-sm">{lines[0]}</p>
        <p className="self-start rounded-chip rounded-bl-sm bg-navy px-4 py-2 text-cream">{lines[1]}</p>
      </div>
    );
  }
  if (file === "index.html") {
    return (
      <div>
        <p className="font-display text-2xl font-semibold">{lines[0]}</p>
        <p className="mt-2 flex flex-wrap gap-x-5 font-bold">
          {lines.slice(1).map((line) => (
            <span key={line} className="underline underline-offset-4">
              {line}
            </span>
          ))}
        </p>
      </div>
    );
  }
  return (
    <p className="flex items-center gap-2.5 font-bold">
      <Check aria-hidden="true" className="size-6" strokeWidth={3.5} />
      {lines[0]}
    </p>
  );
}

/** /pro sahifasining birinchi ekrani: kod va uning natijasi */
export function ProEditor() {
  return (
    <Tabs.Root defaultValue={t.tabs[0]!.file} className="min-w-0 overflow-hidden rounded-panel bg-navy-soft">
      <div className="flex items-center gap-2 border-b-2 border-cream/12 pl-5">
        <WindowDots className="max-sm:hidden" />
        <Tabs.List aria-label={t.label} className="flex sm:ml-3">
          {t.tabs.map(({ file }) => (
            <Tabs.Trigger
              key={file}
              value={file}
              className="min-h-14 border-b-3 border-transparent px-3 font-mono text-sm text-cream/85 transition-colors duration-150 data-[state=active]:border-yellow data-[state=active]:text-yellow sm:px-4"
            >
              {file}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>
      {t.tabs.map(({ file, code, output }) => (
        <Tabs.Content key={file} value={file} forceMount className="nojs-show data-[state=inactive]:hidden">
          <Code code={code} className="min-h-68 px-4 py-5 md:px-7" />
          <div className="min-h-38 bg-cream px-5 py-4 text-navy md:px-7">
            <p className="mb-2 text-sm font-extrabold">{t.result}</p>
            <Output file={file} lines={output} />
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}

import { TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { CodeWindow, Code } from "@/components/visuals/code";
import { ui } from "@/content/ui";

export const metadata: Metadata = { title: ui.notFound.metaTitle };

export default function NotFound() {
  const t = ui.notFound;
  return (
    <main id="asosiy" className="relative overflow-hidden bg-navy pt-28 pb-16 text-cream lg:pt-36">
      <div className="shell grid min-h-[60svh] items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-hero">{t.title}</h1>
          <p className="mt-6 max-w-lg text-lg text-cream/90">{t.text}</p>
          <Link href="/" className={buttonClass("yellow", "mt-8")}>
            {t.home}
          </Link>
        </div>
        <CodeWindow file={t.file} className="w-full max-w-xl lg:justify-self-end">
          <Code code={t.code} still className="px-5 py-6 md:px-7" />
          <p className="flex items-center gap-3 bg-yellow px-5 py-4 font-mono text-sm font-bold text-navy md:px-7">
            <TriangleAlert aria-hidden="true" className="size-5 shrink-0" strokeWidth={2.75} />
            {t.error}
          </p>
        </CodeWindow>
      </div>
    </main>
  );
}

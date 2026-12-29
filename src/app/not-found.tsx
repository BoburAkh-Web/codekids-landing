import type { Metadata } from "next";
import Link from "next/link";
import { RobotSvg } from "@/components/robot/robot-svg";
import { buttonClass } from "@/components/ui/button";
import { ui } from "@/content/ui";

export const metadata: Metadata = { title: ui.notFound.metaTitle };

export default function NotFound() {
  const t = ui.notFound;
  return (
    <main id="asosiy" className="relative overflow-hidden bg-navy pt-28 pb-16 text-cream lg:pt-36">
      <div className="shell grid min-h-[60svh] items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="order-last lg:order-none">
          <h1 className="text-hero">{t.title}</h1>
          <p className="mt-6 max-w-lg text-lg text-cream/90">{t.text}</p>
          <Link href="/" className={buttonClass("yellow", "mt-8")}>
            {t.home}
          </Link>
        </div>
        <div className="relative mx-auto w-full max-w-64 lg:max-w-md">
          <div className="rounded-full bg-yellow p-[18%]">
            <div className="origin-bottom motion-safe:animate-[drift_5s_ease-in-out_infinite]">
              <RobotSvg assemble mood="lost" className="block w-full" />
            </div>
          </div>
          <p aria-hidden="true" className="absolute -top-2 right-0 rotate-12 rounded-chip border-4 border-navy bg-cream px-5 py-1 font-display text-5xl font-semibold text-navy lg:text-7xl">
            404
          </p>
        </div>
      </div>
    </main>
  );
}

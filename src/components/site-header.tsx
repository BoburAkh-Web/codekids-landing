"use client";

import { cn } from "cn";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { Dialog, DialogClose, DialogFullscreen, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Logo } from "@/components/ui/logo";
import { trackIds, trackList } from "@/content/tracks";
import { ui } from "@/content/ui";

const formPages = new Set(["/", ...trackIds.map((id) => `/${id}`)]);

export function SiteHeader({ nav }: { nav: { label: string; href: string }[] }) {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const formHref = formPages.has(pathname) ? "#yozilish" : "/#yozilish";

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 text-cream">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 h-17 rounded-b-card bg-navy shadow-[0_3px_0_var(--color-navy-soft)] transition-[transform,opacity] duration-250 ease-soft",
          compact ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0",
        )}
      />
      <div
        className={cn(
          "shell relative flex h-20 items-center justify-between gap-6 transition-transform duration-250 ease-soft",
          compact && "-translate-y-1.5",
        )}
      >
        <Link
          href="/"
          prefetch={false}
          aria-label={ui.homeLabel}
          className={cn("flex min-h-11 origin-left items-center rounded-chip transition-transform duration-250 ease-soft", compact && "scale-90")}
        >
          <Logo />
        </Link>

        <nav aria-label={ui.navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="group relative flex min-h-11 items-center rounded-full px-4 font-bold whitespace-nowrap"
                >
                  {item.label}
                  <span className="absolute inset-x-4 bottom-1.5 h-1 origin-left scale-x-0 rounded-full bg-yellow transition-transform duration-200 ease-soft group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={formHref}
          className={cn(buttonClass("yellow"), "hidden min-h-12 px-6 shadow-none lg:inline-flex", compact && "scale-95")}
        >
          {ui.cta}
        </a>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            aria-label={ui.menu.open}
            className="grid size-12 place-items-center rounded-chip bg-navy-soft lg:hidden"
          >
            <Menu aria-hidden="true" className="size-7" strokeWidth={2.75} />
          </DialogTrigger>
          <DialogFullscreen className="flex flex-col">
            <div className="shell flex h-20 shrink-0 items-center justify-between">
              <DialogTitle className="font-display text-2xl">{ui.menu.title}</DialogTitle>
              <DialogClose aria-label={ui.menu.close} className="grid size-12 place-items-center rounded-chip bg-navy text-cream">
                <X aria-hidden="true" className="size-7" strokeWidth={2.75} />
              </DialogClose>
            </div>
            <nav aria-label={ui.navLabel} className="shell flex grow flex-col justify-between gap-8 pt-4 pb-8">
              <ul>
                {nav.map((item, i) => (
                  <li key={item.href} className="animate-pop-in" style={{ animationDelay: `${60 + i * 50}ms` }}>
                    <Link
                      href={item.href}
                  prefetch={false}
                      onClick={() => setOpen(false)}
                      className="flex min-h-16 items-center font-display text-[2.25rem] leading-tight font-semibold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div>
                <ul aria-label={ui.footer.tracks} className="mb-6 flex flex-wrap gap-2">
                  {trackList.map((track) => (
                    <li key={track.id}>
                      <Link
                        href={`/${track.id}`}
                        prefetch={false}
                        onClick={() => setOpen(false)}
                        className="flex min-h-12 items-center rounded-full bg-navy/12 px-5 text-lg font-extrabold"
                      >
                        {track.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <a href={formHref} onClick={() => setOpen(false)} className={buttonClass("navy", "w-full")}>
                  {ui.cta}
                </a>
              </div>
            </nav>
          </DialogFullscreen>
        </Dialog>
      </div>
    </header>
  );
}

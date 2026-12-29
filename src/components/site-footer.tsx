import { Send } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { instagramUrl, site, telegramUrl } from "@/config/site";
import { trackList } from "@/content/tracks";
import { ui } from "@/content/ui";

const link = "inline-flex min-h-11 min-w-11 items-center gap-2 font-bold underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer className="relative bg-navy pt-14 pb-28 text-cream lg:pb-14">
      <div className="shell grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-cream/85">{ui.footer.text}</p>
          {site.partnerName && (
            <p className="mt-3 text-cream/85">
              {ui.partner}: {site.partnerName}
            </p>
          )}
        </div>
        <nav aria-label={ui.footer.tracks}>
          <p className="font-display text-xl font-semibold">{ui.footer.tracks}</p>
          <ul className="mt-2">
            {trackList.map((track) => (
              <li key={track.id}>
                <Link href={`/${track.id}`} className={link}>
                  {track.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-xl font-semibold">{ui.footer.contact}</p>
          <address className="mt-2 not-italic">
            <p className="py-2">
              {site.area}
              {site.address && <span className="block">{site.address}</span>}
            </p>
            <ul>
              {telegramUrl && (
                <li>
                  <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className={link}>
                    <Send aria-hidden="true" className="size-5" /> @{site.telegram}
                  </a>
                </li>
              )}
              {instagramUrl && (
                <li>
                  <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>
                    Instagram: @{site.instagram}
                  </a>
                </li>
              )}
              {site.showPhone && site.phone && (
                <li>
                  <a href={`tel:${site.phone}`} className={link}>
                    {site.phone}
                  </a>
                </li>
              )}
              <li>
                <Link href="/maxfiylik" className={link}>
                  {ui.footer.privacy}
                </Link>
              </li>
            </ul>
          </address>
        </div>
      </div>
    </footer>
  );
}

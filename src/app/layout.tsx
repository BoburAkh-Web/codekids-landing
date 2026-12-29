import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito_Sans } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { ui } from "@/content/ui";
import "./globals.css";

// `subsets` faqat nimani oldindan yuklashni belgilaydi. latin-ext fayllari ham CSS’da bor:
// matnda shunday harf uchrasa, brauzer ularni o‘zi yuklab oladi.
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["600"] });
const nunito = Nunito_Sans({ variable: "--font-nunito", subsets: ["latin"], weight: ["400", "700", "800"] });
// JetBrains Mono, faqat kod uchun. Fayl lotin harflari, raqam va kod belgilarigacha qisqartirilgan (32 KB o‘rniga 9 KB).
// Kod namunalariga boshqa alifbo qo‘shilsa, faylni JetBrainsMono-Medium.ttf dan qayta tayyorlash kerak.
const jetbrains = localFont({
  src: "../assets/JetBrainsMono-code.woff2",
  variable: "--font-jetbrains",
  weight: "400 800",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: home.meta.title, template: `%s | ${site.name}` },
  description: home.meta.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#2D3250" };

/** JavaScript o‘chiq bo‘lsa, yopiq bloklar va scroll sahnasi oddiy matnga aylanadi. */
const noScriptCss = `
.nojs-show{display:block!important;position:static!important;width:auto!important;height:auto!important;margin:0!important;overflow:visible!important;clip-path:none!important;white-space:normal!important}
.nojs-auto{height:auto!important;position:static!important;display:block!important}
.art *{animation:none!important}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const nav = ui.nav.filter((item) => site.showPrice || item.href !== "/#narx");
  return (
    <html lang="uz" data-scroll-behavior="smooth" className={`${fredoka.variable} ${nunito.variable} ${jetbrains.variable}`}>
      <body className="overflow-x-clip">
        <noscript>
          <style>{noScriptCss}</style>
        </noscript>
        <a
          href="#asosiy"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-yellow px-6 py-3 font-extrabold text-navy focus:translate-y-0"
        >
          {ui.skip}
        </a>
        <SiteHeader nav={nav} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { instagramUrl, site, telegramUrl } from "@/config/site";
import type { Track } from "@/content/tracks";
import { ui } from "@/content/ui";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: ui.og.alt }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "uz_UZ", siteName: site.name, url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const orgId = `${site.url}/#markaz`;

export function organizationJsonLd() {
  const sameAs = [telegramUrl, instagramUrl].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": orgId,
    name: site.name,
    url: site.url,
    logo: `${site.url}/apple-icon.png`,
    description: ui.footer.text,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Toshkent",
      addressCountry: "UZ",
      ...(site.address && { streetAddress: site.address }),
    },
    ...(sameAs.length > 0 && { sameAs }),
    ...(site.showPhone && site.phone && { telephone: site.phone }),
    ...(site.founderName && { founder: { "@type": "Person", name: site.founderName } }),
  };
}

export function courseJsonLd(track: Track) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${track.name} (${site.name})`,
    description: track.page.description,
    url: `${site.url}/${track.id}`,
    inLanguage: "uz",
    timeRequired: `P${track.months.length}M`,
    provider: { "@type": "EducationalOrganization", "@id": orgId, name: site.name, url: site.url },
    ...(site.showAges && { typicalAgeRange: `${track.ages[0]}-${track.ages[1]}` }),
    ...(site.showPrice && {
      offers: { "@type": "Offer", category: "Subscription", price: site.priceMonthly, priceCurrency: "UZS" },
    }),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: site.address || site.area,
      // Haftasiga 3 ta 1 soatlik dars
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "Weekly",
        duration: "PT3H",
        repeatCount: Math.round((track.months.length * 52) / 12),
      },
    },
  };
}

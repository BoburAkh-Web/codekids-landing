import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { trackIds } from "@/content/tracks";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...trackIds.map((id) => ({ url: `${site.url}/${id}`, priority: 0.8 })),
    { url: `${site.url}/maxfiylik`, priority: 0.2 },
  ];
}

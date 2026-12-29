import type { Metadata } from "next";
import { TrackPage } from "@/components/sections/track-page";
import { tracks } from "@/content/tracks";
import { pageMetadata } from "@/lib/seo";

const { title, description } = tracks.junior.page;

export const metadata: Metadata = pageMetadata("/junior", title, description);

export default function Page() {
  return <TrackPage id="junior" />;
}

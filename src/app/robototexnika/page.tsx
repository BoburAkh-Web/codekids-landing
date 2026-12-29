import type { Metadata } from "next";
import { TrackPage } from "@/components/sections/track-page";
import { tracks } from "@/content/tracks";
import { pageMetadata } from "@/lib/seo";

const { title, description } = tracks.robototexnika.page;

export const metadata: Metadata = pageMetadata("/robototexnika", title, description);

export default function Page() {
  return <TrackPage id="robototexnika" />;
}

import type { Metadata } from "next";
import { TrackPage } from "@/components/sections/track-page";
import { tracks } from "@/content/tracks";
import { pageMetadata } from "@/lib/seo";

const { title, description } = tracks.pro.page;

export const metadata: Metadata = pageMetadata("/pro", title, description);

export default function Page() {
  return <TrackPage id="pro" />;
}

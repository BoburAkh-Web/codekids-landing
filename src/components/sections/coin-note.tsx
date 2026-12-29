import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CoinFace } from "@/components/visuals/coin";
import { coins } from "@/config/coins";
import { coinText } from "@/content/coins";
import type { TrackId } from "@/content/tracks";

/** Yo‘nalish sahifasidagi bir qatorli eslatma */
export function CoinNote({ id }: { id: TrackId }) {
  if (!coins.enabled) return null;
  const note = coinText.notes[id];
  return (
    <div className="mt-6 flex items-center gap-4 text-lg">
      <CoinFace className="size-12 shrink-0 self-start lg:self-center" />
      <div className="lg:flex lg:flex-wrap lg:items-center lg:gap-x-5">
        <p>{note.text}</p>
        <Link href="/#coin" className="inline-flex min-h-11 items-center gap-2 font-extrabold underline decoration-yellow decoration-3 underline-offset-8">
          {note.link}
          <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
        </Link>
      </div>
    </div>
  );
}

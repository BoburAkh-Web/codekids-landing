"use client";

import { useState } from "react";
import { CoinFace } from "@/components/visuals/coin";

/** Tanganing qalinligi: ustma-ust qo‘yilgan doiralar */
const edge = [-6, -4, -2, 0, 2, 4, 6];

/** Bosilganda ikki marta aylanadi. Oddiy CSS 3D, sahna yo‘q. */
export function CoinSpin({ label }: { label: string }) {
  const [turns, setTurns] = useState(0);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTurns((n) => n + 2)}
      className="block size-40 rounded-full perspective-[50rem] lg:size-68"
    >
      <span
        className="relative block size-full transition-transform duration-1000 ease-soft transform-3d"
        style={{ transform: `rotateX(8deg) rotateY(${turns * 360 - 22}deg)` }}
      >
        {edge.map((z) => (
          <span key={z} className="absolute inset-0 rounded-full bg-navy" style={{ transform: `translateZ(${z}px)` }} />
        ))}
        <span className="absolute inset-0 backface-hidden" style={{ transform: "translateZ(7px)" }}>
          <CoinFace className="size-full" />
        </span>
        <span className="absolute inset-0 backface-hidden" style={{ transform: "rotateY(180deg) translateZ(7px)" }}>
          <CoinFace className="size-full" />
        </span>
      </span>
    </button>
  );
}

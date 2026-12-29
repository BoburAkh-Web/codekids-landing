import type { CSSProperties } from "react";

const colors = ["var(--color-yellow)", "var(--color-cream)", "var(--color-yellow-soft)", "var(--color-navy-soft)"];

const pieces = Array.from({ length: 44 }, (_, i) => {
  const angle = i * 2.39996;
  const reach = 130 + ((i * 61) % 170);
  return {
    "--cx": `${Math.round(Math.cos(angle) * reach)}px`,
    "--cy": `${Math.round(Math.sin(angle) * reach * 0.8 + 90)}px`,
    "--cr": `${((i * 97) % 720) - 360}deg`,
    backgroundColor: colors[i % colors.length],
    width: 8 + (i % 3) * 3,
    height: i % 2 ? 8 : 16,
    borderRadius: i % 3 ? 3 : 99,
    animation: `confetti ${1100 + ((i * 53) % 700)}ms cubic-bezier(.15,.7,.4,1) ${(i % 6) * 25}ms both`,
  } as CSSProperties;
});

export function Confetti() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 z-20 motion-reduce:hidden">
      {pieces.map((style, i) => (
        <span key={i} className="absolute" style={style} />
      ))}
    </div>
  );
}

/** Harakatsiz robot: bitta umumiy shakldan (RobotSprite) nusxa, DOM yengil qoladi. */
export function RobotIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <use href="#robot" />
    </svg>
  );
}

export function RobotSprite() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      <symbol id="robot" viewBox="0 0 100 100">
        <path d="M50 18V8" stroke="#2D3250" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="7" r="4" fill="#FFF7EC" stroke="#2D3250" strokeWidth="2.5" />
        <path d="M26 56L12 44M74 56l14-16" stroke="#2D3250" strokeWidth="6" strokeLinecap="round" />
        <path
          fill="#2D3250"
          d="M37 18h26a9 9 0 0 1 9 9v10a9 9 0 0 1-9 9H37a9 9 0 0 1-9-9V27a9 9 0 0 1 9-9ZM31 50h38a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H31a7 7 0 0 1-7-7V57a7 7 0 0 1 7-7ZM6 42a5 5 0 1 0 10 0a5 5 0 1 0-10 0M84 38a5 5 0 1 0 10 0a5 5 0 1 0-10 0M24 86a9 9 0 1 0 18 0a9 9 0 1 0-18 0M58 86a9 9 0 1 0 18 0a9 9 0 1 0-18 0"
        />
        <path
          fill="#FFF7EC"
          d="M36 31a5 5 0 1 0 10 0a5 5 0 1 0-10 0M54 31a5 5 0 1 0 10 0a5 5 0 1 0-10 0M29.5 86a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M63.500 86a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0"
        />
        <path fill="#2D3250" d="M38.800 31a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0-4.400 0M56.800 31a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0-4.400 0" />
        <path d="M44 40h12" stroke="#FFC233" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="64" r="5.500" fill="#2D3250" stroke="#FFC233" strokeWidth="5" />
      </symbol>
    </svg>
  );
}

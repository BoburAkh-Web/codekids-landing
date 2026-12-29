/** Mini-o‘yin uchun robotning tepadan ko‘rinishi. Yuqoriga qarab turadi. */
export function RobotTop({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect x="8" y="30" width="16" height="44" rx="8" fill="#2D3250" />
      <rect x="76" y="30" width="16" height="44" rx="8" fill="#2D3250" />
      <rect x="18" y="20" width="64" height="66" rx="22" fill="#2D3250" />
      <path d="M50 4l13 17H37Z" fill="#2D3250" stroke="#2D3250" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="37" cy="36" r="8" fill="#FFF7EC" />
      <circle cx="63" cy="36" r="8" fill="#FFF7EC" />
      <circle cx="37" cy="33" r="3.500" fill="#2D3250" />
      <circle cx="63" cy="33" r="3.500" fill="#2D3250" />
      <circle cx="50" cy="64" r="11" fill="#FFC233" />
      <circle cx="50" cy="64" r="4" fill="#2D3250" />
    </svg>
  );
}

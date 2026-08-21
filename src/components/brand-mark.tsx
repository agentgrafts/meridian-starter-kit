export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" className="fill-foreground" />
      <g transform="translate(16 16) skewX(-9) translate(-16 -16)">
        <path
          d="M9.4 22.6V9.1L16 21.4 22.6 9.1v11.2c.2 2.35 2.55 2.8 4.55.15"
          className="stroke-background"
          strokeWidth="2.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

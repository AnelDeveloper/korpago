type Props = {
  className?: string;
  showWordmark?: boolean;
};

export function Logo({ className, showWordmark = true }: Props) {
  return (
    <a
      href="#top"
      aria-label="KorpaGo"
      className={`group inline-flex items-center gap-2.5 ${className ?? ""}`}
    >
      <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-600 text-ink-950 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 6h2l1.4 8.2a1.5 1.5 0 0 0 1.5 1.25h7.1a1.5 1.5 0 0 0 1.45-1.1L19 9.5H7.2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="19" r="1.1" fill="currentColor" />
          <circle cx="16" cy="19" r="1.1" fill="currentColor" />
        </svg>
        <span className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-white/10" />
      </span>
      {showWordmark && (
        <span className="text-[15px] font-semibold tracking-tight text-white">
          Korpa<span className="text-accent">Go</span>
        </span>
      )}
    </a>
  );
}

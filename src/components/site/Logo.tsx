export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <svg viewBox="0 0 48 36" className="h-8 w-auto text-gold" aria-hidden="true">
        <path
          d="M3 33 16 6l8 14 8-14 13 27"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-xl font-semibold tracking-[0.22em]">MITESH</span>
    </span>
  );
}

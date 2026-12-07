/** Logo de Instagram (color sólido de la marca). */
export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#e1306c" />
      <rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.6" fill="none" stroke="white" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.8" fill="none" stroke="white" strokeWidth="1.8" />
      <circle cx="16.6" cy="7.4" r="1" fill="white" />
    </svg>
  );
}

/** Sello "Visto en Instagram" para la foto del producto. */
export function InstagramBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-white/95 py-0.5 pl-0.5 pr-2 text-[10px] font-bold text-tinta shadow-md ring-1 ring-black/5 sm:gap-1.5 sm:pr-2.5 sm:text-xs ${className}`}>
      <InstagramIcon className="h-4 w-4 sm:h-5 sm:w-5" />
      Visto en Instagram
    </span>
  );
}

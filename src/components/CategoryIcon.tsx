/** Íconos de línea para categorías (24×24, trazo currentColor). */
const paths: Record<string, React.ReactNode> = {
  ofertas: (
    <>
      <path d="M3.5 12.3V4.5a1 1 0 011-1h7.8l8.2 8.2a1 1 0 010 1.4l-7.4 7.4a1 1 0 01-1.4 0L3.5 12.3z" />
      <circle cx="8" cy="8" r="1.4" />
    </>
  ),
  kits: (
    <>
      <path d="M3.5 10h17l-1.6 9.2a1 1 0 01-1 .8H6.1a1 1 0 01-1-.8L3.5 10z" />
      <path d="M8 10l3-6M16 10l-3-6" />
      <path d="M9 14v3M12 14v3M15 14v3" />
    </>
  ),
  "carnes-pescados": (
    <>
      <path d="M6 12c2-3.3 5-5 8-5s5.5 2 7 5c-1.5 3-4 5-7 5s-6-1.7-8-5z" />
      <path d="M6 12L2.5 8.5v7L6 12z" />
      <path d="M11.5 9.3c.9 1.7.9 3.7 0 5.4" />
      <circle cx="17.2" cy="11" r=".6" fill="currentColor" />
    </>
  ),
  lacteos: (
    <>
      <path d="M3 15l11-8.5 7 4.5v8.5H3V15z" />
      <path d="M3 15h18" />
      <circle cx="8" cy="17.6" r="1" />
      <circle cx="14.5" cy="17.2" r="1.3" />
      <circle cx="18.3" cy="13.2" r=".7" />
    </>
  ),
  panaderia: (
    <>
      <path d="M4.5 19.5c-1.5-1.5-1-4 1-6l7-7c2-2 4.5-2.5 6-1s1 4-1 6l-7 7c-2 2-4.5 2.5-6 1z" />
      <path d="M7.5 13.5l2 2M10.5 10.5l2 2M13.5 7.5l2 2" />
    </>
  ),
  despensa: (
    <>
      <rect x="6.5" y="2.5" width="11" height="3.5" rx="1" />
      <path d="M7.5 6v1.3C6.2 8 5.5 9.2 5.5 10.6v8.4a2 2 0 002 2h9a2 2 0 002-2v-8.4c0-1.4-.7-2.6-2-3.3V6" />
      <path d="M5.5 12h13M5.5 17h13" />
    </>
  ),
  bebidas: (
    <>
      <path d="M10 2.5h4" />
      <path d="M10.5 2.5v5C8.7 8.3 8 9.7 8 11.5V20a1.5 1.5 0 001.5 1.5h5A1.5 1.5 0 0016 20v-8.5c0-1.8-.7-3.2-2.5-4v-5" />
      <path d="M8 13.5h8v4.5H8z" />
    </>
  ),
  "galletas-snacks": (
    <>
      <path d="M20.5 12.5a8.5 8.5 0 11-9-9 3 3 0 003.5 3.5 3 3 0 003 3 2.5 2.5 0 002.5 2.5z" />
      <circle cx="8.5" cy="10" r=".8" fill="currentColor" />
      <circle cx="12.5" cy="15" r=".8" fill="currentColor" />
      <circle cx="8" cy="15.5" r=".8" fill="currentColor" />
      <circle cx="15.5" cy="12.5" r=".8" fill="currentColor" />
    </>
  ),
};

export function CategoryIcon({ slug, className = "h-8 w-8" }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[slug] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}

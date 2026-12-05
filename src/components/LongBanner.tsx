import Link from "next/link";

/** Banner ancho con paisaje del sur (volcán, lago y bosque) dibujado en SVG. */
export function LongBanner() {
  return (
    <Link
      href="/ofertas"
      className="group relative mt-10 flex min-h-56 overflow-hidden rounded-3xl bg-gradient-to-r from-bosque via-[#2c6a63] to-[#5b97b5] text-white transition hover:shadow-xl md:min-h-72"
    >
      {/* Paisaje */}
      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="xMaxYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      >
        {/* Sol */}
        <circle cx="1010" cy="70" r="34" fill="#f6e58d" opacity=".9" className="origin-center transition duration-700 group-hover:translate-y-1" />
        {/* Volcán */}
        <path d="M620 260 L840 70 Q860 52 880 70 L1110 260 Z" fill="#e8f1f3" opacity=".95" />
        <path d="M800 105 L840 70 Q860 52 880 70 L920 105 L895 96 L875 112 L858 95 L838 110 L820 98 Z" fill="#ffffff" />
        <path d="M620 260 L840 70 Q860 52 880 70 L1110 260 Z" fill="#5b97b5" opacity=".35" />
        {/* Cerros */}
        <path d="M480 260 Q640 150 800 210 T1200 190 V260 Z" fill="#2c6a63" opacity=".9" />
        {/* Lago */}
        <path d="M560 236 Q860 214 1200 230 V260 H560 Z" fill="#8cc3dc" opacity=".55" />
        {/* Bosque */}
        <g fill="#163a2b">
          {[540, 585, 630, 1090, 1130, 1170].map((x, i) => (
            <path
              key={x}
              d={`M${x - 22} 248 L${x} ${200 - (i % 3) * 10} L${x + 22} 248 Z M${x - 16} 226 L${x} ${180 - (i % 3) * 10} L${x + 16} 226 Z M${x - 3} 248 h6 v12 h-6 Z`}
            />
          ))}
        </g>
      </svg>

      {/* Texto */}
      <div className="relative z-10 flex max-w-2xl flex-col justify-center gap-3 px-8 py-10 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8fd19e]">De Los Ríos a Aysén</p>
        <p className="font-display text-4xl font-bold leading-[0.95] md:text-5xl">
          Del productor <span className="italic text-[#f6e58d]">a tu mesa</span>
        </p>
        <p className="max-w-md text-white/85">
          Más de 120 productores locales llevan lo mejor del sur a nuestras góndolas. Compra fresco y apoya lo nuestro.
        </p>
        <span className="mt-1 w-fit rounded-full bg-white px-5 py-2.5 text-sm font-bold text-bosque transition group-hover:scale-105">
          Conoce a nuestros productores →
        </span>
      </div>
    </Link>
  );
}

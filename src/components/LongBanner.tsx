import Link from "next/link";

/** Banner ancho mayorista: cajas apiladas sobre un pallet, dibujadas en SVG. */
function Box({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} />
      <rect x={x + w / 2 - 9} y={y} width="18" height={h} fill="#ffffff" opacity=".28" />
      <rect x={x} y={y} width={w} height="8" rx="4" fill="#000000" opacity=".08" />
    </g>
  );
}

export function LongBanner() {
  return (
    <Link
      href="/ofertas"
      className="group relative mt-10 flex min-h-56 overflow-hidden rounded-3xl bg-gradient-to-r from-bosque-dark via-bosque to-[#0d6b2d] text-white transition hover:shadow-xl md:min-h-72"
    >
      <svg viewBox="0 0 1200 260" preserveAspectRatio="xMaxYMax slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {/* Círculo de fondo */}
        <circle cx="960" cy="120" r="170" fill="#ffc21a" opacity=".14" />
        {/* Pallet */}
        <g className="transition duration-700 group-hover:-translate-y-1">
          <rect x="740" y="232" width="420" height="12" rx="3" fill="#c48a4a" />
          <rect x="752" y="244" width="40" height="16" fill="#a8733c" />
          <rect x="930" y="244" width="40" height="16" fill="#a8733c" />
          <rect x="1108" y="244" width="40" height="16" fill="#a8733c" />
          {/* Cajas */}
          <Box x={750} y={150} w={130} h={82} fill="#f06a0c" />
          <Box x={885} y={150} w={130} h={82} fill="#ffb000" />
          <Box x={1020} y={150} w={130} h={82} fill="#f06a0c" />
          <Box x={815} y={66} w={130} h={84} fill="#ffc21a" />
          <Box x={950} y={66} w={130} h={84} fill="#f06a0c" />
          <Box x={885} y={-14} w={120} h={80} fill="#ffb000" />
        </g>
        {/* Etiqueta de precio */}
        <g transform="rotate(-10 640 120)">
          <path d="M600 80h120a12 12 0 0 1 12 12v76a12 12 0 0 1-12 12H600l-30-50z" fill="#ffffff" />
          <circle cx="598" cy="130" r="7" fill="#0b5d27" />
          <text x="660" y="125" textAnchor="middle" fontSize="30" fontWeight="900" fill="#f06a0c">-10%</text>
          <text x="660" y="155" textAnchor="middle" fontSize="15" fontWeight="700" fill="#16231a">por caja</text>
        </g>
      </svg>

      <div className="relative z-10 flex max-w-2xl flex-col justify-center gap-3 px-8 py-10 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sol">Almacenes · Restoranes · Botillerías</p>
        <p className="font-display text-4xl font-bold leading-[0.95] md:text-5xl">
          Mientras más llevas, <span className="text-sol">menos pagas</span>
        </p>
        <p className="max-w-md text-white/85">
          Precios por volumen en toda la tienda. Abastece tu casa o tu negocio y paga menos por unidad.
        </p>
        <span className="mt-1 w-fit rounded-full bg-copihue px-5 py-2.5 text-sm font-bold text-white transition group-hover:scale-105">
          Ver precios por mayor →
        </span>
      </div>
    </Link>
  );
}

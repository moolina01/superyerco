import Link from "next/link";

const svg = "h-full w-full";
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const banners = [
  {
    tag: "Puerto Montt · Osorno · Valdivia",
    title: "Despacho el mismo día",
    text: "Comprando antes de las 14:00.",
    cta: "Comprar ahora",
    href: "/ofertas",
    bg: "bg-bosque text-crema",
    accent: "text-[#8fd19e]",
    btn: "bg-crema text-bosque",
    art: (
      <svg viewBox="0 0 120 80" className={svg} {...stroke}>
        <path d="M6 18h66v40H6zM72 30h22l18 18v10H72z" />
        <path d="M80 34h12l10 10H80z" />
        <circle cx="26" cy="62" r="8" fill="#1f4d3a" />
        <circle cx="92" cy="62" r="8" fill="#1f4d3a" />
        <circle cx="40" cy="38" r="11" />
        <path d="M40 32v6l4 3" />
      </svg>
    ),
  },
  {
    tag: "En todas las sucursales",
    title: "Retiro en tienda gratis",
    text: "Tu pedido listo en 2 horas en la sucursal que elijas.",
    cta: "Elegir sucursal",
    href: "/checkout",
    bg: "bg-[#f6e58d] text-tinta",
    accent: "text-bosque",
    btn: "bg-bosque text-crema",
    art: (
      <svg viewBox="0 0 120 80" className={svg} {...stroke}>
        <path d="M14 34v40h92V34" />
        <path d="M8 34l10-22h84l10 22z" />
        <path d="M8 34c0 5 4.5 8 9.5 8s9.5-3 9.5-8c0 5 4.5 8 9.5 8s9.5-3 9.5-8c0 5 4.5 8 9.5 8s9.5-3 9.5-8c0 5 4.5 8 9.5 8s9.5-3 9.5-8c0 5 4.5 8 9.5 8s9.5-3 9.5-8" />
        <path d="M48 74V52h24v22" />
        <path d="M80 50h16v12H80z" />
      </svg>
    ),
  },
  {
    tag: "De Los Ríos a Aysén",
    title: "+120 productores locales",
    text: "Trabajamos con pequeños productores del sur.",
    cta: "Ver Hecho en el sur",
    href: "/categoria/lacteos",
    bg: "bg-copihue text-white",
    accent: "text-[#ffd6d6]",
    btn: "bg-white text-copihue",
    art: (
      <svg viewBox="0 0 120 80" className={svg} {...stroke}>
        <path d="M30 76V58M30 58H16l14-24 14 24zM30 40H20l10-22 10 22z" />
        <path d="M90 76V60M90 60H78l12-20 12 20zM90 46h-8l8-18 8 18z" />
        <path d="M4 76h112" />
        <circle cx="60" cy="16" r="7" />
      </svg>
    ),
  },
];

export function ServiceBanners() {
  return (
    <section className="mt-10 grid gap-4 md:grid-cols-3">
      {banners.map((b) => (
        <Link
          key={b.title}
          href={b.href}
          className={`group relative flex min-h-72 flex-col overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1 hover:shadow-xl ${b.bg}`}
        >
          <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${b.accent}`}>{b.tag}</p>
          <p className="mt-2 max-w-[80%] text-3xl font-black leading-[1.05] lg:text-4xl">{b.title}</p>
          <p className="mt-2 max-w-[60%] text-sm opacity-85">{b.text}</p>
          <span className={`relative z-10 mt-auto w-fit rounded-full px-5 py-2.5 text-sm font-bold transition group-hover:scale-105 ${b.btn}`}>
            {b.cta} →
          </span>
          <div className={`pointer-events-none absolute -bottom-2 -right-4 h-32 w-48 opacity-90 transition duration-500 group-hover:translate-x-1 ${b.accent}`}>
            {b.art}
          </div>
        </Link>
      ))}
    </section>
  );
}

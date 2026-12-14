import Link from "next/link";

const svg = "h-full w-full";
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const banners = [
  {
    tag: "Almacenes · Restoranes · Empresas",
    title: "Compra para tu negocio",
    text: "Precios por volumen, factura y despacho a tu local.",
    cta: "Cotizar por mayor",
    href: "/ofertas",
    bg: "bg-bosque-dark text-crema",
    accent: "text-sol",
    btn: "bg-crema text-bosque",
    art: (
      <svg viewBox="0 0 120 80" className={svg} {...stroke}>
        <path d="M6 18h66v40H6zM72 30h22l18 18v10H72z" />
        <path d="M80 34h12l10 10H80z" />
        <circle cx="26" cy="62" r="8" fill="#0f7a2e" />
        <circle cx="92" cy="62" r="8" fill="#0f7a2e" />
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
    bg: "bg-sol text-tinta",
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
    tag: "Todo el Gran Concepción",
    title: "Despacho en menos de 3 horas",
    text: "Pide antes de las 18:00 y recíbelo hoy.",
    cta: "Comprar ahora",
    href: "/ofertas",
    bg: "bg-copihue text-white",
    accent: "text-sol",
    btn: "bg-white text-copihue",
    art: (
      <svg viewBox="0 0 120 80" className={svg} {...stroke}>
        <path d="M60 42V16a26 26 0 0126 26z" fill="currentColor" fillOpacity=".3" stroke="none" />
        <circle cx="60" cy="42" r="30" />
        <path d="M60 42V22M60 42h18" />
        <path d="M52 6h16M60 6v6M84 16l5-5" />
        <path d="M8 30h14M2 42h18M10 54h12" />
      </svg>
    ),
  },
];

export function ServiceBanners() {
  return (
    <section data-note="servicios" className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-4">
      {banners.map((b, i) => {
        const wide = i === 0; // en móvil el primero va a todo el ancho y los otros dos, lado a lado
        return (
          <Link
            key={b.title}
            href={b.href}
            className={`group relative flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-xl md:col-span-1 md:aspect-auto md:min-h-72 md:rounded-3xl md:p-7 ${
              wide ? "col-span-2 min-h-[170px] p-5" : "aspect-square p-4"
            } ${b.bg}`}
          >
            <p className={`font-semibold uppercase md:text-xs md:tracking-[0.2em] ${wide ? "text-[10px] tracking-[0.2em]" : "text-[8px] tracking-[0.15em]"} ${b.accent}`}>{b.tag}</p>
            <p
              className={`mt-1.5 font-black leading-[1.05] md:mt-2 md:max-w-[80%] md:text-3xl lg:text-4xl ${wide ? "max-w-[65%] text-2xl" : "text-lg"}`}
            >
              {b.title}
            </p>
            <p className={`mt-1 opacity-85 md:mt-2 md:block md:max-w-[60%] md:text-sm ${wide ? "max-w-[60%] text-xs" : "hidden"}`}>{b.text}</p>
            <span
              className={`relative z-10 mt-auto w-fit rounded-full px-3 py-1.5 text-xs font-bold transition group-hover:scale-105 md:px-5 md:py-2.5 md:text-sm ${b.btn}`}
            >
              {b.cta} →
            </span>
            <div
              className={`pointer-events-none absolute opacity-90 transition duration-500 group-hover:translate-x-1 md:-bottom-2 md:-right-4 md:h-32 md:w-48 ${
                wide ? "-bottom-1 -right-2 h-24 w-36" : "-bottom-2 -right-3 h-16 w-24"
              } ${b.accent}`}
            >
              {b.art}
            </div>
          </Link>
        );
      })}
    </section>
  );
}

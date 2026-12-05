import Link from "next/link";
import { branches, categories } from "@/lib/data";
import { CategoryIcon } from "./CategoryIcon";
import { Logo } from "./Logo";
import { whatsappUrl } from "@/lib/contact";

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 48 48" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const help = [
  {
    title: "Centro de ayuda",
    text: "Resuelve tus dudas",
    href: "#",
    icon: (
      <Icon>
        <path d="M24 42c9.9 0 18-7.2 18-16S33.9 10 24 10 6 17.2 6 26c0 3.6 1.3 6.9 3.6 9.5L8 42l7.3-2.6C17.8 41.1 20.8 42 24 42z" />
        <path d="M20 22a4 4 0 117 2.6c-1.6 1.4-3 2.2-3 4.4" />
        <circle cx="24" cy="34" r=".8" fill="currentColor" />
      </Icon>
    ),
  },
  {
    title: "Seguimiento de compras",
    text: "Revisa en qué va tu pedido",
    href: "#",
    icon: (
      <Icon>
        <path d="M4 12h26v22H4zM30 19h8l6 7v8H30z" />
        <circle cx="13" cy="36" r="4" fill="var(--color-musgo)" />
        <circle cx="36" cy="36" r="4" fill="var(--color-musgo)" />
        <path d="M11 22l4 4 8-8" />
      </Icon>
    ),
  },
  {
    title: "Nuestros locales",
    href: "#",
    text: `${branches.length} sucursales en el sur`,
    icon: (
      <Icon>
        <path d="M24 44s14-12.5 14-24a14 14 0 10-28 0c0 11.5 14 24 14 24z" />
        <circle cx="24" cy="20" r="5" />
      </Icon>
    ),
  },
  {
    title: "Problemas con tu pedido",
    text: "Escríbenos por WhatsApp",
    href: whatsappUrl("Hola Supermercado Yerco, tengo un problema con mi pedido."),
    icon: (
      <Icon>
        <circle cx="20" cy="15" r="7" />
        <path d="M6 40c1.5-8 7-12 14-12 2 0 3.8.3 5.4 1" />
        <circle cx="35" cy="35" r="8" />
        <path d="M32 32.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 01-2.3-2.3l.8-1-1-2z" fill="currentColor" strokeWidth="1" />
      </Icon>
    ),
  },
];

const columns = [
  {
    title: "Nosotros",
    links: ["Quiénes somos", "Productores del sur", "Club Yerco", "Recetas del sur", "Trabaja con nosotros", "Proveedores"],
  },
  {
    title: "Servicio al cliente",
    links: ["Centro de ayuda", "Despacho y retiro", "Cambios y devoluciones", "Seguimiento de pedido", "Compra para empresas", "Giftcard Yerco"],
  },
  {
    title: "Información legal",
    links: ["Términos y condiciones", "Política de privacidad", "Política de cookies", "Bases de promociones", "Código de ética", "Libro de reclamos"],
  },
];

const social = [
  { name: "Facebook", d: <path d="M14 8h-2a3 3 0 00-3 3v2H7v3h2v6h3v-6h2.5l.5-3h-3v-1.5a1 1 0 011-1H14z" fill="currentColor" stroke="none" /> },
  { name: "Instagram", d: <><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".6" fill="currentColor" /></> },
  { name: "TikTok", d: <path d="M13 4v10.5a3 3 0 11-3-3M13 4c.5 2.6 2.3 4 4.8 4.2" /> },
  { name: "YouTube", d: <><rect x="3" y="6" width="18" height="12" rx="4" /><path d="M10.5 9.5v5l4-2.5z" fill="currentColor" /></> },
];

/** Medios de pago como “chips” simples (sin logos oficiales). */
function PaymentChip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`grid h-10 place-items-center rounded-lg bg-white px-2 text-center leading-none text-tinta shadow-sm ${className}`}>
      {children}
    </span>
  );
}

function PaymentMethods() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <PaymentChip className="col-span-3 h-12">
        <span>
          <span className="block text-lg font-black tracking-tight">
            Webpay<span className="text-copihue">.</span>
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-tinta/60">por Transbank</span>
        </span>
      </PaymentChip>
      <PaymentChip>
        <span className="text-lg font-black italic tracking-tight text-[#1a1f71]">VISA</span>
      </PaymentChip>
      <PaymentChip>
        <span className="relative block h-5 w-8" aria-label="Mastercard">
          <span className="absolute left-0 top-0 h-5 w-5 rounded-full bg-[#eb001b]" />
          <span className="absolute right-0 top-0 h-5 w-5 rounded-full bg-[#f79e1b] mix-blend-multiply" />
        </span>
      </PaymentChip>
      <PaymentChip>
        <span className="text-[12px] font-extrabold text-[#c8102e]">Redcompra</span>
      </PaymentChip>
      <PaymentChip>
        <span className="rounded bg-[#2e77bb] px-1 py-1 text-[9px] font-bold leading-tight text-white">AMERICAN<br />EXPRESS</span>
      </PaymentChip>
      <PaymentChip>
        <span className="text-[11px] font-bold text-[#004a97]">Diners Club</span>
      </PaymentChip>
      <PaymentChip>
        <span className="text-[11px] font-bold">Transferencia</span>
      </PaymentChip>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-32 bg-[#13261d] text-crema/80">
      {/* Tarjeta de ayuda flotante */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative -top-16 -mb-6 grid grid-cols-2 overflow-hidden rounded-3xl bg-musgo text-tinta shadow-xl lg:grid-cols-4">
          {help.map((h, i) => (
            <a
              key={h.title}
              href={h.href}
              {...(h.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`flex flex-col items-center border-tinta/10 px-4 py-7 text-center transition hover:bg-white ${i % 2 === 1 ? "border-l" : ""} ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""}`}
            >
              <span className="text-bosque">{h.icon}</span>
              <span className="mt-3 text-lg font-bold">{h.title}</span>
              <span className="text-tinta/70">{h.text}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Marca */}
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-b border-crema/10 px-4 pb-10 md:flex-row md:items-center md:justify-between">
        <Link href="/" aria-label="Supermercado Yerco, inicio">
          <Logo />
        </Link>
        <p className="max-w-md text-crema/70">
          El supermercado del sur de Chile. Productos frescos y de productores locales, de Temuco a Coyhaique.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-7xl gap-12 px-4 pb-14 lg:grid-cols-[1fr_320px] lg:gap-0">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:pr-12">
          {/* Categorías: columna destacada */}
          <div>
            <p className="text-xl font-bold text-white">Categorías</p>
            <ul className="mt-5 space-y-4">
              <li>
                <Link href="/ofertas" className="flex items-center gap-3 font-semibold text-[#f6e58d] hover:underline">
                  <CategoryIcon slug="ofertas" className="h-6 w-6 shrink-0" /> Ofertas
                </Link>
              </li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/categoria/${c.slug}`} className="flex items-center gap-3 hover:text-white hover:underline">
                    <CategoryIcon slug={c.slug} className="h-6 w-6 shrink-0 text-crema/60" /> {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xl font-bold text-white">{col.title}</p>
              <ul className="mt-5 space-y-4">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white hover:underline">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="space-y-10 border-crema/15 lg:border-l lg:pl-12">
          <div>
            <p className="text-xl font-bold text-white">Descubre</p>
            <a href="#" className="mt-4 flex items-center gap-3">
              <span className="font-display text-2xl font-bold leading-none text-white">
                Club <span className="text-[#8fd19e]">Yerco</span>
              </span>
            </a>
          </div>

          <div>
            <p className="text-xl font-bold text-white">Síguenos</p>
            <div className="mt-4 flex gap-4">
              {social.map((s) => (
                <a key={s.name} href="#" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {s.d}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xl font-bold text-white">Medios de pago</p>
            <div className="mt-4">
              <PaymentMethods />
            </div>
          </div>
        </div>
      </div>

      {/* Franja legal */}
      <div className="border-t border-crema/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-crema/60 md:flex-row md:pr-24 md:items-center md:justify-between">
          <p>© 2026 Supermercado Yerco · Supermercados del sur de Chile</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="#" className="hover:text-white">Términos y condiciones</a>
            <a href="#" className="hover:text-white">Privacidad</a>
            <a href="#" className="hover:text-white">Cookies</a>
            <a href="#" className="hover:text-white">Libro de reclamos</a>
          </nav>
        </div>
        <p className="mx-auto max-w-7xl px-4 pb-6 text-xs text-crema/40">
          Maqueta de diseño. Precios, promociones y valoraciones referenciales. Fotos de productos:{" "}
          <a href="https://world.openfoodfacts.org" target="_blank" rel="noreferrer" className="underline">Open Food Facts</a>, CC BY-SA.
        </p>
      </div>
    </footer>
  );
}

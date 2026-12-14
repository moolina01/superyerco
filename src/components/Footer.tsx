import Image from "next/image";
import Link from "next/link";
import { branches, categories } from "@/lib/data";
import { CategoryIcon } from "./CategoryIcon";
import { Logo } from "./Logo";
import { whatsappUrl } from "@/lib/contact";
import { POLICY_LINKS } from "@/lib/policies";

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
    text: `${branches.length} sucursales en el Gran Concepción`,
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
    href: whatsappUrl("Hola Yerko Mayorista, tengo un problema con mi pedido."),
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
    links: ["Quiénes somos", "Nuestras marcas", "Club Yerko", "Recetas", "Trabaja con nosotros", "Proveedores"],
  },
  {
    title: "Servicio al cliente",
    links: ["Centro de ayuda", "Despacho y retiro", "Cambios y devoluciones", "Seguimiento de pedido", "Compra para empresas", "Giftcard Yerko"],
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
    <div className="grid grid-cols-2 gap-2">
      <PaymentChip className="col-span-2 h-12">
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
    </div>
  );
}

/** Sección desplegable del footer en móvil (sin JavaScript: <details>). */
function FooterAccordion({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-crema/15">
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xl font-bold text-white [&::-webkit-details-marker]:hidden">
        {title}
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <ul className="space-y-4 pb-6">{children}</ul>
    </details>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 bg-[#06331a] text-crema/80 sm:mt-32">
      {/* Ayuda: en móvil, lista a todo el ancho; desde tablet, tarjeta flotante */}
      <div className="shell">
        <div className="relative -mx-4 overflow-hidden bg-musgo text-tinta sm:-top-16 sm:mx-0 sm:-mb-6 sm:grid sm:grid-cols-2 sm:rounded-3xl sm:shadow-xl lg:grid-cols-4">
          {help.map((h, i) => (
            <a
              key={h.title}
              href={h.href}
              {...(h.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`flex items-center gap-4 border-b border-tinta/10 px-5 py-6 text-left transition last:border-b-0 hover:bg-white active:bg-white sm:flex-col sm:gap-0 sm:border-b-0 sm:px-4 sm:py-7 sm:text-center ${i % 2 === 1 ? "sm:border-l" : ""} ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""}`}
            >
              <span className="shrink-0 text-bosque">{h.icon}</span>
              <span className="flex min-w-0 flex-1 flex-col sm:mt-3 sm:items-center">
                <span className="text-lg font-bold leading-snug">{h.title}</span>
                <span className="text-tinta/70">{h.text}</span>
              </span>
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-bosque/60 sm:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 6l6 6-6 6" />
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* Marca */}
      <div className="shell flex flex-col gap-4 border-b border-crema/10 pb-10 pt-10 sm:pt-0 md:flex-row md:items-center md:justify-between">
        <Link href="/" aria-label="Yerko Mayorista, inicio">
          <Logo tagline />
        </Link>
        <p className="max-w-md text-crema/70">
          Tu socio en el ahorro. Precios mayoristas para tu casa, tu almacén y tu negocio.
        </p>
      </div>

      <div className="shell mt-4 grid gap-12 pb-14 sm:mt-12 lg:grid-cols-[1fr_320px] lg:gap-0">
        {/* Móvil: secciones desplegables */}
        <div className="sm:hidden">
          <FooterAccordion title="Categorías">
            <li>
              <Link href="/ofertas" className="flex items-center gap-3 font-semibold text-sol">
                <CategoryIcon slug="ofertas" className="h-6 w-6 shrink-0" /> Ofertas
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/categoria/${c.slug}`} className="flex items-center gap-3">
                  <CategoryIcon slug={c.slug} className="h-6 w-6 shrink-0 text-crema/60" /> {c.name}
                </Link>
              </li>
            ))}
          </FooterAccordion>
          {columns.map((col) => (
            <FooterAccordion key={col.title} title={col.title}>
              {col.links.map((l) => (
                <li key={l}>
                  <Link href={POLICY_LINKS[l] ?? "#"}>{l}</Link>
                </li>
              ))}
            </FooterAccordion>
          ))}
        </div>

        <div className="hidden gap-10 sm:grid sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:pr-12">
          {/* Categorías: columna destacada */}
          <div>
            <p className="text-xl font-bold text-white">Categorías</p>
            <ul className="mt-5 space-y-4">
              <li>
                <Link href="/ofertas" className="flex items-center gap-3 font-semibold text-sol hover:underline">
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
                    <Link href={POLICY_LINKS[l] ?? "#"} className="hover:text-white hover:underline">{l}</Link>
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
                Club <span className="text-sol">Yerko</span>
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
        <div className="shell flex flex-col gap-3 py-6 text-sm text-crema/60 md:flex-row md:pr-24 md:items-center md:justify-between">
          <p>© 2026 Yerko Mayorista · Tu socio en el ahorro</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/politicas/terminos-y-condiciones" className="hover:text-white">Términos y condiciones</Link>
            <Link href="/politicas/privacidad" className="hover:text-white">Privacidad</Link>
            <Link href="/politicas/cookies" className="hover:text-white">Cookies</Link>
            <a href="#" className="hover:text-white">Libro de reclamos</a>
          </nav>
        </div>
        <p className="shell pb-6 text-xs text-crema/40">
          Maqueta de diseño. Precios, promociones y valoraciones referenciales. Fotos de productos:{" "}
          <a href="https://world.openfoodfacts.org" target="_blank" rel="noreferrer" className="underline">Open Food Facts</a>, CC BY-SA.
        </p>
        <div className="shell pb-8">
          <p className="flex w-fit items-center gap-3 rounded-2xl bg-white/5 py-2 pl-2 pr-4 ring-1 ring-white/10">
            <Image src="/rockagency.png" alt="Rock Agency" width={36} height={36} className="rounded-lg" />
            <span className="text-sm leading-tight text-crema/70">
              Maqueta diseñada y desarrollada por
              <b className="block font-semibold text-white">Rock Agency</b>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

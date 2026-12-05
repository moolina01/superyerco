"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { branches, categories, formatCLP, products, searchProducts, subcategories } from "@/lib/data";
import { useCart } from "./CartProvider";
import { ProductTile } from "./ProductCard";
import { CategoryIcon } from "./CategoryIcon";
import { Logo } from "./Logo";

/** Cierra un popover al hacer clic fuera de él. */
function useClickOutside<T extends HTMLElement>(onOutside: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onOutside]);
  return ref;
}

const Chevron = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 20 20" className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function SearchBox() {
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const router = useRouter();
  const ref = useClickOutside<HTMLDivElement>(() => setFocused(false));

  const results =
    q.trim().length > 1
      ? searchProducts(q).slice(0, 6)
      : [];

  const go = (id: string) => {
    router.push(`/producto/${id}`);
    setFocused(false);
    setQ("");
  };

  const searchAll = () => {
    router.push(`/buscar?q=${encodeURIComponent(q.trim())}`);
    setFocused(false);
  };

  return (
    <div ref={ref} className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (q.trim()) searchAll();
        }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder="Buscar productos, marcas y más…"
          className="h-12 w-full rounded-full bg-white pl-6 pr-16 text-base text-tinta outline-none ring-copihue/30 placeholder:text-bosque/70 focus:ring-4 lg:h-[52px]"
        />
        <button
          type="submit"
          aria-label="Buscar"
          className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-bosque-dark text-white transition hover:bg-copihue lg:h-10 lg:w-10"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
        </button>
      </form>
      {focused && q.trim().length > 1 && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-linea bg-white text-tinta shadow-xl">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-tinta/60">No encontramos “{q}”. Prueba con otra palabra.</p>
          ) : (
            results.map((p) => (
              <button key={p.id} onClick={() => go(p.id)} className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-musgo">
                <ProductTile product={p} className="h-11 w-11 shrink-0 text-xl" sizes="44px" />
                <span className="flex-1 text-sm">
                  <span className="block font-medium">{p.name}</span>
                  <span className="text-tinta/50">{p.brand} · {p.unit}</span>
                </span>
                <span className="text-sm font-semibold">{formatCLP(p.price)}</span>
              </button>
            ))
          )}
          <button onClick={searchAll} className="w-full border-t border-linea px-4 py-3 text-left text-sm font-semibold text-bosque hover:bg-musgo">
            Ver todos los resultados para “{q.trim()}” →
          </button>
        </div>
      )}
    </div>
  );
}

function DeliveryPicker() {
  const { branch, setBranch, delivery, setDelivery } = useCart();
  const [open, setOpen] = useState(false);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex h-14 w-full items-center gap-2.5 rounded-full bg-bosque-dark py-2 pl-2 pr-4 text-left transition hover:brightness-110 lg:w-auto"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-crema text-xl">
          {delivery === "despacho" ? "🚚" : "🏪"}
        </span>
        <span className="flex-1 leading-tight">
          <span className="block text-sm font-bold">¿Cómo quieres tus productos?</span>
          <span className="block text-[13px] text-crema/80">
            {delivery === "despacho" ? "Despacho" : "Retiro"} · {branch}
          </span>
        </span>
        <Chevron open={open} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full max-w-80 rounded-2xl lg:w-80 bg-white p-4 text-tinta shadow-xl">
          <p className="text-sm font-semibold">Tipo de entrega</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["despacho", "retiro"] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDelivery(d)}
                className={`rounded-xl border-2 p-3 text-left text-sm transition ${delivery === d ? "border-bosque bg-musgo" : "border-linea hover:border-bosque/40"}`}
              >
                <span className="text-xl">{d === "despacho" ? "🚚" : "🏪"}</span>
                <span className="mt-1 block font-semibold">{d === "despacho" ? "Despacho" : "Retiro en tienda"}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold">{delivery === "despacho" ? "Ciudad de despacho" : "Sucursal de retiro"}</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {branches.map((b) => (
              <button
                key={b}
                onClick={() => setBranch(b)}
                className={`rounded-lg px-3 py-2 text-left text-sm transition ${branch === b ? "bg-bosque font-semibold text-crema" : "hover:bg-musgo"}`}
              >
                {b}
              </button>
            ))}
          </div>
          <button onClick={() => setOpen(false)} className="mt-4 w-full rounded-full bg-copihue py-2.5 text-sm font-semibold text-white hover:brightness-110">
            Confirmar
          </button>
        </div>
      )}
    </div>
  );
}

function CategoriesMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(categories[0].slug);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = categories.find((c) => c.slug === active)!;
  const groups = subcategories[active] ?? [];
  const featured = products.filter((p) => p.category === active && p.image).slice(0, 2);

  return (
    <div ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`my-2 flex items-center gap-2.5 rounded-full px-4 py-2 font-bold transition ${open ? "bg-bosque text-white" : "text-bosque hover:bg-bosque/10"}`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
        </svg>
        <span className="text-lg">Categorías</span>
        <Chevron open={open} />
      </button>

      {open && (
        <>
          <div className="fixed inset-x-0 bottom-0 top-[var(--header-h,0px)] -z-10 bg-tinta/30" onClick={close} aria-hidden />
          <div className="absolute inset-x-4 top-full z-50 mt-1 flex max-h-[75vh] overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-linea lg:inset-x-8">
            {/* Columna de categorías */}
            <ul className="w-full shrink-0 overflow-y-auto border-r border-linea py-3 lg:w-80">
              <li>
                <Link href="/ofertas" onClick={close} className="mx-3 flex items-center gap-4 rounded-xl px-3 py-3 font-semibold text-copihue hover:bg-musgo">
                  <CategoryIcon slug="ofertas" className="h-7 w-7 shrink-0" />
                  Ofertas
                </Link>
              </li>
              {categories.map((c) => {
                const isActive = c.slug === active;
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/categoria/${c.slug}`}
                      onClick={close}
                      onMouseEnter={() => setActive(c.slug)}
                      onFocus={() => setActive(c.slug)}
                      className={`mx-3 flex items-center gap-4 rounded-xl px-3 py-3 transition ${isActive ? "bg-musgo font-semibold text-bosque" : "text-tinta/85 hover:bg-musgo/60"}`}
                    >
                      <CategoryIcon slug={c.slug} className="h-7 w-7 shrink-0" />
                      <span className="flex-1">{c.name}</span>
                      <svg viewBox="0 0 20 20" className={`h-4 w-4 transition ${isActive ? "translate-x-0.5 text-bosque" : "text-tinta/30"}`} fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M8 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Panel de subcategorías */}
            <div className="hidden flex-1 overflow-y-auto p-8 lg:block">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-musgo text-bosque">
                  <CategoryIcon slug={current.slug} className="h-7 w-7" />
                </span>
                <h3 className="text-2xl font-bold text-tinta">{current.name}</h3>
                <Link href={`/categoria/${current.slug}`} onClick={close} className="ml-auto text-sm font-semibold text-bosque hover:underline">
                  Ver todo {current.name.toLowerCase()} →
                </Link>
              </div>

              <div className="mt-6 flex gap-8">
                <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-7 xl:grid-cols-4">
                  {groups.map((g) => (
                    <div key={g.title}>
                      <Link href={`/categoria/${current.slug}`} onClick={close} className="font-bold text-tinta hover:text-bosque hover:underline">
                        {g.title}
                      </Link>
                      <ul className="mt-3 space-y-2">
                        {g.links.map((l) => (
                          <li key={l}>
                            <Link href={`/categoria/${current.slug}`} onClick={close} className="text-[15px] text-tinta/65 hover:text-bosque hover:underline">
                              {l}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {featured.length > 0 && (
                  <div className="hidden w-56 shrink-0 rounded-2xl bg-musgo p-4 2xl:block">
                    <p className="text-xs font-semibold uppercase tracking-widest text-bosque">Destacados</p>
                    <ul className="mt-3 space-y-3">
                      {featured.map((p) => (
                        <li key={p.id}>
                          <Link href={`/producto/${p.id}`} onClick={close} className="flex items-center gap-3 rounded-xl bg-white p-2 hover:shadow-md">
                            <ProductTile product={p} className="h-14 w-14 shrink-0" sizes="56px" />
                            <span className="text-sm leading-tight">
                              <span className="line-clamp-2 font-medium">{p.name}</span>
                              <span className="font-bold">{formatCLP(p.price)}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function Header() {
  const { count, subtotal, setOpen, notify } = useCart();

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Barra principal */}
      <div className="bg-bosque text-crema">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-x-5 gap-y-3 px-4 py-3 lg:flex-nowrap lg:px-8">
          <Link href="/" className="shrink-0" aria-label="Supermercado Yerco, inicio">
            <Logo />
          </Link>

          <div className="hidden shrink-0 lg:block">
            <DeliveryPicker />
          </div>

          <div className="order-last w-full lg:order-none lg:mx-auto lg:max-w-[720px] lg:flex-1">
            <SearchBox />
          </div>

          <div className="order-last w-full lg:hidden">
            <DeliveryPicker />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-5 lg:ml-0">
            <button onClick={() => notify("Tus compras frecuentes estarán disponibles al iniciar sesión")} className="hidden items-center gap-2 text-left 2xl:flex">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z" strokeLinejoin="round" />
              </svg>
              <span className="leading-tight">
                <span className="block text-sm text-crema/80">Vuelve a pedirlos</span>
                <span className="block font-bold">Tus productos</span>
              </span>
            </button>

            <button onClick={() => notify("El inicio de sesión no está activo en la maqueta")} className="flex items-center gap-2 text-left">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" strokeLinecap="round" />
              </svg>
              <span className="hidden leading-tight sm:block">
                <span className="block text-sm text-crema/80">Ingresar</span>
                <span className="block font-bold">Cuenta</span>
              </span>
            </button>

            <button onClick={() => setOpen(true)} className="relative flex flex-col items-center" aria-label={`Abrir carro, ${count} productos`}>
              <span className="relative">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 4h2l2.2 10.5a1.5 1.5 0 001.5 1.2h8.6a1.5 1.5 0 001.5-1.2L20.5 7H6.2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="9.5" cy="19.5" r="1.4" />
                  <circle cx="17" cy="19.5" r="1.4" />
                </svg>
                <span key={count} className="animate-pop absolute -right-3 -top-2.5 grid h-6 min-w-6 place-items-center rounded-full bg-copihue px-1 text-xs font-bold text-white ring-2 ring-bosque">
                  {count}
                </span>
              </span>
              <span className="text-sm font-semibold tabular-nums">{formatCLP(subtotal)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Barra de categorías */}
      <div className="relative border-b border-linea bg-musgo">
        <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 md:gap-6 lg:px-8">
          <CategoriesMenu />
          <span className="hidden h-6 w-px bg-bosque/40 md:block" />
          <nav className="no-scrollbar flex min-w-0 flex-1 items-center gap-6 overflow-x-auto whitespace-nowrap text-[15px]">
            <Link href="/ofertas" className="font-semibold text-copihue hover:underline">Ofertas</Link>
            {categories.map((c) => (
              <Link key={c.slug} href={`/categoria/${c.slug}`} className="text-tinta/85 hover:text-bosque hover:underline">
                {c.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

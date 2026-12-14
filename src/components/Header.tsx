"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { FREE_SHIPPING_FROM, branches, categories, formatCLP, normalize, products, searchProducts, searchSuggestions, subcategories } from "@/lib/data";
import { useCart } from "./CartProvider";
import { ProductTile } from "./ProductCard";
import { CategoryIcon } from "./CategoryIcon";
import { LogoBadge } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { DeliveryIcon } from "./DeliveryIcons";
import { ClockIcon } from "./FastDelivery";
import { InstagramIcon } from "./InstagramBadge";
import { useAccount } from "./AccountProvider";
import { OrderThumbs, ReorderButton, SignInForm } from "./account/Reorder";
import { formatOrderDate, orderTotal, orderUnits } from "@/lib/orders";

/** Cierra un popover al hacer clic fuera de él. */
function useClickOutside<T extends HTMLElement>(onOutside: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest?.("[data-proposal-ui]")) return; // las notas del modo propuesta no cierran menús
      if (ref.current && !ref.current.contains(target)) onOutside();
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

const RECENT_KEY = "yerko:busquedas";

function readRecent(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeRecent(list: string[]) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  } catch {}
}

/** Escribe el término resaltando en negrita lo que completa la sugerencia (como Jumbo/Lider). */
function Highlight({ term, q }: { term: string; q: string }) {
  const nt = normalize(term);
  const nq = normalize(q.trim());
  const i = nq ? nt.indexOf(nq) : -1;
  if (i < 0) return <span className="font-bold">{term}</span>;
  return (
    <span className="font-bold">
      {term.slice(0, i)}
      <span className="font-normal">{term.slice(i, i + nq.length)}</span>
      {term.slice(i + nq.length)}
    </span>
  );
}

const FillIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M18 18L6 6M6 15V6h9" />
  </svg>
);

function SearchBox() {
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useState<string[]>([]);
  const [dropTop, setDropTop] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const ref = useClickOutside<HTMLDivElement>(() => setFocused(false));

  const nq = normalize(q.trim());
  const recentShown = recent.filter((r) => !nq || normalize(r).startsWith(nq)).slice(0, nq ? 2 : 5);
  const suggestions = searchSuggestions(q, 8).filter((s) => !recentShown.some((r) => normalize(r) === normalize(s.term)));
  const terms = [...recentShown, ...suggestions.map((s) => s.term)];
  // Productos: primero los que tienen una palabra que empieza con lo escrito
  const startsWord = (text: string) => normalize(text).split(/\s+/).some((w) => w.startsWith(nq));
  const productHits =
    nq.length > 1
      ? searchProducts(q)
          .map((p, i) => ({ p, i, rank: startsWord(`${p.name} ${p.brand}`) ? 0 : 1 }))
          .sort((a, b) => a.rank - b.rank || a.i - b.i)
          .slice(0, 3)
          .map((x) => x.p)
      : [];
  const open = focused && (terms.length > 0 || nq.length > 1);

  const onFocus = () => {
    setRecent(readRecent());
    setFocused(true);
    setActive(-1);
    const r = formRef.current?.getBoundingClientRect();
    if (r) setDropTop(r.bottom + 8);
  };

  const search = (term: string) => {
    const t = term.trim();
    if (!t) return;
    const next = [t, ...readRecent().filter((r) => normalize(r) !== normalize(t))].slice(0, 8);
    writeRecent(next);
    setRecent(next);
    setQ(t);
    setFocused(false);
    inputRef.current?.blur();
    router.push(`/buscar?q=${encodeURIComponent(t)}`);
  };

  const removeRecent = (term: string) => {
    const next = readRecent().filter((r) => r !== term);
    writeRecent(next);
    setRecent(next);
    inputRef.current?.focus();
  };

  const fill = (term: string) => {
    setQ(term + " ");
    setActive(-1);
    inputRef.current?.focus();
  };

  const goProduct = (id: string) => {
    router.push(`/producto/${id}`);
    setFocused(false);
    setQ("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % terms.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? terms.length - 1 : a - 1));
    } else if (e.key === "Escape") {
      setFocused(false);
      inputRef.current?.blur();
    } else if (e.key === "Tab" && active >= 0) {
      e.preventDefault();
      fill(terms[active]);
    }
  };

  const fuzzy = suggestions.find((s) => s.fuzzy);

  return (
    <div ref={ref} data-note="buscador" className="relative w-full">
      <form
        ref={formRef}
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          search(active >= 0 ? terms[active] : q);
        }}
      >
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(-1);
            setFocused(true);
          }}
          onFocus={onFocus}
          onKeyDown={onKeyDown}
          placeholder="Buscar en Yerko…"
          role="combobox"
          aria-expanded={open}
          aria-controls="sugerencias-busqueda"
          aria-autocomplete="list"
          autoComplete="off"
          enterKeyHint="search"
          className={`h-12 w-full rounded-full bg-white pl-4 ${q ? "pr-24" : "pr-11"} text-base text-tinta shadow-sm outline-none ring-1 ring-tinta/10 placeholder:text-sm placeholder:text-tinta/50 focus:ring-4 focus:ring-copihue/30 lg:h-[52px] lg:pl-6 lg:placeholder:text-base`}
        />
        {q && (
          <button
            type="button"
            onClick={() => {
              setQ("");
              inputRef.current?.focus();
            }}
            aria-label="Borrar búsqueda"
            className="absolute right-12 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-tinta/70 hover:bg-black/5 lg:right-14"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        )}
        <button
          type="submit"
          aria-label="Buscar"
          className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-copihue text-white transition hover:bg-copihue-dark lg:h-10 lg:w-10"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
        </button>
      </form>

      {open && (
        <div
          id="sugerencias-busqueda"
          style={{ "--dd-top": `${dropTop}px` } as React.CSSProperties}
          className="animate-pop-in fixed inset-x-3 top-[var(--dd-top)] z-50 max-h-[75vh] origin-top overflow-y-auto overscroll-contain rounded-2xl border border-linea bg-white text-tinta shadow-xl lg:absolute lg:inset-x-0 lg:top-full lg:mt-2"
        >
          {fuzzy && (
            <p className="px-5 pt-4 text-sm text-tinta/60">
              ¿Quisiste decir <button onClick={() => search(fuzzy.term)} className="font-bold text-copihue underline underline-offset-2">{fuzzy.term}</button>?
            </p>
          )}

          {terms.length > 0 && (
            <ul role="listbox" className="py-1">
              {terms.map((t, i) => {
                const isRecent = i < recentShown.length;
                return (
                  <li
                    key={`${isRecent ? "r" : "s"}-${t}`}
                    role="option"
                    aria-selected={active === i}
                    className={`mx-2 flex items-center border-b border-linea last:border-b-0 ${active === i ? "rounded-lg bg-[#f1f1ef]" : ""}`}
                    onMouseEnter={() => setActive(i)}
                  >
                    <button onClick={() => search(t)} className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left text-[17px]">
                      {isRecent && (
                        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-tinta/70" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-label="Búsqueda reciente">
                          <path d="M3.5 12a8.5 8.5 0 102.5-6M3.5 4v4h4" />
                          <path d="M12 8v4.5l3 2" />
                        </svg>
                      )}
                      <span className="truncate">{isRecent ? <span className="font-bold">{t}</span> : <Highlight term={t} q={q} />}</span>
                    </button>
                    {isRecent ? (
                      <button onClick={() => removeRecent(t)} aria-label={`Quitar “${t}” del historial`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-tinta/70 hover:bg-black/5">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                      </button>
                    ) : (
                      <button onClick={() => fill(t)} aria-label={`Completar con “${t}”`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-tinta/70 hover:bg-black/5">
                        <FillIcon />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {productHits.length > 0 && (
            <div className="border-t border-linea pb-1 pt-3">
              <p className="px-5 text-xs font-semibold uppercase tracking-widest text-tinta/50">Productos</p>
              {productHits.map((p) => (
                <button key={p.id} onClick={() => goProduct(p.id)} className="flex w-full items-center gap-3 px-5 py-2 text-left hover:bg-[#f1f1ef]">
                  <ProductTile product={p} className="h-11 w-11 shrink-0 text-xl" sizes="44px" />
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="block truncate font-medium">{p.name}</span>
                    <span className="text-tinta/50">{p.brand} · {p.unit}</span>
                  </span>
                  <span className="text-sm font-semibold">{formatCLP(p.price)}</span>
                </button>
              ))}
            </div>
          )}

          {nq.length > 1 && (
            productHits.length === 0 && terms.length === 0 ? (
              <p className="p-5 text-sm text-tinta/60">No encontramos “{q.trim()}”. Prueba con otra palabra.</p>
            ) : (
              <button onClick={() => search(q)} className="w-full border-t border-linea px-5 py-3.5 text-left text-sm font-semibold text-copihue hover:bg-[#f1f1ef]">
                Ver todos los resultados para “{q.trim()}” →
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}

function DeliveryPicker({ bar = false }: { bar?: boolean }) {
  const { branch, setBranch, delivery, setDelivery } = useCart();
  const [open, setOpen] = useState(false);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));

  return (
    <div ref={ref} data-note="entrega" className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={
          bar
            ? "flex w-full items-center gap-3 py-2.5 text-left"
            : "flex h-14 w-auto items-center gap-2.5 rounded-full bg-white/70 py-2 pl-2 pr-4 text-left text-tinta shadow-sm transition hover:bg-white"
        }
      >
        <span className={`grid shrink-0 place-items-center rounded-full bg-white shadow-sm ring-2 ring-sol ${bar ? "h-9 w-9" : "h-10 w-10"}`}>
          <DeliveryIcon type={delivery} className={bar ? "h-6 w-6" : "h-7 w-7"} />
        </span>
        <span className="flex-1 leading-tight">
          <span className="block text-sm font-bold">¿Cómo quieres tu pedido?</span>
          <span className="flex items-center gap-1 text-[13px] text-tinta/70">
            {delivery === "despacho" ? (
              <>
                <ClockIcon className="h-4 w-4 shrink-0" />
                <b className="font-semibold text-bosque">Llega en menos de 3 h</b>
              </>
            ) : (
              "Retiro en 2 h"
            )}
            <span className="truncate">· {branch}</span>
          </span>
        </span>
        <Chevron open={open} />
      </button>

      {open && (
        <div className={`animate-pop-in absolute top-full z-50 mt-2 origin-top rounded-2xl bg-white p-4 text-tinta shadow-xl ${bar ? "inset-x-0 mx-auto w-full max-w-md" : "left-0 w-80"}`}>
          <p className="text-sm font-semibold">Tipo de entrega</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["despacho", "retiro"] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDelivery(d)}
                className={`rounded-xl border-2 p-3 text-left text-sm transition ${delivery === d ? "border-copihue bg-sol/15" : "border-linea hover:border-copihue/40"}`}
              >
                <DeliveryIcon type={d} className="h-9 w-10" />
                <span className="mt-1 block font-semibold">{d === "despacho" ? "Despacho" : "Retiro en tienda"}</span>
                {d === "despacho" ? (
                  <span className="mt-1 flex w-fit items-center gap-1 rounded-full bg-sol px-2 py-0.5 text-[11px] font-bold text-tinta">
                    <ClockIcon className="h-3.5 w-3.5" mono />
                    Menos de 3 h
                  </span>
                ) : (
                  <span className="mt-1 block text-[11px] font-semibold text-tinta/55">Listo en 2 h · gratis</span>
                )}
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

const UserIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" strokeLinecap="round" />
  </svg>
);

/** Cuenta de cliente: ingreso y, con sesión, el último pedido listo para repetir. */
function AccountMenu() {
  const { customer, orders, signOut } = useAccount();
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(0);
  const close = useCallback(() => setOpen(false), []);
  const ref = useClickOutside<HTMLDivElement>(close);
  const last = orders[0];

  return (
    <div ref={ref} data-note="cuenta" className="relative">
      <button
        onClick={() => {
          setTop((ref.current?.getBoundingClientRect().bottom ?? 0) + 12);
          setOpen(!open);
        }}
        aria-expanded={open}
        className="flex items-center gap-2 text-left"
      >
        {customer ? (
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-bosque font-display text-lg font-extrabold text-sol">
            {customer.name[0]}
            {last && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-copihue ring-2 ring-sol" />}
          </span>
        ) : (
          <UserIcon />
        )}
        <span className="hidden leading-tight md:block">
          <span className="block text-sm text-tinta/70">{customer ? `Hola, ${customer.name}` : "Ingresar"}</span>
          <span className="block font-bold">{customer ? "Mi cuenta" : "Cuenta"}</span>
        </span>
      </button>

      {open && (
        <div
          style={{ "--acc-top": `${top}px` } as React.CSSProperties}
          className="animate-pop-in fixed inset-x-4 top-[var(--acc-top)] z-50 mx-auto max-w-[22rem] origin-top rounded-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mx-0 sm:mt-3 sm:w-[22rem] sm:origin-top-right bg-white p-5 text-tinta shadow-xl ring-1 ring-black/5">
          {customer ? (
            <>
              <p className="font-display text-xl font-extrabold">Hola, {customer.name} 👋</p>
              <p className="truncate text-xs text-tinta/55">{customer.email}</p>
              {last && (
                <div className="mt-4 rounded-xl bg-crema p-4 ring-1 ring-linea">
                  <p className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold">Tu último pedido</span>
                    <span className="text-xs text-tinta/55">#{last.id} · {formatOrderDate(last.date)}</span>
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <OrderThumbs order={last} max={4} size="h-11 w-11" />
                    <span className="text-right text-sm leading-tight">
                      <b className="block">{formatCLP(orderTotal(last))}</b>
                      <span className="text-xs text-tinta/55">{orderUnits(last)} productos</span>
                    </span>
                  </div>
                  <ReorderButton order={last} size="md" className="mt-4 w-full" />
                </div>
              )}
              <nav className="mt-3 divide-y divide-linea text-sm">
                <Link href="/cuenta" onClick={close} className="flex items-center justify-between py-2.5 hover:text-bosque">
                  Mis pedidos <span className="text-tinta/40">→</span>
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    close();
                  }}
                  className="w-full py-2.5 text-left text-tinta/60 hover:text-tinta"
                >
                  Cerrar sesión
                </button>
              </nav>
            </>
          ) : (
            <>
              <p className="font-display text-xl font-extrabold">Ingresa a tu cuenta</p>
              <p className="mt-1 text-sm text-tinta/65">Repite tus pedidos en un clic y revisa tu historial de compras.</p>
              <div className="mt-4">
                <SignInForm />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function CategoriesMenu({ onMobile }: { onMobile: () => void }) {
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
        data-note="megamenu"
        onClick={() => (window.matchMedia("(min-width: 64rem)").matches ? setOpen(!open) : onMobile())}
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
          <div className="animate-fade-in fixed inset-x-0 bottom-0 top-[var(--header-h,0px)] -z-10 bg-tinta/30 backdrop-blur-[2px]" onClick={close} aria-hidden />
          <div data-note="megamenu" data-note-layer className="animate-pop-in absolute inset-x-4 top-full z-50 mt-1 flex max-h-[75vh] origin-top overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-linea lg:inset-x-8">
            {/* Columna de categorías */}
            <ul className="w-full shrink-0 overflow-y-auto border-r border-linea py-3 lg:w-80">
              <li>
                <Link href="/ofertas" onClick={close} className="mx-3 flex items-center gap-4 rounded-xl px-3 py-3 font-semibold text-copihue hover:bg-musgo">
                  <CategoryIcon slug="ofertas" className="h-7 w-7 shrink-0" />
                  Ofertas
                </Link>
              </li>
              <li>
                <Link href="/kits" onClick={close} className="mx-3 flex items-center gap-4 rounded-xl px-3 py-3 font-semibold text-bosque hover:bg-musgo">
                  <CategoryIcon slug="kits" className="h-7 w-7 shrink-0" />
                  Kits listos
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
  const { count, subtotal, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  // Rebote del carro cuando le llega un producto "volando" (ver flyToCart)
  const [bump, setBump] = useState(0);
  useEffect(() => {
    const onLand = () => setBump((n) => n + 1);
    window.addEventListener("cart:land", onLand);
    return () => window.removeEventListener("cart:land", onLand);
  }, []);

  return (
    <header className="sticky top-0 z-[45] shadow-sm">
      <MobileMenu open={menuOpen} onClose={closeMenu} />
      {/* Barra principal */}
      <div className="bg-sol text-tinta">
        <div className="shell flex items-center gap-2 py-2.5 sm:gap-5">
          {/* Menú (solo móvil): abre las categorías */}
          <button
            data-note="menu-movil"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú de categorías"
            aria-expanded={menuOpen}
            className="-ml-1 grid h-10 w-10 shrink-0 place-items-center rounded-full transition hover:bg-black/5 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 6.5h16M4 12h16M4 17.5h16" />
            </svg>
          </button>

          <Link href="/" className="shrink-0" aria-label="Yerko Mayorista, inicio">
            <LogoBadge priority className="h-12 w-12 sm:h-[68px] sm:w-[68px]" />
          </Link>

          <div className="hidden shrink-0 lg:block">
            <DeliveryPicker />
          </div>

          <div className="min-w-0 flex-1 lg:mx-auto lg:max-w-[720px]">
            <SearchBox />
          </div>

          <div className="flex shrink-0 items-center gap-5">
            <Link href="/cuenta" className="hidden items-center gap-2 text-left 2xl:flex">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z" strokeLinejoin="round" />
              </svg>
              <span className="leading-tight">
                <span className="block text-sm text-tinta/70">Vuelve a pedirlos</span>
                <span className="block font-bold">Tus productos</span>
              </span>
            </Link>

            <AccountMenu />

            <button data-note="carro" onClick={() => setOpen(true)} className="relative flex flex-col items-center" aria-label={`Abrir carro, ${count} productos`}>
              <span key={`bump-${bump}`} data-cart-target className={`relative ${bump ? "animate-cart-bump" : ""}`}>
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 4h2l2.2 10.5a1.5 1.5 0 001.5 1.2h8.6a1.5 1.5 0 001.5-1.2L20.5 7H6.2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="9.5" cy="19.5" r="1.4" />
                  <circle cx="17" cy="19.5" r="1.4" />
                </svg>
                <span key={count} className="animate-pop absolute -right-3 -top-2.5 grid h-6 min-w-6 place-items-center rounded-full bg-copihue px-1 text-xs font-bold text-white ring-2 ring-sol">
                  {count}
                </span>
              </span>
              <span className="text-xs font-semibold tabular-nums sm:text-sm">{formatCLP(subtotal)}</span>
              {count > 0 && (
                <span
                  className="mt-0.5 block h-1 w-full min-w-12 overflow-hidden rounded-full bg-tinta/15"
                  title={
                    subtotal >= FREE_SHIPPING_FROM
                      ? "¡Tienes despacho gratis!"
                      : `Te faltan ${formatCLP(FREE_SHIPPING_FROM - subtotal)} para despacho gratis`
                  }
                >
                  <span
                    className={`block h-full rounded-full transition-all duration-500 ${subtotal >= FREE_SHIPPING_FROM ? "bg-bosque" : "bg-copihue"}`}
                    style={{ width: `${Math.min(subtotal / FREE_SHIPPING_FROM, 1) * 100}%` }}
                  />
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Entrega (solo móvil): franja a todo el ancho */}
        <div className="border-t border-tinta/10 lg:hidden">
          <div className="shell">
            <DeliveryPicker bar />
          </div>
        </div>
      </div>

      {/* Barra de categorías */}
      <div className="relative border-b border-linea bg-white">
        <div className="shell flex items-center gap-4 md:gap-6">
          <CategoriesMenu onMobile={openMenu} />
          <span className="hidden h-6 w-px bg-bosque/40 md:block" />
          <nav className="no-scrollbar flex min-w-0 flex-1 items-center gap-6 overflow-x-auto whitespace-nowrap text-[15px]">
            <Link href="/ofertas" className="font-semibold text-copihue hover:underline">Ofertas</Link>
            <Link href="/kits" className="font-semibold text-bosque hover:underline">Kits listos</Link>
            <Link href="/visto-en-instagram" className="flex items-center gap-1.5 font-semibold text-tinta hover:underline">
              <InstagramIcon className="h-4 w-4" />
              Visto en Instagram
            </Link>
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

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, discountPct, normalize, offInfo, rating, subcategories, subcategoryOf, type Product } from "@/lib/data";
import { ProductCard } from "./ProductCard";

type Sort = "recomendados" | "precio-asc" | "precio-desc" | "descuento" | "valorados";

const sortOptions: { id: Sort; label: string }[] = [
  { id: "recomendados", label: "Recomendados" },
  { id: "descuento", label: "Mayor descuento" },
  { id: "precio-desc", label: "Mayor precio" },
  { id: "precio-asc", label: "Menor precio" },
  { id: "valorados", label: "Mejor valorados" },
];

const FiltersIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
    <path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" />
    <circle cx="15" cy="7" r="2" />
    <circle cx="9" cy="12" r="2" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);

const priceRanges = [
  { id: "0-1000", label: "Hasta $1.000", min: 0, max: 1000 },
  { id: "1000-3000", label: "$1.000 a $3.000", min: 1000, max: 3000 },
  { id: "3000-7000", label: "$3.000 a $7.000", min: 3000, max: 7000 },
  { id: "7000+", label: "Más de $7.000", min: 7000, max: Infinity },
];

const nutriColors: Record<string, string> = { a: "#038141", b: "#85bb2f", c: "#fecb02", d: "#ee8100", e: "#e63e11" };

/** Facetas con datos de Open Food Facts. */
const nutrientFilters = [
  { id: "sugars", label: "Bajo en azúcares" },
  { id: "salt", label: "Bajo en sal" },
  { id: "satFat", label: "Bajo en grasas saturadas" },
  { id: "fat", label: "Bajo en grasas totales" },
] as const;

const dietFilters = [
  { id: "sin-gluten", label: "Sin gluten" },
  { id: "sin-lactosa", label: "Sin lactosa" },
  { id: "vegano", label: "Vegano" },
  { id: "vegetariano", label: "Vegetariano" },
  { id: "sin-palma", label: "Sin aceite de palma" },
  { id: "integral", label: "Integral" },
  { id: "fibra", label: "Fuente de fibra" },
];

function formatOf(p: Product) {
  const u = p.unit.toLowerCase();
  if (/\b(ml|l|lt|cc)\b/.test(u)) return "Líquidos (ml / L)";
  if (/\b(g|kg)\b/.test(u)) return "Por peso (g / kg)";
  return "Por unidad";
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-lg border border-linea bg-white px-5 py-4 text-lg">
      {label}
      <span className="relative">
        <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="block h-8 w-14 rounded-full bg-linea transition peer-checked:bg-copihue peer-focus-visible:ring-4 peer-focus-visible:ring-copihue/20" />
        <span className="absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow transition peer-checked:translate-x-6" />
      </span>
    </label>
  );
}

function FilterSection({ title, children, defaultOpen = false, active = 0 }: { title: string; children: React.ReactNode; defaultOpen?: boolean; active?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-linea">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="relative flex w-full items-center justify-between py-5 text-left text-xl font-bold text-tinta">
        <span>
          {title}
          {active > 0 && <span className="ml-2 rounded-full bg-copihue px-2 py-0.5 align-middle text-xs font-bold text-white">{active}</span>}
        </span>
        <span className="text-3xl font-light leading-none text-copihue">{open ? "−" : "+"}</span>
        {open && <span className="absolute bottom-0 left-0 h-1 w-1/2 rounded-full bg-copihue" />}
      </button>
      {open && <div className="pb-5 pt-3">{children}</div>}
    </div>
  );
}

function Check({ label, count, checked, onChange }: { label: React.ReactNode; count?: number; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-4 py-2 text-lg text-tinta/85">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-6 w-6 shrink-0 cursor-pointer rounded-md accent-copihue" />
      <span className="flex items-center gap-2">
        {label}
        {count !== undefined && <span className="text-tinta/60">({count})</span>}
      </span>
    </label>
  );
}

type Pill = { key: string; label: string; active: boolean; toggle: () => void };

function PillRow({ pills, className = "" }: { pills: Pill[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const pill = (active: boolean) =>
    `shrink-0 rounded-full border-2 px-5 py-2 text-base font-medium transition lg:px-6 lg:py-2.5 lg:text-lg ${active ? "border-copihue bg-copihue text-white" : "border-tinta/70 bg-white text-tinta hover:border-copihue hover:text-copihue"}`;
  return (
    <div className={`relative min-w-0 flex-1 ${className}`}>
      <div ref={ref} className="no-scrollbar flex gap-2.5 overflow-x-auto scroll-smooth pr-14 lg:gap-3">
        {pills.map((c) => (
          <button key={c.key} onClick={c.toggle} className={pill(c.active)}>
            {c.label}
          </button>
        ))}
      </div>
      <button
        onClick={() => ref.current?.scrollBy({ left: 260, behavior: "smooth" })}
        aria-label="Ver más"
        className="absolute right-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-tinta/70 bg-white shadow-[-16px_0_16px_white] lg:h-12 lg:w-12"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14m-6-6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}

const toggleIn = (set: Set<string>, v: string) => {
  const next = new Set(set);
  if (next.has(v)) next.delete(v);
  else next.add(v);
  return next;
};

export type Crumb = { label: string; href?: string };

export function CatalogBrowser({
  title,
  items,
  crumbs,
  showBack = false,
  showCategories = false,
}: {
  title: React.ReactNode;
  items: Product[];
  crumbs?: Crumb[];
  showBack?: boolean;
  /** Muestra la faceta y las píldoras de categoría (búsqueda y ofertas). */
  showCategories?: boolean;
}) {
  const router = useRouter();

  const [sort, setSort] = useState<Sort>("recomendados");
  const [onlyLocal, setOnlyLocal] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [brands, setBrands] = useState<Set<string>>(new Set());
  const [brandQuery, setBrandQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const [price, setPrice] = useState<string | null>(null);
  const [nutri, setNutri] = useState<Set<string>>(new Set());
  const [nutrients, setNutrients] = useState<Set<string>>(new Set());
  const [diets, setDiets] = useState<Set<string>>(new Set());
  const [formats, setFormats] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);

  const clearAll = () => {
    setOnlyLocal(false);
    setOnlyOffers(false);
    setBrands(new Set());
    setCategory(null);
    setSub(null);
    setPrice(null);
    setNutri(new Set());
    setNutrients(new Set());
    setDiets(new Set());
    setFormats(new Set());
  };

  // Reinicia filtros cuando cambia el listado (nueva búsqueda o categoría)
  const [lastItems, setLastItems] = useState(items);
  if (items !== lastItems) {
    setLastItems(items);
    clearAll();
  }

  useEffect(() => {
    if (!showFilters) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShowFilters(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [showFilters]);

  const count = (fn: (p: Product) => boolean) => items.filter(fn).length;

  const brandCounts = useMemo(() => {
    const m = new Map<string, number>();
    items.forEach((p) => m.set(p.brand, (m.get(p.brand) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [items]);

  const itemCategories = categories.filter((c) => items.some((p) => p.category === c.slug));
  // Subcategorías presentes, en el orden del mega menú
  const subOrder = Object.values(subcategories).flat().map((g) => g.title);
  const itemSubs = subOrder.filter((t) => items.some((p) => subcategoryOf(p) === t));
  const formatOptions = [...new Set(items.map(formatOf))];

  const results = useMemo(() => {
    const range = priceRanges.find((r) => r.id === price);
    const r = items.filter((p) => {
      const o = offInfo(p);
      return (
        (!onlyLocal || p.local) &&
        (!onlyOffers || p.oldPrice) &&
        (brands.size === 0 || brands.has(p.brand)) &&
        (!category || p.category === category) &&
        (!sub || subcategoryOf(p) === sub) &&
        (!range || (p.price >= range.min && p.price < range.max)) &&
        (nutri.size === 0 || (o.ns && nutri.has(o.ns))) &&
        [...nutrients].every((n) => o.lv?.[n as keyof NonNullable<typeof o.lv>] === "low") &&
        [...diets].every((d) => o.tags?.includes(d)) &&
        (formats.size === 0 || formats.has(formatOf(p)))
      );
    });
    const sorted = [...r];
    if (sort === "precio-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "precio-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "descuento") sorted.sort((a, b) => discountPct(b) - discountPct(a));
    if (sort === "valorados") sorted.sort((a, b) => Number(rating(b)) - Number(rating(a)));
    return sorted;
  }, [items, onlyLocal, onlyOffers, brands, category, sub, price, nutri, nutrients, diets, formats, sort]);

  const activeFilters =
    (onlyLocal ? 1 : 0) + (onlyOffers ? 1 : 0) + brands.size + (category ? 1 : 0) + (sub ? 1 : 0) + (price ? 1 : 0) + nutri.size + nutrients.size + diets.size + formats.size;

  const nutriOptions = (["a", "b", "c", "d", "e"] as const).map((g) => ({ g, n: count((p) => offInfo(p).ns === g) })).filter((x) => x.n > 0);
  const nutrientOptions = nutrientFilters.map((f) => ({ ...f, n: count((p) => offInfo(p).lv?.[f.id] === "low") })).filter((x) => x.n > 0);
  const dietOptions = dietFilters.map((f) => ({ ...f, n: count((p) => !!offInfo(p).tags?.includes(f.id)) })).filter((x) => x.n > 0);

  // Píldoras: categorías en búsqueda/ofertas; subcategorías dentro de una categoría
  const pills: Pill[] = showCategories
    ? itemCategories.length > 1
      ? itemCategories.map((c) => ({ key: c.slug, label: c.name, active: category === c.slug, toggle: () => setCategory(category === c.slug ? null : c.slug) }))
      : []
    : itemSubs.length > 1
      ? itemSubs.map((t) => ({ key: t, label: t, active: sub === t, toggle: () => setSub(sub === t ? null : t) }))
      : [];

  /** Contenido de filtros: se usa en la barra lateral (escritorio) y en el drawer (móvil). */
  const filtersPanel = (
    <>
      <FilterSection title="Marcas" defaultOpen active={brands.size}>
        <input
          value={brandQuery}
          onChange={(e) => setBrandQuery(e.target.value)}
          placeholder="Buscar"
          className="mb-2 h-12 w-full rounded-lg border-2 border-linea px-4 text-lg outline-none focus:border-copihue"
        />
        <div className="max-h-64 overflow-y-auto pr-2">
          {brandCounts
            .filter(([b]) => normalize(b).includes(normalize(brandQuery)))
            .map(([b, n]) => (
              <Check key={b} label={b} count={n} checked={brands.has(b)} onChange={() => setBrands(toggleIn(brands, b))} />
            ))}
          {brandCounts.length === 0 && <p className="text-tinta/50">Sin marcas</p>}
        </div>
      </FilterSection>

      {showCategories && itemCategories.length > 1 && (
        <FilterSection title="Categoría" active={category ? 1 : 0}>
          {itemCategories.map((c) => (
            <Check
              key={c.slug}
              label={c.name}
              count={count((p) => p.category === c.slug)}
              checked={category === c.slug}
              onChange={() => setCategory(category === c.slug ? null : c.slug)}
            />
          ))}
        </FilterSection>
      )}

      {!showCategories && itemSubs.length > 1 && (
        <FilterSection title="Tipo de producto" active={sub ? 1 : 0}>
          {itemSubs.map((t) => (
            <Check key={t} label={t} count={count((p) => subcategoryOf(p) === t)} checked={sub === t} onChange={() => setSub(sub === t ? null : t)} />
          ))}
        </FilterSection>
      )}

      <FilterSection title="Precio" active={price ? 1 : 0}>
        {priceRanges.map((r) => (
          <Check
            key={r.id}
            label={r.label}
            count={count((p) => p.price >= r.min && p.price < r.max)}
            checked={price === r.id}
            onChange={() => setPrice(price === r.id ? null : r.id)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Formato" active={formats.size}>
        {formatOptions.map((f) => (
          <Check key={f} label={f} count={count((p) => formatOf(p) === f)} checked={formats.has(f)} onChange={() => setFormats(toggleIn(formats, f))} />
        ))}
      </FilterSection>

      {nutriOptions.length > 0 && (
        <FilterSection title="Nutri-Score" active={nutri.size}>
          {nutriOptions.map(({ g, n }) => (
            <Check
              key={g}
              label={
                <span className="grid h-7 w-7 place-items-center rounded-md text-base font-black uppercase text-white" style={{ background: nutriColors[g] }}>
                  {g}
                </span>
              }
              count={n}
              checked={nutri.has(g)}
              onChange={() => setNutri(toggleIn(nutri, g))}
            />
          ))}
        </FilterSection>
      )}

      {nutrientOptions.length > 0 && (
        <FilterSection title="Nutrientes" active={nutrients.size}>
          {nutrientOptions.map((f) => (
            <Check key={f.id} label={f.label} count={f.n} checked={nutrients.has(f.id)} onChange={() => setNutrients(toggleIn(nutrients, f.id))} />
          ))}
        </FilterSection>
      )}

      {dietOptions.length > 0 && (
        <FilterSection title="Condiciones alimentarias" active={diets.size}>
          {dietOptions.map((f) => (
            <Check key={f.id} label={f.label} count={f.n} checked={diets.has(f.id)} onChange={() => setDiets(toggleIn(diets, f.id))} />
          ))}
        </FilterSection>
      )}

      <p className="mt-6 text-xs leading-relaxed text-tinta/50">
        Nutri-Score, nutrientes y condiciones alimentarias según{" "}
        <a href="https://world.openfoodfacts.org" target="_blank" rel="noreferrer" className="underline">Open Food Facts</a>.
      </p>
    </>
  );

  const toggles = (
    <div className="space-y-3">
      <Toggle label="Hecho en Chile" checked={onlyLocal} onChange={setOnlyLocal} />
      <Toggle label="Solo ofertas" checked={onlyOffers} onChange={setOnlyOffers} />
    </div>
  );

  return (
    <div className="bg-white">
      <div className="shell pb-16 pt-6 lg:pt-8">
        {crumbs && (
          <nav className="mb-6 flex flex-wrap items-center text-base lg:text-lg">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center">
                {i > 0 && <span className="mx-3 h-5 w-px bg-tinta/25" />}
                {c.href ? (
                  <Link href={c.href} className="text-tinta hover:underline">{c.label}</Link>
                ) : (
                  <span className="text-tinta/55">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Encabezado */}
        <div className="flex flex-col gap-4 border-b-2 border-linea lg:flex-row lg:items-end lg:justify-between">
          <div className="relative -mb-[2px] flex items-baseline gap-4 pb-3 lg:gap-5 lg:pb-4">
            <h1 className="font-display text-2xl font-bold text-tinta md:text-4xl">{title}</h1>
            <p className="whitespace-nowrap text-base text-tinta/80 lg:text-lg">
              {results.length} {results.length === 1 ? "producto" : "productos"}
            </p>
            <span className="absolute bottom-0 left-0 h-1 w-full rounded-full bg-copihue" />
          </div>
          <label className="hidden items-center gap-4 pb-4 lg:flex">
            <span className="text-lg font-bold">Ordenar</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-14 w-72 cursor-pointer rounded-lg border-2 border-linea bg-white px-4 text-lg text-tinta/80 outline-none focus:border-copihue"
            >
              {sortOptions.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </select>
          </label>
        </div>

        {/* Barra móvil: botón de filtros + píldoras */}
        <div className="mt-5 flex items-center gap-3 lg:hidden">
          <button
            onClick={() => setShowFilters(true)}
            aria-label="Abrir filtros"
            className="relative flex h-12 shrink-0 items-center gap-2 rounded-full border-2 border-tinta/40 bg-[#f3f3f1] px-4 text-tinta"
          >
            <FiltersIcon />
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {activeFilters > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-copihue px-1 text-xs font-bold text-white">{activeFilters}</span>
            )}
          </button>
          {pills.length > 0 && <PillRow pills={pills} />}
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-10">
          {/* Barra lateral de filtros (escritorio) */}
          <aside className="hidden lg:block">
            {showBack && (
              <button onClick={() => router.back()} className="mb-4 flex items-center gap-3 text-xl text-tinta">
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="underline underline-offset-4">Volver</span>
              </button>
            )}
            {filtersPanel}
            <div className="mt-6">{toggles}</div>
            {activeFilters > 0 && (
              <button onClick={clearAll} className="mt-6 w-full rounded-full border-2 border-copihue py-3 font-semibold text-copihue hover:bg-sol/15">
                Limpiar filtros ({activeFilters})
              </button>
            )}
          </aside>

          {/* Resultados */}
          <section className="min-w-0">
            {showCategories && pills.length > 0 && <PillRow pills={pills} className="mb-8 hidden lg:block" />}

            {results.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed border-linea p-12 text-center">
                <p className="text-2xl font-bold">No encontramos productos</p>
                <p className="mt-2 text-tinta/60">Prueba quitando algunos filtros o con palabras más generales.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {activeFilters > 0 && (
                    <button onClick={clearAll} className="rounded-full bg-copihue px-6 py-3 font-semibold text-white">Quitar filtros</button>
                  )}
                  <Link href="/ofertas" className="rounded-full border-2 border-copihue px-6 py-3 font-semibold text-copihue">Ver ofertas</Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-12 xl:grid-cols-4">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} badge />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Drawer de filtros (móvil) */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${showFilters ? "" : "pointer-events-none"}`} aria-hidden={!showFilters}>
        <div
          onClick={() => setShowFilters(false)}
          className={`absolute inset-0 bg-tinta/45 transition-opacity duration-300 ${showFilters ? "opacity-100" : "opacity-0"}`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filtros"
          className={`absolute inset-y-0 left-0 flex w-[88%] max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${showFilters ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between px-6 pb-2 pt-6">
            <p className="text-2xl font-bold text-tinta">Filtros</p>
            <button onClick={() => setShowFilters(false)} aria-label="Cerrar filtros" className="-mr-2 grid h-11 w-11 place-items-center rounded-full hover:bg-black/5">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6">
            <p className="mt-4 text-xl font-bold text-tinta">Ordenar por</p>
            <div className="mt-3 space-y-1">
              {sortOptions.map((o) => (
                <label key={o.id} className="flex cursor-pointer items-center gap-4 py-2.5 text-lg text-tinta">
                  <input
                    type="radio"
                    name="orden-movil"
                    checked={sort === o.id}
                    onChange={() => setSort(o.id)}
                    className="h-7 w-7 shrink-0 cursor-pointer accent-copihue"
                  />
                  {o.label}
                </label>
              ))}
            </div>
            <div className="mt-6">{toggles}</div>
            <div className="mt-2">{filtersPanel}</div>
          </div>

          <div className="border-t border-linea bg-white px-6 pb-5 pt-4">
            <button onClick={() => setShowFilters(false)} className="h-14 w-full rounded-xl bg-copihue text-lg font-bold text-white transition hover:bg-copihue-dark">
              Aplicar · ver {results.length} {results.length === 1 ? "producto" : "productos"}
            </button>
            <button onClick={clearAll} className="mt-3 w-full py-2 text-lg font-semibold text-copihue disabled:opacity-40" disabled={activeFilters === 0}>
              Limpiar filtros
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

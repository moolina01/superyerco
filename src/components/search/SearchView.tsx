"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { categories, discountPct, normalize, rating, searchProducts, type Product } from "@/lib/data";
import { ProductCard } from "../ProductCard";

type Sort = "recomendados" | "precio-asc" | "precio-desc" | "descuento" | "valorados";

const priceRanges = [
  { id: "0-1000", label: "Hasta $1.000", min: 0, max: 1000 },
  { id: "1000-3000", label: "$1.000 a $3.000", min: 1000, max: 3000 },
  { id: "3000-7000", label: "$3.000 a $7.000", min: 3000, max: 7000 },
  { id: "7000+", label: "Más de $7.000", min: 7000, max: Infinity },
];

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-lg border border-linea bg-white px-6 py-5 text-lg">
      {label}
      <span className="relative">
        <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="block h-9 w-16 rounded-full bg-linea transition peer-checked:bg-bosque peer-focus-visible:ring-4 peer-focus-visible:ring-bosque/20" />
        <span className="absolute left-1 top-1 h-7 w-7 rounded-full bg-white shadow transition peer-checked:translate-x-7" />
      </span>
    </label>
  );
}

function FilterSection({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-linea">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="relative flex w-full items-center justify-between py-6 text-left text-xl font-bold text-tinta">
        {title}
        <span className="text-3xl font-light leading-none text-bosque">{open ? "−" : "+"}</span>
        {open && <span className="absolute bottom-0 left-0 h-1 w-1/2 rounded-full bg-bosque" />}
      </button>
      {open && <div className="pb-6 pt-4">{children}</div>}
    </div>
  );
}

function Check({ label, count, checked, onChange }: { label: string; count?: number; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-4 py-2.5 text-lg text-tinta/85">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-7 w-7 shrink-0 cursor-pointer rounded-md accent-bosque" />
      <span>
        {label}
        {count !== undefined && <span className="text-tinta/60"> ({count})</span>}
      </span>
    </label>
  );
}

export function SearchView() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") ?? "";
  const chipsRef = useRef<HTMLDivElement>(null);

  const [sort, setSort] = useState<Sort>("recomendados");
  const [onlyLocal, setOnlyLocal] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [brands, setBrands] = useState<Set<string>>(new Set());
  const [brandQuery, setBrandQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [price, setPrice] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Reinicia filtros al cambiar la búsqueda
  const [lastQ, setLastQ] = useState(q);
  if (q !== lastQ) {
    setLastQ(q);
    setBrands(new Set());
    setCategory(null);
    setPrice(null);
    setOnlyLocal(false);
    setOnlyOffers(false);
  }

  const base = useMemo(() => searchProducts(q), [q]);

  const brandCounts = useMemo(() => {
    const m = new Map<string, number>();
    base.forEach((p) => m.set(p.brand, (m.get(p.brand) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [base]);

  const resultCategories = categories.filter((c) => base.some((p) => p.category === c.slug));

  const results = useMemo(() => {
    const range = priceRanges.find((r) => r.id === price);
    const r: Product[] = base.filter(
      (p) =>
        (!onlyLocal || p.local) &&
        (!onlyOffers || p.oldPrice) &&
        (brands.size === 0 || brands.has(p.brand)) &&
        (!category || p.category === category) &&
        (!range || (p.price >= range.min && p.price < range.max)),
    );
    const sorted = [...r];
    if (sort === "precio-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "precio-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "descuento") sorted.sort((a, b) => discountPct(b) - discountPct(a));
    if (sort === "valorados") sorted.sort((a, b) => Number(rating(b)) - Number(rating(a)));
    return sorted;
  }, [base, onlyLocal, onlyOffers, brands, category, price, sort]);

  const toggleBrand = (b: string) =>
    setBrands((prev) => {
      const next = new Set(prev);
      if (next.has(b)) next.delete(b);
      else next.add(b);
      return next;
    });

  const activeFilters = (onlyLocal ? 1 : 0) + (onlyOffers ? 1 : 0) + brands.size + (category ? 1 : 0) + (price ? 1 : 0);
  const clearAll = () => {
    setOnlyLocal(false);
    setOnlyOffers(false);
    setBrands(new Set());
    setCategory(null);
    setPrice(null);
  };

  const pill = (active: boolean) =>
    `shrink-0 rounded-full border-2 px-6 py-2.5 text-lg font-medium transition ${active ? "border-bosque bg-bosque text-white" : "border-tinta/70 bg-white text-tinta hover:border-bosque hover:text-bosque"}`;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1600px] px-4 pb-16 pt-10 lg:px-8">
        {/* Encabezado */}
        <div className="flex flex-col gap-4 border-b border-linea md:flex-row md:items-end md:justify-between">
          <div className="relative flex items-baseline gap-5 pb-4">
            <h1 className="text-3xl font-bold text-tinta md:text-4xl">
              Búsqueda: <span className="break-all">{q || "—"}</span>
            </h1>
            <p className="whitespace-nowrap text-lg text-tinta/80">
              {results.length} {results.length === 1 ? "producto" : "productos"}
            </p>
            <span className="absolute -bottom-px left-0 h-1 w-full rounded-full bg-bosque" />
          </div>
          <label className="flex items-center gap-4 pb-4">
            <span className="text-lg font-bold">Ordenar</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-14 w-72 cursor-pointer rounded-lg border-2 border-linea bg-white px-4 text-lg text-tinta/80 outline-none focus:border-bosque"
            >
              <option value="recomendados">Recomendados</option>
              <option value="precio-asc">Menor precio</option>
              <option value="precio-desc">Mayor precio</option>
              <option value="descuento">Mayor descuento</option>
              <option value="valorados">Mejor valorados</option>
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[340px_1fr] lg:gap-10">
          {/* Barra lateral de filtros */}
          <aside>
            <div className="flex items-center justify-between">
              <button onClick={() => router.back()} className="flex items-center gap-4 text-xl text-bosque">
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="underline underline-offset-4">Volver</span>
              </button>
              <button onClick={() => setShowFilters(!showFilters)} className="rounded-full border-2 border-bosque px-4 py-2 font-semibold text-bosque lg:hidden">
                Filtros{activeFilters > 0 && ` (${activeFilters})`}
              </button>
            </div>

            <div className={`${showFilters ? "block" : "hidden"} mt-6 lg:block`}>
              <Toggle label="Hecho en el sur" checked={onlyLocal} onChange={setOnlyLocal} />
              <div className="mt-3">
                <Toggle label="Solo ofertas" checked={onlyOffers} onChange={setOnlyOffers} />
              </div>

              <FilterSection title="Marcas" defaultOpen>
                <input
                  value={brandQuery}
                  onChange={(e) => setBrandQuery(e.target.value)}
                  placeholder="Buscar"
                  className="mb-3 h-14 w-full rounded-lg border-2 border-linea px-4 text-lg outline-none focus:border-bosque"
                />
                <div className="max-h-72 overflow-y-auto pr-2">
                  {brandCounts
                    .filter(([b]) => normalize(b).includes(normalize(brandQuery)))
                    .map(([b, n]) => (
                      <Check key={b} label={b} count={n} checked={brands.has(b)} onChange={() => toggleBrand(b)} />
                    ))}
                  {brandCounts.length === 0 && <p className="text-tinta/50">Sin marcas</p>}
                </div>
              </FilterSection>

              <FilterSection title="Categoría">
                {resultCategories.map((c) => (
                  <Check
                    key={c.slug}
                    label={c.name}
                    count={base.filter((p) => p.category === c.slug).length}
                    checked={category === c.slug}
                    onChange={() => setCategory(category === c.slug ? null : c.slug)}
                  />
                ))}
              </FilterSection>

              <FilterSection title="Precio">
                {priceRanges.map((r) => (
                  <Check key={r.id} label={r.label} checked={price === r.id} onChange={() => setPrice(price === r.id ? null : r.id)} />
                ))}
              </FilterSection>

              {activeFilters > 0 && (
                <button onClick={clearAll} className="mt-6 w-full rounded-full border-2 border-bosque py-3 font-semibold text-bosque hover:bg-musgo">
                  Limpiar filtros ({activeFilters})
                </button>
              )}
            </div>
          </aside>

          {/* Resultados */}
          <section className="min-w-0">
            {resultCategories.length > 0 && (
              <div className="relative">
                <div ref={chipsRef} className="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth pr-16">
                  {resultCategories.map((c) => (
                    <button key={c.slug} onClick={() => setCategory(category === c.slug ? null : c.slug)} className={pill(category === c.slug)}>
                      {c.name}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => chipsRef.current?.scrollBy({ left: 300, behavior: "smooth" })}
                  aria-label="Ver más categorías"
                  className="absolute right-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-2 border-tinta/70 bg-white shadow-[-16px_0_16px_white]"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14m-6-6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            )}

            {results.length === 0 ? (
              <div className="mt-10 rounded-3xl border-2 border-dashed border-linea p-12 text-center">
                <p className="text-2xl font-bold">No encontramos resultados{q && ` para “${q}”`}</p>
                <p className="mt-2 text-tinta/60">Revisa la ortografía, usa palabras más generales o quita algunos filtros.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {activeFilters > 0 && (
                    <button onClick={clearAll} className="rounded-full bg-bosque px-6 py-3 font-semibold text-white">Quitar filtros</button>
                  )}
                  <Link href="/ofertas" className="rounded-full border-2 border-bosque px-6 py-3 font-semibold text-bosque">Ver ofertas</Link>
                </div>
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 xl:grid-cols-4">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

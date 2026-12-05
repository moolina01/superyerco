"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/data";
import { ProductCard } from "./ProductCard";

type Sort = "relevancia" | "precio-asc" | "precio-desc" | "descuento";

export function CatalogView({ items }: { items: Product[] }) {
  const [sort, setSort] = useState<Sort>("relevancia");
  const [onlyLocal, setOnlyLocal] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);

  const list = useMemo(() => {
    let r = items.filter((p) => (!onlyLocal || p.local) && (!onlyOffers || p.oldPrice));
    if (sort === "precio-asc") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "precio-desc") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "descuento")
      r = [...r].sort((a, b) => (b.oldPrice ? 1 - b.price / b.oldPrice : 0) - (a.oldPrice ? 1 - a.price / a.oldPrice : 0));
    return r;
  }, [items, sort, onlyLocal, onlyOffers]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition ${active ? "border-bosque bg-bosque text-crema" : "border-linea bg-white hover:border-bosque"}`;

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button className={chip(onlyLocal)} onClick={() => setOnlyLocal(!onlyLocal)}>🌲 Hecho en el sur</button>
        <button className={chip(onlyOffers)} onClick={() => setOnlyOffers(!onlyOffers)}>🔥 En oferta</button>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="ml-auto h-10 rounded-full border border-linea bg-white px-4 text-sm outline-none focus:border-bosque"
        >
          <option value="relevancia">Más relevantes</option>
          <option value="precio-asc">Menor precio</option>
          <option value="precio-desc">Mayor precio</option>
          <option value="descuento">Mayor descuento</option>
        </select>
      </div>
      <p className="mt-4 text-sm text-tinta/60">{list.length} productos</p>
      {list.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-linea p-12 text-center text-tinta/60">
          No hay productos con esos filtros.
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-10 rounded-3xl bg-white p-6 sm:grid-cols-3 lg:grid-cols-5">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </>
  );
}

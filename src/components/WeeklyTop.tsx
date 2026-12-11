"use client";

import { useState } from "react";
import { categories, products, weeklyPurchases } from "@/lib/data";
import { CategoryIcon } from "./CategoryIcon";
import { ProductCarousel } from "./ProductCarousel";

const fmt = new Intl.NumberFormat("es-CL");

export function WeeklyTop() {
  const [cat, setCat] = useState<string>("todos");

  const items = products
    .filter((p) => cat === "todos" || p.category === cat)
    .sort((a, b) => weeklyPurchases(b) - weeklyPurchases(a))
    .slice(0, 10);

  const tabs = [{ slug: "todos", name: "Todos" }, ...categories];

  return (
    <ProductCarousel
      key={cat}
      title="Lo más comprado de la semana"
      subtitle="El ranking de nuestras sucursales, cada lunes"
      href={cat === "todos" ? "/coleccion/lo-mas-comprado" : `/categoria/${cat}`}
      items={items}
      ranked
      note={(p) => `${fmt.format(weeklyPurchases(p))} compras`}
      toolbar={
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {tabs.map((t) => {
            const active = t.slug === cat;
            return (
              <button
                key={t.slug}
                onClick={() => setCat(t.slug)}
                aria-pressed={active}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${active ? "border-bosque bg-bosque text-white" : "border-linea bg-white text-tinta/80 hover:border-bosque hover:text-bosque"}`}
              >
                {t.slug !== "todos" && <CategoryIcon slug={t.slug} className="h-5 w-5" />}
                {t.name}
              </button>
            );
          })}
        </div>
      }
    />
  );
}

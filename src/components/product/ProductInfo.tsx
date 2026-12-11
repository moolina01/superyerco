"use client";

import { useState } from "react";
import { getCategory, rating, reviewCount, type Product } from "@/lib/data";

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-linea">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between px-1 py-4 text-left text-lg text-tinta sm:px-7 sm:py-6 sm:text-xl">
        {title}
        <svg viewBox="0 0 24 24" className={`h-6 w-6 shrink-0 transition-transform duration-500 sm:h-7 sm:w-7 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9l7 7 7-7" />
        </svg>
      </button>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-premium ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div className="px-1 pb-5 text-tinta/80 sm:px-7 sm:pb-7">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Stars({ value, className = "h-5 w-5" }: { value: number; className?: string }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} aria-hidden>
          <defs>
            <linearGradient id={`s${i}-${value}`}>
              <stop offset={`${Math.max(0, Math.min(1, value - i + 1)) * 100}%`} stopColor="#f5b800" />
              <stop offset="0" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" fill={`url(#s${i}-${value})`} stroke="#f5b800" strokeWidth="1" />
        </svg>
      ))}
    </span>
  );
}

export function ProductInfo({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const specs: [string, string][] = [
    ["Marca", product.brand],
    ["Formato", product.unit],
    ["Categoría", category?.name ?? ""],
    ["Origen", "Chile"],
    ...(product.barcode ? ([["Código de barras", product.barcode]] as [string, string][]) : []),
  ];

  return (
    <section className="mt-10 lg:mt-14">
      <h2 className="text-2xl font-bold text-tinta lg:text-3xl">Información del producto</h2>
      <div className="mt-4 border-t border-linea lg:mt-6">
        <Accordion title="Detalles del producto" defaultOpen>
          <p className="max-w-3xl leading-relaxed sm:text-lg">{product.description}</p>
        </Accordion>
        <Accordion title="Especificaciones">
          <dl className="grid max-w-2xl grid-cols-[minmax(0,9rem)_1fr] gap-x-4 gap-y-3 sm:grid-cols-[180px_1fr] sm:gap-x-0 sm:text-lg">
            {specs.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-semibold text-tinta">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Accordion>
      </div>
    </section>
  );
}

export function ProductReviews({ product, className = "" }: { product: Product; className?: string }) {
  const avg = Number(rating(product));
  const count = reviewCount(product);
  // Distribución de muestra coherente con el promedio
  const dist = [5, 4, 3, 2, 1].map((s) => {
    const w = Math.max(0.02, 1 - Math.abs(s - avg) / 2.2);
    return { s, w };
  });
  const total = dist.reduce((a, d) => a + d.w, 0);

  return (
    <section className={className}>
      <h2 className="text-2xl font-bold text-tinta lg:text-3xl">Opiniones y calificaciones de clientes</h2>
      <div className="mt-6 flex flex-col gap-8 border-b border-linea pb-10 sm:flex-row sm:items-center">
        <div>
          <p className="text-5xl font-bold">{avg.toFixed(1)}</p>
          <Stars value={avg} className="h-6 w-6" />
          <p className="mt-1 text-tinta/60">({count} opiniones)</p>
        </div>
        <ul className="w-full max-w-md space-y-1.5">
          {dist.map((d) => (
            <li key={d.s} className="flex items-center gap-3 text-sm text-tinta/70">
              <span className="w-20 shrink-0 whitespace-nowrap">{d.s} estrellas</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-linea">
                <span className="block h-full rounded-full bg-[#f5b800]" style={{ width: `${(d.w / total) * 100}%` }} />
              </span>
              <span className="w-8 text-right">{Math.round((d.w / total) * count)}</span>
            </li>
          ))}
        </ul>
      </div>
      <button className="mt-6 rounded-full border-2 border-bosque px-6 py-2.5 font-semibold text-bosque transition hover:bg-musgo">
        Escribir una opinión
      </button>
    </section>
  );
}

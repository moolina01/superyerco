"use client";

import { useState } from "react";
import { getCategory, rating, reviewCount, type Product } from "@/lib/data";

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-linea">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between px-7 py-6 text-left text-xl text-tinta">
        {title}
        <svg viewBox="0 0 24 24" className={`h-7 w-7 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9l7 7 7-7" />
        </svg>
      </button>
      {open && <div className="px-7 pb-7 text-tinta/80">{children}</div>}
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
  const avg = Number(rating(product));
  const count = reviewCount(product);
  // Distribución de muestra coherente con el promedio
  const dist = [5, 4, 3, 2, 1].map((s) => {
    const w = Math.max(0.02, 1 - Math.abs(s - avg) / 2.2);
    return { s, w };
  });
  const total = dist.reduce((a, d) => a + d.w, 0);

  const specs: [string, string][] = [
    ["Marca", product.brand],
    ["Formato", product.unit],
    ["Categoría", category?.name ?? ""],
    ["Origen", product.local ? "Producto del sur de Chile" : "Chile"],
    ...(product.barcode ? ([["Código de barras", product.barcode]] as [string, string][]) : []),
  ];

  return (
    <>
      <section className="mt-14">
        <h2 className="text-3xl font-bold text-tinta">Información del producto</h2>
        <div className="mt-6 border-t border-linea">
          <Accordion title="Detalles del producto" defaultOpen>
            <p className="max-w-3xl text-lg leading-relaxed">{product.description}</p>
          </Accordion>
          <Accordion title="Especificaciones">
            <dl className="grid max-w-2xl grid-cols-[180px_1fr] gap-y-3 text-lg">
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

      <section className="mt-16">
        <h2 className="text-3xl font-bold text-tinta">Opiniones y calificaciones de clientes</h2>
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
    </>
  );
}

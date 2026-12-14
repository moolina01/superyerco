"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories, subcategories } from "@/lib/data";
import { CategoryIcon } from "./CategoryIcon";

const ChevronRight = () => (
  <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-tinta/50" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M8 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Menú lateral para móvil: lista de categorías y, al tocar una, sus
 * subcategorías en un segundo nivel con botón para volver.
 */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [active, setActive] = useState<string | null>(null);
  const current = categories.find((c) => c.slug === active);
  const groups = active ? subcategories[active] ?? [] : [];

  // Vuelve al primer nivel al cerrar; Escape cierra; bloquea el scroll de fondo
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setActive(null), 300);
      return () => clearTimeout(t);
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const row = "flex w-full items-center gap-3 px-6 py-4 text-left text-[17px] text-tinta transition active:bg-musgo";

  return (
    <div className={`fixed inset-0 z-[70] lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-tinta/40 backdrop-blur-[2px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <nav
        data-note="menu-movil"
        data-note-layer
        aria-label="Menú de categorías"
        className={`absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col overflow-hidden bg-white shadow-2xl transition-transform duration-500 ease-premium ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Cabecera */}
        <div className="flex h-16 shrink-0 items-center gap-2 bg-musgo pl-3 pr-2">
          {current ? (
            <button onClick={() => setActive(null)} className="flex min-w-0 flex-1 items-center gap-2 py-2 pl-1 text-left" aria-label="Volver al menú">
              <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-bosque" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="truncate text-xl font-bold text-bosque">{current.name}</span>
            </button>
          ) : (
            <span className="flex-1 pl-3 text-xl font-bold text-bosque">Menú</span>
          )}
          <button onClick={onClose} aria-label="Cerrar menú" className="grid h-11 w-11 place-items-center rounded-full text-tinta/80 hover:bg-white/60">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Niveles: se desliza al segundo al elegir una categoría */}
        <div className="relative flex-1 overflow-hidden">
          <div className={`flex h-full w-[200%] transition-transform duration-500 ease-premium ${current ? "-translate-x-1/2" : ""}`}>
            {/* Nivel 1 */}
            <div className="h-full w-1/2 overflow-y-auto overscroll-contain pb-8">
              <Link href="/ofertas" onClick={onClose} className={`${row} font-bold`}>
                <CategoryIcon slug="ofertas" className="h-6 w-6 shrink-0 text-copihue" />
                <span className="flex-1">Ofertas</span>
                <ChevronRight />
              </Link>
              <Link href="/kits" onClick={onClose} className={`${row} font-bold`}>
                <CategoryIcon slug="kits" className="h-6 w-6 shrink-0 text-bosque" />
                <span className="flex-1">Kits listos</span>
                <ChevronRight />
              </Link>

              <div className="mt-2 border-t border-linea" />
              <p className="px-6 pb-2 pt-5 text-lg font-bold text-tinta/60">Todas las categorías</p>
              <ul>
                {categories.map((c) => (
                  <li key={c.slug}>
                    {subcategories[c.slug]?.length ? (
                      <button onClick={() => setActive(c.slug)} className={row}>
                        <CategoryIcon slug={c.slug} className="h-6 w-6 shrink-0 text-tinta/70" />
                        <span className="flex-1">{c.name}</span>
                        <ChevronRight />
                      </button>
                    ) : (
                      <Link href={`/categoria/${c.slug}`} onClick={onClose} className={row}>
                        <CategoryIcon slug={c.slug} className="h-6 w-6 shrink-0 text-tinta/70" />
                        <span className="flex-1">{c.name}</span>
                        <ChevronRight />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Nivel 2 */}
            <div className="h-full w-1/2 overflow-y-auto overscroll-contain pb-8">
              {current && (
                <ul>
                  {groups.map((g) => (
                    <li key={g.title}>
                      <Link href={`/categoria/${current.slug}`} onClick={onClose} className={row}>
                        {g.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={`/categoria/${current.slug}`}
                      onClick={onClose}
                      className="block px-6 py-4 text-[17px] font-bold text-bosque underline underline-offset-2"
                    >
                      Ver todo {current.name}
                    </Link>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

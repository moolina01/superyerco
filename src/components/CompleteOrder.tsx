"use client";

import Image from "next/image";
import { bestSellers } from "@/lib/collections";
import { formatCLP } from "@/lib/data";
import { useCart } from "./CartProvider";
import { TruckIcon } from "./DeliveryIcons";

/**
 * "Completa tu pedido": sugerencias en el carro para llegar al despacho gratis
 * (en Shopify: recomendaciones complementarias del tema, filtradas por precio).
 * Primero el producto más barato que por sí solo completa el monto; después los más vendidos.
 */
export function CompleteOrder({ missing, inCart }: { missing: number; inCart: string[] }) {
  const { add } = useCart();
  // Sin alcohol en las sugerencias (no se promociona en el carro)
  const pool = bestSellers().filter((p) => !inCart.includes(p.id) && !p.id.includes("cerveza"));
  const closer = missing > 0 ? pool.filter((p) => p.price >= missing).sort((a, b) => a.price - b.price)[0] : undefined;
  const items = [...(closer ? [closer] : []), ...pool.filter((p) => p !== closer)].slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section data-note="completa" className="-mx-5 bg-white/60 py-4">
      <div className="flex items-end justify-between gap-3 px-5">
        <div className="leading-tight">
          <p className="font-display text-lg font-extrabold text-tinta">Completa tu pedido</p>
          <p className="text-xs text-tinta/60">
            {missing > 0 ? (
              <>
                Agrega <b className="text-copihue-dark">{formatCLP(missing)}</b> y tu despacho es gratis
              </>
            ) : (
              "Lo que más se llevan nuestros clientes"
            )}
          </p>
        </div>
        {missing > 0 && <TruckIcon className="h-8 w-10 shrink-0" />}
      </div>

      <ul className="no-scrollbar mt-3 flex snap-x gap-2.5 overflow-x-auto scroll-px-5 px-5 pb-1 pt-2">
        {items.map((p) => {
          const completes = missing > 0 && p.price >= missing;
          return (
            <li
              key={p.id}
              className={`animate-pop-in relative flex w-[132px] shrink-0 snap-start flex-col rounded-2xl bg-white p-2.5 ${completes ? "ring-2 ring-bosque" : "ring-1 ring-linea"}`}
            >
              {completes && (
                <span className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-bosque px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                  ✓ Con este llegas
                </span>
              )}
              <div className="relative aspect-square">
                {p.image ? (
                  <Image src={p.image} alt={p.name} fill sizes="120px" className="object-contain" />
                ) : (
                  <span className="grid h-full place-items-center text-4xl">{p.emoji}</span>
                )}
                <button
                  onClick={() => add(p.id)}
                  aria-label={`Agregar ${p.name}`}
                  className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-copihue text-2xl font-bold leading-none text-white shadow-md ring-2 ring-white transition hover:scale-110 hover:bg-copihue-dark"
                >
                  +
                </button>
              </div>
              <p className="mt-2 line-clamp-2 min-h-[2rem] text-xs leading-tight text-tinta">{p.name}</p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className={`text-sm font-bold ${p.oldPrice ? "text-oferta" : "text-tinta"}`}>{formatCLP(p.price)}</span>
                {p.oldPrice && <span className="text-[10px] text-tinta/45 line-through">{formatCLP(p.oldPrice)}</span>}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

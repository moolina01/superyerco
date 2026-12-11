"use client";

import { formatCLP, getProduct, wholesale } from "@/lib/data";
import { useCart } from "./CartProvider";
import { flyToCart } from "@/lib/flyToCart";

export function AddToCart({
  id,
  size = "sm",
  label = "Agregar",
}: {
  id: string;
  size?: "sm" | "lg";
  label?: string;
}) {
  const { qtyOf, add, setQty } = useCart();
  const qty = qtyOf(id);
  const h = size === "lg" ? "h-14 text-xl" : "h-10 text-base sm:h-12 sm:text-lg";

  if (qty === 0) {
    return (
      <button
        onClick={(e) => {
          flyToCart(e.currentTarget, id);
          add(id);
        }}
        className={`${h} w-full rounded-full bg-copihue font-semibold text-white transition hover:bg-copihue-dark active:scale-[0.98]`}
      >
        {label}
      </button>
    );
  }

  const btn = size === "lg" ? "h-12 w-12" : "h-8 w-8 sm:h-10 sm:w-10";
  const icon = size === "lg" ? "h-6 w-6" : "h-5 w-5 sm:h-6 sm:w-6";

  return (
    <div className={`${h} animate-stepper-in flex w-full items-center justify-between rounded-full bg-copihue px-1 text-white shadow-sm`}>
      <button
        onClick={() => setQty(id, qty - 1)}
        aria-label={qty === 1 ? "Quitar del carro" : "Quitar uno"}
        className={`${btn} grid shrink-0 place-items-center rounded-full transition hover:bg-white/15 active:scale-90`}
      >
        <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M5 12h14" />
        </svg>
      </button>
      <span key={qty} className="animate-pop font-bold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        onClick={(e) => {
          flyToCart(e.currentTarget, id);
          setQty(id, qty + 1);
        }}
        aria-label="Agregar uno"
        className={`${btn} grid shrink-0 place-items-center rounded-full bg-copihue-dark transition hover:brightness-110 active:scale-90`}
      >
        <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}

/**
 * Chip de precio mayorista que además es atajo: un clic completa la cantidad
 * mayorista en el carro. Cambia según lo que ya llevas.
 */
export function WholesaleChip({ id, className = "" }: { id: string; className?: string }) {
  const { qtyOf, add } = useCart();
  const product = getProduct(id);
  if (!product) return null;
  const w = wholesale(product);
  const qty = qtyOf(id);
  const missing = w.qty - qty;

  if (missing <= 0) {
    return (
      <p className={`flex w-fit items-center gap-1.5 whitespace-nowrap rounded-md bg-musgo px-1.5 py-0.5 text-[11px] font-bold leading-tight text-bosque ring-1 ring-bosque/20 sm:px-2 sm:text-sm ${className}`}>
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 10.5l4 4 8-9" />
        </svg>
        Mayorista {formatCLP(w.price)} c/u
      </p>
    );
  }

  return (
    <button
      onClick={(e) => {
        flyToCart(e.currentTarget, id);
        add(id, missing);
      }}
      title={`Agregar ${missing} ${missing === 1 ? "unidad" : "unidades"} y pagar ${formatCLP(w.price)} c/u`}
      className={`group flex w-fit items-center gap-1.5 whitespace-nowrap rounded-md bg-sol/15 px-1.5 py-0.5 text-left text-[11px] font-semibold leading-tight text-tinta ring-1 ring-sol transition hover:bg-sol/35 active:scale-[0.97] sm:px-2 sm:text-sm ${className}`}
    >
      <span className="rounded bg-tinta px-1 text-[10px] font-extrabold tracking-wide text-sol sm:text-xs">
        {qty === 0 ? `x${w.qty}` : `+${missing}`}
      </span>
      {qty === 0 ? `${formatCLP(w.price)} c/u` : `para ${formatCLP(w.price)} c/u`}
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0 opacity-60 transition group-hover:opacity-100 sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
        <path d="M10 4v12M4 10h12" />
      </svg>
    </button>
  );
}

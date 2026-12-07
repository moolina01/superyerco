"use client";

import { useCart } from "./CartProvider";

export function AddToCart({
  id,
  size = "sm",
  label = "Agregar",
  shape = "rounded-lg",
}: {
  id: string;
  size?: "sm" | "lg";
  label?: string;
  shape?: string;
}) {
  const { qtyOf, add, setQty } = useCart();
  const qty = qtyOf(id);
  const h = size === "lg" ? "h-14 text-xl" : "h-10 text-base sm:h-12 sm:text-lg";

  if (qty === 0) {
    return (
      <button
        onClick={() => add(id)}
        className={`${h} w-full ${shape} bg-copihue font-semibold text-white transition hover:bg-copihue-dark active:scale-[0.98]`}
      >
        {label}
      </button>
    );
  }

  const btn = size === "lg" ? "h-12 w-12" : "h-8 w-8 sm:h-10 sm:w-10";
  const icon = size === "lg" ? "h-6 w-6" : "h-5 w-5 sm:h-6 sm:w-6";

  return (
    <div className={`${h} flex w-full items-center justify-between rounded-full bg-copihue px-1 text-white shadow-sm`}>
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
        onClick={() => setQty(id, qty + 1)}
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

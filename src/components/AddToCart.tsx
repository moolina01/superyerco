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

  return (
    <div className={`${h} flex w-full items-center justify-between overflow-hidden ${shape} bg-copihue text-white`}>
      <button
        onClick={() => setQty(id, qty - 1)}
        aria-label="Quitar uno"
        className="grid h-full w-10 place-items-center text-2xl font-bold transition hover:bg-copihue-dark sm:w-14"
      >
        −
      </button>
      <span className="font-semibold tabular-nums">
        {qty}
        <span className={size === "lg" ? "" : "hidden sm:inline"}> en carro</span>
      </span>
      <button
        onClick={() => setQty(id, qty + 1)}
        aria-label="Agregar uno"
        className="grid h-full w-10 place-items-center text-2xl font-bold transition hover:bg-copihue-dark sm:w-14"
      >
        +
      </button>
    </div>
  );
}

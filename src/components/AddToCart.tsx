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
  const h = size === "lg" ? "h-14 text-xl" : "h-12 text-lg";

  if (qty === 0) {
    return (
      <button
        onClick={() => add(id)}
        className={`${h} w-full ${shape} bg-bosque font-semibold text-white transition hover:bg-bosque-dark active:scale-[0.98]`}
      >
        {label}
      </button>
    );
  }

  return (
    <div className={`${h} flex w-full items-center justify-between overflow-hidden ${shape} bg-bosque text-white`}>
      <button
        onClick={() => setQty(id, qty - 1)}
        aria-label="Quitar uno"
        className="grid h-full w-14 place-items-center text-2xl font-bold transition hover:bg-bosque-dark"
      >
        −
      </button>
      <span className="font-semibold tabular-nums">{qty} en carro</span>
      <button
        onClick={() => setQty(id, qty + 1)}
        aria-label="Agregar uno"
        className="grid h-full w-14 place-items-center text-2xl font-bold transition hover:bg-bosque-dark"
      >
        +
      </button>
    </div>
  );
}

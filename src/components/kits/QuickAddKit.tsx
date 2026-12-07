"use client";

import { getKit, kitLines, kitTotals } from "@/lib/kits";
import { useCart } from "../CartProvider";

/** Agrega el kit tal cual viene (cantidades por defecto) sin entrar a la página del kit. */
export function QuickAddKit({ slug, className = "" }: { slug: string; className?: string }) {
  const { add, notify, setOpen } = useCart();
  const kit = getKit(slug);
  if (!kit) return null;
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        const lines = kitLines(kit);
        lines.forEach((l) => add(l.product.id, l.qty));
        notify(`${kit.name} agregado al carro · ${kitTotals(lines).count} productos`);
        setOpen(true);
      }}
      className={`rounded-full bg-copihue px-4 py-2 text-sm font-semibold text-white transition hover:bg-copihue-dark active:scale-[0.98] ${className}`}
    >
      Agregar kit
    </button>
  );
}

/**
 * Ofertas relámpago del día. Usan el precio de oferta del producto (en Shopify:
 * "precio de comparación" programado con una app), así el carro cobra lo mismo que se muestra.
 * Las unidades son la cantidad liberada para la oferta.
 */
export const FLASH_DEALS: { id: string; stock: number; sold: number }[] = [
  { id: "costa-galletas-soda", stock: 60, sold: 52 },
  { id: "frutillar-queso-mantecoso-laminado", stock: 40, sold: 27 },
  { id: "nescafe-cafe-instantaneo-tradicion", stock: 30, sold: 24 },
  { id: "soprole-mantequilla-con-sal", stock: 50, sold: 21 },
];

export function flashDeal(id: string) {
  return FLASH_DEALS.find((d) => d.id === id);
}

/** Termina hoy a medianoche: ms que faltan desde `now`. */
export function msUntilMidnight(now: Date) {
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  return end.getTime() - now.getTime();
}

import { getProduct, linePrice, type Product } from "@/lib/data";

/** Pedido anterior de un cliente (en Shopify: customer.orders). */
export type PastOrder = {
  id: string;
  /** Fecha ISO */
  date: string;
  items: { id: string; qty: number }[];
};

/** Historial de prueba del cliente de la maqueta: su compra de la semana y una de despensa. */
export const SEED_ORDERS: PastOrder[] = [
  {
    id: "1042",
    date: "2026-12-05T11:20:00",
    items: [
      { id: "soprole-leche-natural-entera", qty: 6 },
      { id: "ideal-pan-blanco-de-molde", qty: 2 },
      { id: "colun-yoghurt-batido-natural", qty: 12 },
      { id: "san-jorge-jamon-artesanal", qty: 2 },
      { id: "frutillar-queso-mantecoso-laminado", qty: 1 },
      { id: "soprole-mantequilla-con-sal", qty: 1 },
      { id: "nescafe-cafe-instantaneo-tradicion", qty: 1 },
      { id: "costa-galletas-soda", qty: 6 },
    ],
  },
  {
    id: "1018",
    date: "2026-11-21T18:05:00",
    items: [
      { id: "belmont-aceite-vegetal", qty: 3 },
      { id: "tucapel-arroz-para-sushi", qty: 2 },
      { id: "watt-s-nectar-de-damasco", qty: 12 },
      { id: "soprole-leche-natural-entera", qty: 6 },
      { id: "nestle-manjar-tradicional", qty: 2 },
      { id: "mckay-galletas-niza", qty: 4 },
    ],
  },
];

export type OrderLine = { product: Product; qty: number };

/** Líneas del pedido con los productos que siguen a la venta. */
export function orderLines(order: PastOrder): OrderLine[] {
  return order.items.flatMap(({ id, qty }) => {
    const product = getProduct(id);
    return product ? [{ product, qty }] : [];
  });
}

/** Total del pedido a los precios de hoy (con precio mayorista si aplica). */
export function orderTotal(order: PastOrder) {
  return orderLines(order).reduce((s, l) => s + l.qty * linePrice(l.product, l.qty), 0);
}

export function orderUnits(order: PastOrder) {
  return order.items.reduce((s, i) => s + i.qty, 0);
}

export function formatOrderDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-CL", { day: "numeric", month: "long" });
}

/** Productos que más se repiten en el historial (para "Vuelve a pedirlos"). */
export function frequentProducts(orders: PastOrder[], limit = 8): Product[] {
  const score = new Map<string, number>();
  for (const o of orders) for (const i of o.items) score.set(i.id, (score.get(i.id) ?? 0) + 1);
  return [...score.entries()]
    .sort((a, b) => b[1] - a[1])
    .flatMap(([id]) => getProduct(id) ?? [])
    .slice(0, limit);
}

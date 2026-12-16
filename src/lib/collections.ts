import { products, weeklyPurchases, type Product } from "@/lib/data";

const BEST_SELLER_IDS = [
  "soprole-mantequilla-con-sal",
  "kunstmann-cerveza-torobayo",
  "colun-yoghurt-batido-natural",
  "ideal-pan-blanco-de-molde",
  "my-salmon-salmon-ahumado-en-frio",
  "nescafe-cafe-instantaneo-tradicion",
  "costa-galletas-frac-clasica",
  "frutillar-queso-mantecoso-laminado",
  "belmont-aceite-vegetal",
  "mckay-galletas-niza",
];

/** Los más vendidos: la selección destacada y luego el resto del catálogo con foto. */
export function bestSellers(): Product[] {
  const top = BEST_SELLER_IDS.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined);
  return [...top, ...products.filter((p) => p.image && !top.includes(p))];
}

/**
 * Colecciones (como las "collections" de Shopify) a las que enlazan las
 * secciones del inicio con "Ver más".
 */
export const collections = [
  {
    slug: "mas-vendidos",
    title: "Los más vendidos",
    subtitle: "Los favoritos de nuestros clientes",
    items: bestSellers,
  },
  {
    slug: "lo-mas-comprado",
    title: "Lo más comprado de la semana",
    subtitle: "Ranking según las compras en todas nuestras sucursales",
    items: () => [...products].sort((a, b) => weeklyPurchases(b) - weeklyPurchases(a)),
  },
  {
    slug: "hecho-en-chile",
    title: "Hecho en Chile",
    subtitle: "Productos y marcas nacionales",
    items: () => products.filter((p) => p.local),
  },
] as const;

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

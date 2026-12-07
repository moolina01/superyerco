import { getProduct, linePrice, type Product } from "./data";

/**
 * Kits armados que se promocionan en redes: cada post lleva al kit y se agrega todo
 * al carro de un clic.
 *
 * En Shopify: cada kit es una página o colección con sus productos y cantidades (por
 * ejemplo en un metaobject), y el botón "Agregar kit" agrega todos los productos al carro
 * de una vez con la API del carro del tema. Si el kit tiene que existir como un solo
 * producto, se puede usar la app gratuita Shopify Bundles.
 */
export type KitItem = { id: string; qty: number; note?: string };

export type Kit = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Personas para las que está pensado; si existe, el kit se puede escalar */
  serves?: number;
  servingOptions?: number[];
  /** Post o reel de donde viene (en Shopify: un link al post) */
  social: { network: "Instagram" | "TikTok"; caption: string; url: string };
  theme: { bg: string; fg: string; accent: string };
  items: KitItem[];
};

export const kits: Kit[] = [
  {
    slug: "completada",
    name: "Kit Completada",
    tagline: "Completos para la junta, sin pensar en nada",
    description: "Pan brioche, salchichas, chelas y néctar para los niños. Llega todo junto y con precio mayorista.",
    serves: 10,
    servingOptions: [6, 10, 20],
    social: { network: "TikTok", caption: "Completada para 10 por menos de $40 lucas", url: "#" },
    theme: { bg: "#7a2e0e", fg: "#fff4e0", accent: "#ffc21a" },
    items: [
      { id: "ideal-pan-completo-artesano-brioche", qty: 2, note: "6 panes por bolsa" },
      { id: "pf-salchichas-de-pavo", qty: 2, note: "10 salchichas por paquete" },
      { id: "escudo-cerveza-lager", qty: 12 },
      { id: "watt-s-nectar-de-damasco", qty: 12 },
      { id: "costa-galletas-soda", qty: 2, note: "para picar mientras tanto" },
    ],
  },
  {
    slug: "once",
    name: "Kit Once",
    tagline: "La once del domingo, completa",
    description: "Pan de centeno y de molde, mantequilla, jamón, queso mantecoso, té y manjar.",
    serves: 6,
    servingOptions: [4, 6, 12],
    social: { network: "Instagram", caption: "La once perfecta para la familia", url: "#" },
    theme: { bg: "#ffc21a", fg: "#16231a", accent: "#0b5d27" },
    items: [
      { id: "castano-pan-centeno-maravilla", qty: 1 },
      { id: "ideal-pan-blanco-de-molde", qty: 1 },
      { id: "soprole-mantequilla-con-sal", qty: 1 },
      { id: "san-jorge-jamon-planchado", qty: 2 },
      { id: "frutillar-queso-mantecoso-laminado", qty: 1 },
      { id: "supremo-te-negro-con-arandanos-y-maqui", qty: 1 },
      { id: "nestle-manjar-tradicional", qty: 1 },
    ],
  },
  {
    slug: "almacen",
    name: "Kit Almacén",
    tagline: "Repone tu negocio con precio por caja",
    description: "Lo que más rota en un almacén de barrio, en cantidades de caja para que todo salga a precio mayorista.",
    social: { network: "Instagram", caption: "¿Tienes almacén? Esto es lo que más se vende", url: "#" },
    theme: { bg: "#0b5d27", fg: "#fff9ee", accent: "#ffc21a" },
    items: [
      { id: "nestle-chocolate-super-8", qty: 24 },
      { id: "costa-galletas-frac-clasica", qty: 12 },
      { id: "mckay-galletas-criollitas", qty: 12 },
      { id: "watt-s-nectar-de-damasco", qty: 24 },
      { id: "colun-yoghurt-batido-natural", qty: 12 },
      { id: "soprole-leche-natural-entera", qty: 12 },
    ],
  },
];

export function getKit(slug: string) {
  return kits.find((k) => k.slug === slug);
}

export type KitLine = { product: Product; qty: number; note?: string };

/** Productos del kit con cantidades escaladas a la cantidad de personas. */
export function kitLines(kit: Kit, people = kit.serves): KitLine[] {
  const factor = kit.serves && people ? people / kit.serves : 1;
  return kit.items
    .map((it) => ({ product: getProduct(it.id)!, qty: Math.max(1, Math.round(it.qty * factor)), note: it.note }))
    .filter((l) => l.product);
}

/** Total del kit (con precio mayorista cuando aplica) y cuánto se ahorra vs. precio normal. */
export function kitTotals(lines: { product: Product; qty: number }[]) {
  const total = lines.reduce((s, l) => s + linePrice(l.product, l.qty) * l.qty, 0);
  const regular = lines.reduce((s, l) => s + (l.product.oldPrice ?? l.product.price) * l.qty, 0);
  return { total, savings: regular - total, count: lines.reduce((s, l) => s + l.qty, 0) };
}

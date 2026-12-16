import off from "./openfoodfacts.json";
import { productPhoto } from "./imageVersion";

/** Datos nutricionales reales de Open Food Facts (por código de barras). */
export type OffInfo = {
  ns?: "a" | "b" | "c" | "d" | "e";
  nova?: number;
  lv?: Partial<Record<"fat" | "satFat" | "sugars" | "salt", "low" | "moderate" | "high">>;
  tags?: string[];
  al?: string[];
};

export function offInfo(p: Product): OffInfo {
  return (p.barcode && (off as Record<string, OffInfo>)[p.barcode]) || {};
}

export type Category = {
  slug: string;
  name: string;
  emoji: string;
  tint: string;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  unit: string;
  emoji: string;
  /** Foto del producto en /public/productos (packshot de la marca), con ?v= para la caché */
  image?: string;
  barcode?: string;
  local?: boolean;
  description: string;
};

export const categories: Category[] = [
  { slug: "carnes-pescados", name: "Pescados y fiambres", emoji: "🐟", tint: "#dcebf2" },
  { slug: "lacteos", name: "Lácteos y quesos", emoji: "🧀", tint: "#fbf0d2" },
  { slug: "panaderia", name: "Panadería", emoji: "🥖", tint: "#f3e3d0" },
  { slug: "despensa", name: "Despensa", emoji: "🫙", tint: "#ede4f2" },
  { slug: "bebidas", name: "Bebidas y cervezas", emoji: "🍺", tint: "#f9dfdf" },
  { slug: "galletas-snacks", name: "Galletas y snacks", emoji: "🍪", tint: "#f5e6d8" },
];

type Seed = Omit<Product, "image" | "id"> & { id?: string; image?: string };

function p(seed: Seed): Product {
  const id = seed.id ?? slugify(`${seed.brand} ${seed.name}`);
  return { ...seed, id, image: seed.image ? productPhoto(seed.image) : seed.barcode ? productPhoto(`${seed.barcode}.jpg`) : undefined };
}

function slugify(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const products: Product[] = [
  // Pescados y fiambres
  p({ image: "my-salmon-ahumado-100g.jpg", name: "Salmón ahumado en frío", brand: "My Salmon", category: "carnes-pescados", price: 4990, unit: "100 g", emoji: "🍣", local: true, description: "Rebanadas de salmón ahumado en frío, listas para servir. Origen 100% Patagonia." }),
  p({ barcode: "7809611719188", name: "Filete de salmón atlántico", brand: "Aqua", category: "carnes-pescados", price: 8990, unit: "500 g", emoji: "🍣", local: true, description: "Filete de salmón atlántico con piel, congelado. Fuente de omega 3, listo para el sartén o el horno." }),
  p({ image: "san-jorge-jamon-artesanal-200g.jpg", name: "Jamón artesanal", brand: "San Jorge", category: "carnes-pescados", price: 1990, unit: "200 g", emoji: "🥓", description: "Jamón artesanal laminado, sin gluten. Para el pan de la once." }),
  p({ barcode: "7801930014593", name: "Jamón de pierna acaramelado corte pluma", brand: "PF", category: "carnes-pescados", price: 2690, oldPrice: 2990, unit: "125 g", emoji: "🥓", description: "Jamón de pierna con un toque acaramelado, en corte pluma. Sin gluten." }),
  p({ barcode: "7801930000923", name: "Salchichas de pavo", brand: "PF", category: "carnes-pescados", price: 1990, unit: "5 un · 250 g", emoji: "🌭", description: "Salchichas de pavo, perfectas para completos. Sin gluten." }),

  // Lácteos y quesos
  p({ barcode: "7801930018829", name: "Queso mantecoso laminado", brand: "Frutillar", category: "lacteos", price: 4290, oldPrice: 4990, unit: "500 g", emoji: "🧀", local: true, description: "Queso mantecoso suave, laminado y listo para servir." }),
  p({ barcode: "7804619570113", name: "Queso mantecoso lámina gruesa", brand: "Las Parcelas de Valdivia", category: "lacteos", price: 3690, unit: "470 g", emoji: "🧀", local: true, description: "Queso mantecoso premium en lámina gruesa, sin lactosa. Hecho en el sur de Chile." }),
  p({ barcode: "7802920116013", name: "Queso parmesano rallado", brand: "Colun", category: "lacteos", price: 1690, unit: "40 g", emoji: "🧀", local: true, description: "Parmesano rallado Colun, ideal para pastas y gratinados." }),
  p({ barcode: "7802920009070", name: "Yoghurt batido natural", brand: "Colun", category: "lacteos", price: 490, unit: "150 g", emoji: "🥛", local: true, description: "Yoghurt natural no endulzado, sin lactosa y 0% materia grasa. 9 g de proteínas por porción." }),
  p({ barcode: "7802900001308", name: "Leche natural entera", brand: "Soprole", category: "lacteos", price: 1190, unit: "1 L", emoji: "🥛", description: "Leche entera larga vida." }),
  p({ barcode: "7802900121013", name: "Mantequilla con sal", brand: "Soprole", category: "lacteos", price: 3290, oldPrice: 3690, unit: "250 g", emoji: "🧈", description: "Mantequilla con sal, cremosa y fácil de untar." }),

  // Panadería
  p({ barcode: "7803468001762", name: "Pan multigrano proteína", brand: "Castaño", category: "panaderia", price: 2990, unit: "620 g", emoji: "🍞", description: "Pan integral con granos y semillas, 100% granos enteros. 10 g de proteína por porción." }),
  p({ image: "castano-calabaza-proteina-600g.jpg", name: "Pan calabaza proteína", brand: "Castaño", category: "panaderia", price: 2890, unit: "600 g", emoji: "🍞", description: "Pan integral con semillas de calabaza y sésamo, 100% granos enteros y vegano. 10 g de proteína por porción." }),
  p({ barcode: "7803403003271", name: "Pan blanco de molde", brand: "Ideal", category: "panaderia", price: 2490, oldPrice: 2790, unit: "750 g · extra grande", emoji: "🍞", description: "Pan de molde blanco extra grande, más suave y esponjoso. Rebanada más grande." }),
  p({ barcode: "7803403004018", name: "Pan completo artesano brioche", brand: "Ideal", category: "panaderia", price: 2690, unit: "6 un · 370 g", emoji: "🌭", description: "Pan brioche para completos, suave y con sabor a mantequilla. Bajo en grasa total." }),

  // Despensa
  p({ barcode: "7802810012029", name: "Aceite vegetal", brand: "Belmont", category: "despensa", price: 3290, unit: "1 L", emoji: "🫒", description: "Aceite vegetal para todo uso." }),
  p({ barcode: "7801420000044", name: "Arroz para sushi", brand: "Tucapel", category: "despensa", price: 2490, unit: "400 g", emoji: "🍚", description: "Arroz de grano corto para preparar sushi. Incluye algas y palitos." }),
  p({ barcode: "7613033907289", name: "Café instantáneo Tradición", brand: "Nescafé", category: "despensa", price: 6990, oldPrice: 7990, unit: "170 g", emoji: "☕", description: "Café instantáneo en polvo, 100% café de origen responsable. Sabor y aroma intenso." }),
  p({ barcode: "7801875002150", name: "Té negro con arándanos y maqui", brand: "Supremo", category: "despensa", price: 2290, unit: "20 bolsitas", emoji: "🍵", local: true, description: "Té negro con arándanos y maqui, el superfruto nativo de Chile." }),
  p({ barcode: "7801875047113", name: "Té Ceylán premium", brand: "Supremo", category: "despensa", price: 1990, unit: "20 bolsitas", emoji: "🍵", description: "Té negro Ceylán en bolsitas." }),
  p({ barcode: "7802950009408", name: "Manjar tradicional", brand: "Nestlé", category: "despensa", price: 1490, unit: "200 g", emoji: "🍯", description: "Manjar tradicional, para pan, postres y kuchen." }),
  p({ barcode: "7613030049883", name: "Leche condensada", brand: "Nestlé", category: "despensa", price: 2290, unit: "397 g", emoji: "🥫", description: "Leche condensada azucarada en tarro." }),
  p({ barcode: "7802810034052", name: "Dulce de membrillo", brand: "Watt's", category: "despensa", price: 2190, unit: "250 g", emoji: "🍐", description: "Dulce de membrillo, ideal con queso." }),

  // Bebidas
  p({ barcode: "7802107000869", name: "Cerveza Torobayo", brand: "Kunstmann", category: "bebidas", price: 2290, oldPrice: 2690, unit: "500 ml", emoji: "🍺", local: true, description: "Torobayo sin filtrar, edición limitada en botella con tapón mecánico. 5,0° G.L., de Valdivia. Venta solo a mayores de 18 años." }),
  p({ barcode: "7802100020130", name: "Cerveza lager", brand: "Escudo", category: "bebidas", price: 990, unit: "350 ml", emoji: "🍺", description: "Cerveza lager en lata. Venta solo a mayores de 18 años." }),
  p({ image: "watts-nectar-damasco-1-5l.jpg", name: "Néctar de damasco", brand: "Watt's", category: "bebidas", price: 490, unit: "1,5 L", emoji: "🧃", description: "Néctar de fruta natural, reducido en calorías y endulzado con stevia." }),

  // Galletas y snacks
  p({ barcode: "7802215512261", name: "Galletas Frac clásica", brand: "Costa", category: "galletas-snacks", price: 990, unit: "130 g", emoji: "🍪", description: "Galletas de chocolate rellenas con crema de vainilla." }),
  p({ barcode: "7802215501968", name: "Galletas Soda", brand: "Costa", category: "galletas-snacks", price: 690, oldPrice: 890, unit: "180 g", emoji: "🍘", description: "Galletas de soda clásicas." }),
  p({ barcode: "7613032590369", name: "Galletas Niza", brand: "McKay", category: "galletas-snacks", price: 890, unit: "150 g", emoji: "🍪", description: "Galletas Niza con cristales de azúcar, clásicas para la once." }),
  p({ barcode: "7802230082831", name: "Galletas Criollitas", brand: "McKay", category: "galletas-snacks", price: 790, unit: "100 g", emoji: "🍘", description: "Galletas Criollitas sabor vainilla con cristales de azúcar, en su envase retro." }),
  p({ barcode: "7613030612339", name: "Chocolate Super 8", brand: "Nestlé", category: "galletas-snacks", price: 390, unit: "29 g", emoji: "🍫", description: "Oblea bañada con cobertura sabor chocolate." }),
];

export const branches = ["Concepción", "Talcahuano", "San Pedro de la Paz", "Chiguayante", "Hualpén", "Coronel"];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function discountPct(p: Product) {
  return p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
}

export function formatCLP(n: number) {
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);
}

/** Precio mayorista: llevando N o más unidades, cada una sale más barata (~10%). */
export function wholesale(p: Product) {
  const qty = p.price < 1500 ? 12 : 6;
  const price = Math.floor((p.price * 0.9) / 10) * 10;
  return { qty, price };
}

/** Precio unitario efectivo según la cantidad en el carro. */
export function linePrice(p: Product, qty: number) {
  const w = wholesale(p);
  return qty >= w.qty ? w.price : p.price;
}

export const FREE_SHIPPING_FROM = 35000;
export const SHIPPING_COST = 2990;

/** Precio por kg / L / un, calculado desde el formato ("250 g", "1 L", "10 un"…). */
export function unitPrice(p: Product): string | null {
  const m = p.unit.replace(",", ".").match(/([\d.]+)\s*(kg|g|l|ml|un|bolsitas)/i);
  if (!m) return null;
  const n = parseFloat(m[1]);
  const u = m[2].toLowerCase();
  const [qty, label] =
    u === "g" ? [n / 1000, "kg"] : u === "kg" ? [n, "kg"] : u === "ml" ? [n / 1000, "lt"] : u === "l" ? [n, "lt"] : [n, "un"];
  if (!qty) return null;
  return `${formatCLP(Math.round(p.price / qty))} x ${label}`;
}

/** Valoración de muestra (3,6 – 4,9), estable por producto. */
export function rating(p: Product) {
  let h = 0;
  for (const c of p.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (3.6 + (h % 14) / 10).toFixed(1);
}

/** Subcategorías para el mega menú (todas enlazan a su categoría en la maqueta). */
export const subcategories: Record<string, { title: string; links: string[] }[]> = {
  "carnes-pescados": [
    { title: "Pescados", links: ["Salmón", "Merluza austral", "Reineta", "Congrio"] },
    { title: "Mariscos", links: ["Choritos", "Machas", "Camarones", "Locos"] },
    { title: "Fiambres", links: ["Jamón", "Salame", "Arrollado", "Queso de cabeza"] },
    { title: "Cecinas", links: ["Salchichas", "Longanizas", "Vienesas"] },
  ],
  lacteos: [
    { title: "Leches", links: ["Entera", "Semidescremada", "Sin lactosa", "Cultivada"] },
    { title: "Yoghurt", links: ["Batido", "Natural", "Protein", "Kéfir"] },
    { title: "Quesos", links: ["Mantecoso", "Gauda", "Chanco", "Parmesano"] },
    { title: "Mantequillas y cremas", links: ["Mantequilla", "Crema de leche", "Margarina"] },
  ],
  panaderia: [
    { title: "Pan de molde", links: ["Blanco", "Integral", "Centeno", "Sin gluten"] },
    { title: "Pan del día", links: ["Marraqueta", "Hallulla", "Pan amasado"] },
    { title: "Pastelería", links: ["Kuchen", "Tortas", "Queques", "Berlines"] },
    { title: "Completos y hamburguesas", links: ["Pan de completo", "Pan brioche", "Pan hamburguesa"] },
  ],
  despensa: [
    { title: "Aceites y aderezos", links: ["Aceite vegetal", "Aceite de oliva", "Mayonesa", "Ketchup"] },
    { title: "Arroz, pastas y legumbres", links: ["Arroz", "Tallarines", "Lentejas", "Porotos"] },
    { title: "Café y té", links: ["Café instantáneo", "Café en grano", "Té negro", "Hierbas"] },
    { title: "Dulces y conservas", links: ["Manjar", "Mermeladas", "Leche condensada", "Conservas de mar"] },
  ],
  bebidas: [
    { title: "Cervezas", links: ["Lager", "Ale", "Artesanales", "Sin alcohol"] },
    { title: "Jugos y néctares", links: ["Néctares", "Jugos naturales", "Jugos en polvo"] },
    { title: "Aguas", links: ["Con gas", "Sin gas", "Saborizadas"] },
    { title: "Bebidas", links: ["Gaseosas", "Energéticas", "Isotónicas"] },
  ],
  "galletas-snacks": [
    { title: "Galletas dulces", links: ["Rellenas", "Bañadas", "De mantequilla", "Obleas"] },
    { title: "Galletas saladas", links: ["Soda", "Agua", "Integrales"] },
    { title: "Chocolates", links: ["Barras", "Bombones", "Tabletas"] },
    { title: "Snacks salados", links: ["Papas fritas", "Maní", "Ramitas"] },
  ],
};

/** Subcategoría de cada producto (título de `subcategories`), según su nombre. */
const subRules: [RegExp, string][] = [
  [/salm[oó]n/i, "Pescados"],
  [/jam[oó]n/i, "Fiambres"],
  [/salchicha/i, "Cecinas"],
  [/queso/i, "Quesos"],
  [/yoghurt/i, "Yoghurt"],
  [/^leche natural/i, "Leches"],
  [/mantequilla/i, "Mantequillas y cremas"],
  [/brioche|completo/i, "Completos y hamburguesas"],
  [/^pan /i, "Pan de molde"],
  [/aceite/i, "Aceites y aderezos"],
  [/arroz/i, "Arroz, pastas y legumbres"],
  [/caf[eé]|^t[eé] /i, "Café y té"],
  [/manjar|condensada|membrillo/i, "Dulces y conservas"],
  [/cerveza/i, "Cervezas"],
  [/n[eé]ctar/i, "Jugos y néctares"],
  [/soda|criollitas/i, "Galletas saladas"],
  [/galletas/i, "Galletas dulces"],
  [/chocolate/i, "Chocolates"],
];

export function subcategoryOf(p: Product): string | undefined {
  return subRules.find(([re]) => re.test(p.name))?.[1];
}

/** Compras de la semana (dato de muestra, estable por producto). */
export function weeklyPurchases(p: Product) {
  let h = 7;
  for (const c of p.id) h = (h * 37 + c.charCodeAt(0)) >>> 0;
  return 280 + (h % 1700);
}

/** Cantidad de opiniones (dato de muestra, estable por producto). */
export function reviewCount(p: Product) {
  let h = 3;
  for (const c of p.id) h = (h * 41 + c.charCodeAt(0)) >>> 0;
  return 4 + (h % 180);
}

export function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

/**
 * Busca sin tildes y exigiendo todas las palabras.
 * Primero en nombre y marca; si no hay coincidencias, amplía a categoría y descripción.
 */
export function searchProducts(q: string): Product[] {
  const exact = searchExact(q);
  if (exact.length) return exact;
  // Tolerancia a errores de tipeo: corrige cada palabra a la más parecida del catálogo
  const fixed = correctQuery(q);
  return fixed ? searchExact(fixed) : [];
}

function searchExact(q: string): Product[] {
  const words = normalize(q.trim()).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const match = (text: string) => {
    const hay = normalize(text);
    return words.every((w) => hay.includes(w));
  };
  const direct = products.filter((p) => match(`${p.name} ${p.brand}`));
  if (direct.length) return direct;
  return products.filter((p) => match(`${p.name} ${p.brand} ${getCategory(p.category)?.name ?? ""} ${p.description}`));
}

/* ---------- Autocompletado ---------- */

/** Distancia de edición (Levenshtein) acotada, para tolerar errores de tipeo. */
function editDistance(a: string, b: string) {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

const lower = (s: string) => s.toLocaleLowerCase("es-CL").trim();

let vocab: { term: string; norm: string; hits: number }[] | null = null;

/** Términos sugeribles: nombres, marcas, tipos de producto y categorías que existen en el catálogo. */
function getVocab() {
  if (vocab) return vocab;
  const raw = new Set<string>();
  for (const p of products) {
    const words = lower(p.name).split(/\s+/);
    raw.add(words[0]);
    if (words.length > 1 && words[1].length > 2) raw.add(`${words[0]} ${words[1]}`);
    raw.add(lower(p.name));
    raw.add(lower(p.brand));
    raw.add(`${words[0]} ${lower(p.brand)}`);
  }
  categories.forEach((c) => raw.add(lower(c.name)));
  Object.values(subcategories).flat().forEach((g) => {
    raw.add(lower(g.title));
    g.links.forEach((l) => raw.add(lower(l)));
  });
  const seen = new Set<string>();
  vocab = [];
  for (const term of raw) {
    const norm = normalize(term);
    if (norm.length < 2 || seen.has(norm)) continue;
    const hits = searchExact(term).length;
    if (!hits) continue; // solo sugerimos lo que trae resultados
    seen.add(norm);
    vocab.push({ term, norm, hits });
  }
  return vocab;
}

/** Corrige una búsqueda con errores ("qeso mantecozo" → "queso mantecoso"). Devuelve null si no hay corrección. */
export function correctQuery(q: string): string | null {
  const words = getVocab().flatMap((v) => v.norm.split(" "));
  const dict = [...new Set(words)].filter((w) => w.length > 2);
  let changed = false;
  const out = normalize(q.trim())
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => {
      if (w.length < 3 || dict.includes(w)) return w;
      const max = w.length <= 5 ? 1 : 2;
      let best: string | null = null;
      let bestD = max + 1;
      for (const d of dict) {
        if (Math.abs(d.length - w.length) > max) continue;
        const dist = editDistance(w, d);
        if (dist < bestD) [best, bestD] = [d, dist];
      }
      if (best) changed = true;
      return best ?? w;
    });
  return changed ? out.join(" ") : null;
}

/** Sugerencias de búsqueda: primero lo que empieza igual, luego por palabra, luego lo que lo contiene. */
export function searchSuggestions(q: string, limit = 8): { term: string; fuzzy?: boolean }[] {
  const nq = normalize(q.trim());
  if (!nq) return [];
  const ranked = getVocab()
    .map((v) => {
      const tier = v.norm.startsWith(nq) ? 0 : v.norm.split(" ").some((w) => w.startsWith(nq)) ? 1 : v.norm.includes(nq) ? 2 : -1;
      return { ...v, tier };
    })
    .filter((v) => v.tier >= 0 && v.norm !== nq)
    .sort((a, b) => a.tier - b.tier || b.hits - a.hits || a.term.length - b.term.length)
    .slice(0, limit)
    .map((v) => ({ term: v.term }));
  if (ranked.length || nq.length < 3) return ranked;
  // Sin coincidencias: probamos con la búsqueda corregida
  const fixed = correctQuery(q);
  return fixed ? [{ term: fixed, fuzzy: true }, ...searchSuggestions(fixed, limit - 1).filter((s) => s.term !== fixed)] : [];
}

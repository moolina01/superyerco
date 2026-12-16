import { products } from "./data";

/**
 * Productos que aparecieron en un post o reel de Instagram.
 *
 * En Shopify: un metacampo del producto (por ejemplo `custom.instagram_post`, tipo URL).
 * El tema muestra el sello cuando el metacampo tiene valor, y la colección
 * "Visto en Instagram" es una colección automática con la condición
 * "metacampo instagram_post no está vacío".
 */
export type SocialPost = { url: string; caption: string };

const posts: Record<string, SocialPost> = {
  "my-salmon-salmon-ahumado-en-frio": { url: "#", caption: "Tabla de salmón ahumado para la once" },
  "kunstmann-cerveza-torobayo": { url: "#", caption: "La chela del verano, por caja" },
  "costa-galletas-frac-clasica": { url: "#", caption: "Postre de Frac sin horno" },
  "soprole-mantequilla-con-sal": { url: "#", caption: "El truco del pan amasado" },
  "nescafe-cafe-instantaneo-tradicion": { url: "#", caption: "Café helado casero" },
  "nestle-chocolate-super-8": { url: "#", caption: "¿Cuántos Super 8 trae la caja?" },
  "las-parcelas-de-valdivia-queso-mantecoso-lamina-gruesa": { url: "#", caption: "Tabla de quesos para la previa" },
  "nestle-manjar-tradicional": { url: "#", caption: "Panqueques con manjar para la once" },
};

export function instagramPost(productId: string): SocialPost | null {
  return posts[productId] ?? null;
}

export const seenOnInstagram = products.filter((p) => posts[p.id]);

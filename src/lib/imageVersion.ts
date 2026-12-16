/**
 * Versión de las fotos de /public/productos.
 *
 * Next.js guarda en caché las imágenes optimizadas por URL y no tiene forma de
 * invalidarlas: si se reemplaza una foto con el mismo nombre de archivo, se sigue
 * viendo la anterior. Al cambiar una foto existente, sube este número.
 * (En Shopify no hace falta: el CDN versiona cada imagen solo.)
 */
export const IMG_VERSION = "2";

export const productPhoto = (file: string) => `/productos/${file}?v=${IMG_VERSION}`;

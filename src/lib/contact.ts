/**
 * Número de WhatsApp de Yerko Mayorista (formato internacional, sin "+" ni espacios).
 * ⚠️ Reemplazar por el número real antes de publicar.
 */
export const WHATSAPP_NUMBER = "56900000000";

export function whatsappUrl(message = "Hola Yerko Mayorista 👋, tengo una consulta.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Redes sociales de Yerko Mayorista.
 * ⚠️ Reemplazar por las cuentas reales antes de publicar.
 */
export const SOCIAL = {
  handle: "@yerkomayorista",
  instagram: "https://www.instagram.com/yerkomayorista",
  tiktok: "https://www.tiktok.com/@yerkomayorista",
  facebook: "https://www.facebook.com/yerkomayorista",
};

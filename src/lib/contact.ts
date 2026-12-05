/**
 * Número de WhatsApp de Super Yerco (formato internacional, sin "+" ni espacios).
 * ⚠️ Reemplazar por el número real antes de publicar.
 */
export const WHATSAPP_NUMBER = "56900000000";

export function whatsappUrl(message = "Hola Super Yerco 👋, tengo una consulta.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

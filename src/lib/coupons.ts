import { formatCLP } from "./data";

/**
 * Cupones de la maqueta. Los de redes (TIKTOK10, INSTA10, FACE10) sirven para medir
 * qué canal vende: cada post lleva un link /discount/TIKTOK10 que lo aplica solo.
 *
 * Todo lo de acá es configurable con descuentos nativos de Shopify (porcentaje o envío
 * gratis, compra mínima, un uso por cliente, solo primera compra). Shopify no trae
 * "tope máximo" de descuento sin apps, por eso no se usa.
 */
export type Coupon = {
  code: string;
  label: string;
  /** Porcentaje de descuento sobre el subtotal */
  percent?: number;
  /** Despacho gratis sin importar el monto */
  freeShipping?: boolean;
  /** Compra mínima para usarlo */
  min: number;
  /** De dónde viene el cliente (para reportes) */
  channel: "bienvenida" | "tiktok" | "instagram" | "facebook" | "general";
};

export const WELCOME_CODE = "BIENVENIDO";

export const coupons: Coupon[] = [
  { code: WELCOME_CODE, label: "10% en tu primera compra", percent: 10, min: 15000, channel: "bienvenida" },
  { code: "TIKTOK10", label: "10% por venir de TikTok", percent: 10, min: 20000, channel: "tiktok" },
  { code: "INSTA10", label: "10% por venir de Instagram", percent: 10, min: 20000, channel: "instagram" },
  { code: "FACE10", label: "10% por venir de Facebook", percent: 10, min: 20000, channel: "facebook" },
  { code: "DESPACHOGRATIS", label: "Despacho gratis", freeShipping: true, min: 15000, channel: "general" },
];

export function findCoupon(code: string) {
  const c = code.trim().toUpperCase();
  return coupons.find((x) => x.code === c) ?? null;
}

export type CouponResult = {
  coupon: Coupon;
  /** Descuento en pesos (0 si aún no cumple el mínimo) */
  discount: number;
  freeShipping: boolean;
  /** Cuánto falta para poder usarlo */
  missing: number;
};

export function evaluateCoupon(coupon: Coupon, subtotal: number): CouponResult {
  const missing = Math.max(coupon.min - subtotal, 0);
  if (missing > 0) return { coupon, discount: 0, freeShipping: false, missing };
  const raw = coupon.percent ? Math.round((subtotal * coupon.percent) / 100) : 0;
  return {
    coupon,
    discount: raw,
    freeShipping: !!coupon.freeShipping,
    missing: 0,
  };
}

export function couponTerms(c: Coupon) {
  return `Compra mínima ${formatCLP(c.min)} · un uso por cliente`;
}

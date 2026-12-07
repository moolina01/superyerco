import { NextResponse, type NextRequest } from "next/server";

/**
 * Mismo formato que los links de descuento de Shopify:
 *   /discount/TIKTOK10              → aplica el cupón y lleva al inicio
 *   /discount/TIKTOK10?redirect=/ofertas → aplica el cupón y lleva a /ofertas
 * Así los links que se publiquen en redes sirven igual cuando la tienda pase a Shopify.
 */
export async function GET(request: NextRequest, { params }: RouteContext<"/discount/[code]">) {
  const { code } = await params;
  const redirect = request.nextUrl.searchParams.get("redirect");
  // Solo rutas internas, para no convertirlo en un redirector abierto
  const path = redirect && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : "/";
  const target = new URL(path, request.nextUrl.origin);
  target.searchParams.set("cupon", code);
  return NextResponse.redirect(target);
}

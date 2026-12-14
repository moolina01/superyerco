"use client";

import Link from "next/link";
import { FREE_SHIPPING_FROM, formatCLP, linePrice, wholesale } from "@/lib/data";
import { useCart } from "./CartProvider";
import { ProductTile } from "./ProductCard";
import { CouponField } from "./Coupon";
import { EmptyCartReorder } from "./account/Reorder";
import { CompleteOrder } from "./CompleteOrder";
import { SecurePayment } from "./PaymentBadges";
import { ClockIcon, etaText, useDeliveryEta } from "./FastDelivery";

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, savings, setQty, toast, coupon } = useCart();
  const missing = Math.max(FREE_SHIPPING_FROM - subtotal, 0);
  const progress = Math.min(subtotal / FREE_SHIPPING_FROM, 1) * 100;
  const eta = useDeliveryEta();

  return (
    <>
      {toast && (
        <div className="animate-slide-up fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-tinta px-5 py-3 text-sm text-white shadow-xl">
          ✓ {toast}
        </div>
      )}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-tinta/40 backdrop-blur-[2px] transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside data-note-layer
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-crema shadow-2xl transition-transform duration-500 ease-premium ${open ? "translate-x-0" : "translate-x-full"}`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-linea p-5">
          <h2 className="font-display text-2xl font-bold text-bosque">Tu carro</h2>
          <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-linea" aria-label="Cerrar">✕</button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="text-6xl">🧺</span>
            <p className="font-medium">Tu carro está vacío</p>
            <p className="text-sm text-tinta/60">Agrega productos y aprovecha el precio mayorista.</p>
            <button onClick={() => setOpen(false)} className="mt-2 rounded-full bg-bosque px-5 py-2.5 text-sm font-semibold text-crema">Seguir comprando</button>
            <EmptyCartReorder />
          </div>
        ) : (
          <>
            <div className="border-b border-linea px-5 py-4">
              <p className="text-sm">
                {missing > 0 ? (
                  <>Te faltan <b>{formatCLP(missing)}</b> para despacho gratis</>
                ) : (
                  <b className="text-bosque">🎉 ¡Tienes despacho gratis!</b>
                )}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-linea">
                <div className="h-full rounded-full bg-bosque transition-all duration-700 ease-premium" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-3 flex items-center gap-2.5 rounded-xl bg-bosque-dark px-3 py-2 text-[13px] text-crema">
                <ClockIcon className="h-7 w-7 shrink-0" />
                <span className="leading-tight">
                  <b className="block text-sol">Despacho en menos de 3 horas</b>
                  Llega <b className="tabular-nums">{etaText(eta)}</b>
                </span>
              </p>
            </div>
            <ul className="flex-1 divide-y divide-linea overflow-y-auto overscroll-contain px-5">
              {lines.map(({ product: p, qty }) => (
                <li key={p.id} className="flex gap-3 py-4">
                  <ProductTile product={p} className="h-16 w-16 shrink-0 text-3xl" />
                  <div className="flex-1">
                    <p className="font-medium leading-tight">{p.name}</p>
                    <p className="text-xs text-tinta/50">{p.unit} · {formatCLP(linePrice(p, qty))} c/u</p>
                    {qty >= wholesale(p).qty ? (
                      <p className="mt-1 w-fit rounded bg-sol px-1.5 py-0.5 text-[11px] font-bold text-tinta">✓ Precio mayorista aplicado</p>
                    ) : (
                      <p className="mt-1 text-[11px] font-semibold text-copihue-dark">
                        Lleva {wholesale(p).qty - qty} más y paga {formatCLP(wholesale(p).price)} c/u
                      </p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-linea bg-white">
                        <button onClick={() => setQty(p.id, qty - 1)} className="h-8 w-8 font-bold" aria-label="Quitar uno">−</button>
                        <span className="w-6 text-center text-sm tabular-nums">{qty}</span>
                        <button onClick={() => setQty(p.id, qty + 1)} className="h-8 w-8 font-bold" aria-label="Agregar uno">+</button>
                      </div>
                      <span className="font-semibold">{formatCLP(linePrice(p, qty) * qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
              <li>
                <CompleteOrder missing={missing} inCart={lines.map((l) => l.product.id)} />
              </li>
            </ul>
            <div className="space-y-2 border-t border-linea bg-white p-5">
              {savings > 0 && (
                <p className="flex justify-between text-sm text-copihue">
                  <span>Ahorro en ofertas</span>
                  <span>-{formatCLP(savings)}</span>
                </p>
              )}
              <CouponField className="mb-3" />
              {coupon && coupon.discount > 0 && (
                <p className="flex justify-between text-sm font-semibold text-bosque">
                  <span>Cupón {coupon.coupon.code}</span>
                  <span>-{formatCLP(coupon.discount)}</span>
                </p>
              )}
              {coupon?.freeShipping && (
                <p className="flex justify-between text-sm font-semibold text-bosque">
                  <span>Cupón {coupon.coupon.code}</span>
                  <span>Despacho gratis</span>
                </p>
              )}
              <p className="flex justify-between text-lg font-bold">
                <span>Subtotal</span>
                <span>{formatCLP(subtotal - (coupon?.discount ?? 0))}</span>
              </p>
              <Link
                href="/checkout"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-copihue py-3.5 text-center font-semibold text-white transition hover:brightness-110"
              >
                Ir a pagar
              </Link>
              <SecurePayment className="pt-2" />
            </div>
          </>
        )}
      </aside>
    </>
  );
}

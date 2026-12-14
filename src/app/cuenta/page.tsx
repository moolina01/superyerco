"use client";

/**
 * Cuenta del cliente: historial de pedidos con "Repetir pedido" y sus productos
 * frecuentes. En Shopify corresponde a la página de cuenta (customer.orders).
 */

import Link from "next/link";
import { useAccount } from "@/components/AccountProvider";
import { ProductCard } from "@/components/ProductCard";
import { OrderThumbs, ReorderButton, SignInForm } from "@/components/account/Reorder";
import { formatCLP, linePrice } from "@/lib/data";
import { formatOrderDate, frequentProducts, orderLines, orderTotal, orderUnits } from "@/lib/orders";

export default function AccountPage() {
  const { customer, orders, signOut } = useAccount();

  if (!customer) {
    return (
      <div className="shell grid place-items-center py-16">
        <div className="w-full max-w-sm rounded-3xl bg-white p-7 ring-1 ring-linea">
          <p className="font-display text-2xl font-extrabold text-tinta">Ingresa a tu cuenta</p>
          <p className="mt-1 text-sm text-tinta/65">Revisa tus pedidos y repítelos en un clic.</p>
          <div className="mt-5">
            <SignInForm />
          </div>
        </div>
      </div>
    );
  }

  const frequent = frequentProducts(orders);

  return (
    <div className="shell py-8 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-sol font-display text-3xl font-extrabold text-bosque-dark ring-4 ring-sol/30">
            {customer.name[0]}
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-tinta">Hola, {customer.name}</h1>
            <p className="text-sm text-tinta/60">{customer.email}</p>
          </div>
        </div>
        <button onClick={signOut} className="text-sm font-semibold text-tinta/60 underline underline-offset-2 hover:text-tinta">
          Cerrar sesión
        </button>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-tinta">Tus pedidos</h2>
      <div data-note="historial" className="mt-4 space-y-4">
        {orders.map((o, i) => (
          <article key={o.id} className="overflow-hidden rounded-3xl bg-white ring-1 ring-linea">
            <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:gap-8 md:p-6">
              <div className="md:w-52">
                <p className="flex items-center gap-2">
                  <span className="font-display text-xl font-extrabold text-tinta">Pedido #{o.id}</span>
                  {i === 0 && <span className="rounded-full bg-sol px-2 py-0.5 text-[11px] font-bold text-tinta">Último</span>}
                </p>
                <p className="text-sm text-tinta/60">{formatOrderDate(o.date)} · Entregado</p>
                <Link href={`/seguimiento?pedido=${o.id}`} className="mt-1 inline-block text-sm font-semibold text-bosque underline underline-offset-2">
                  Ver seguimiento
                </Link>
              </div>
              <OrderThumbs order={o} max={5} />
              <div className="leading-tight md:ml-auto md:text-right">
                <p className="font-bold text-tinta">{formatCLP(orderTotal(o))}</p>
                <p className="text-sm text-tinta/60">{orderUnits(o)} productos</p>
              </div>
              <ReorderButton order={o} className="md:shrink-0" />
            </div>
            <details className="group border-t border-linea">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3 text-sm font-semibold text-tinta/70 hover:text-tinta md:px-6">
                Ver productos
                <span className="transition group-open:rotate-180">⌄</span>
              </summary>
              <ul className="divide-y divide-linea px-5 pb-3 md:px-6">
                {orderLines(o).map(({ product: p, qty }) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                    <Link href={`/producto/${p.id}`} className="min-w-0 truncate hover:underline">
                      <b className="mr-2 tabular-nums">{qty}×</b>
                      {p.name} <span className="text-tinta/50">{p.unit}</span>
                    </Link>
                    <span className="shrink-0 tabular-nums">{formatCLP(linePrice(p, qty) * qty)}</span>
                  </li>
                ))}
              </ul>
            </details>
          </article>
        ))}
      </div>

      {frequent.length > 0 && (
        <>
          <h2 className="mt-12 text-2xl font-bold text-tinta">Vuelve a pedirlos</h2>
          <p className="text-sm text-tinta/60">Los productos que más compras</p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {frequent.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

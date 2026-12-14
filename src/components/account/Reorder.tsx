"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatCLP } from "@/lib/data";
import { flyToCart } from "@/lib/flyToCart";
import { formatOrderDate, orderLines, orderTotal, orderUnits, type PastOrder } from "@/lib/orders";
import { useAccount } from "../AccountProvider";
import { useCart } from "../CartProvider";
import { ClockIcon, etaText, useDeliveryEta } from "../FastDelivery";

export const RepeatIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 12a8 8 0 0114-5.3L20 9" />
    <path d="M20 4v5h-5" />
    <path d="M20 12a8 8 0 01-14 5.3L4 15" />
    <path d="M4 20v-5h5" />
  </svg>
);

/** Agrega todo el pedido al carro (en Shopify: un POST a /cart/add.js con todas las líneas) y abre el carro. */
export function useReorder() {
  const { add, notify, setOpen } = useCart();
  return (order: PastOrder, from?: HTMLElement | null) => {
    const lines = orderLines(order);
    if (lines.length === 0) return;
    lines.forEach((l) => add(l.product.id, l.qty));
    notify(`Agregamos ${orderUnits(order)} productos de tu pedido #${order.id}`);
    if (from) flyToCart(from, lines[0].product.id);
    setTimeout(() => setOpen(true), from ? 700 : 0);
  };
}

/** Botón "Repetir pedido" con confirmación breve al tocarlo. */
export function ReorderButton({ order, size = "md", className = "" }: { order: PastOrder; size?: "sm" | "md" | "lg"; className?: string }) {
  const reorder = useReorder();
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-base",
    lg: "h-14 px-6 text-lg sm:px-8",
  };
  return (
    <button
      onClick={(e) => {
        reorder(order, e.currentTarget);
        setDone(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setDone(false), 2400);
      }}
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold text-white shadow-sm transition ${sizes[size]} ${
        done ? "bg-bosque" : "bg-copihue hover:bg-copihue-dark hover:shadow-md"
      } ${className}`}
    >
      {done ? (
        <span className="animate-pop-in flex items-center gap-2">✓ Agregado al carro</span>
      ) : (
        <>
          <RepeatIcon className="h-5 w-5 transition duration-500 group-hover:rotate-180" />
          Repetir pedido
        </>
      )}
    </button>
  );
}

/** Miniaturas superpuestas de los productos del pedido. */
export function OrderThumbs({ order, max = 4, size = "h-12 w-12" }: { order: PastOrder; max?: number; size?: string }) {
  const lines = orderLines(order);
  const rest = lines.length - max;
  return (
    <div className="flex items-center">
      {lines.slice(0, max).map((l, i) => (
        <span key={l.product.id} className={`relative -ml-3 first:ml-0 ${size}`} style={{ zIndex: max - i }}>
          <span className="relative grid h-full w-full place-items-center overflow-hidden rounded-full bg-crema text-xl shadow-md ring-2 ring-white">
            {l.product.image ? (
              <Image src={l.product.image} alt={l.product.name} fill sizes="56px" className="object-contain p-1.5" />
            ) : (
              <span aria-hidden>{l.product.emoji}</span>
            )}
          </span>
          {l.qty > 1 && (
            <span className="absolute -bottom-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-tinta px-1 text-[10px] font-bold text-white ring-2 ring-white">
              {l.qty}
            </span>
          )}
        </span>
      ))}
      {rest > 0 && (
        <span className={`-ml-3 grid place-items-center rounded-full bg-musgo text-sm font-bold text-bosque ring-2 ring-white ${size}`}>+{rest}</span>
      )}
    </div>
  );
}

/** Banner del inicio para clientes con sesión: su último pedido, listo para repetir. */
export function ReorderBanner() {
  const { customer, orders } = useAccount();
  const eta = useDeliveryEta();
  const last = orders[0];
  if (!customer || !last) return null;

  return (
    <section data-note="repetir" className="animate-fade-in relative mt-6 overflow-hidden rounded-3xl bg-white ring-1 ring-linea">
      {/* Franja de color a la izquierda */}
      <div aria-hidden className="absolute inset-y-0 left-0 w-2 bg-gradient-to-b from-sol to-copihue" />
      <div aria-hidden className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-sol/20 blur-2xl" />

      <div className="relative flex flex-col gap-5 p-5 pl-7 md:flex-row md:items-center md:gap-8 md:p-6 md:pl-9 lg:px-10">
        <div className="flex min-w-0 items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sol font-display text-2xl font-extrabold text-bosque-dark ring-4 ring-sol/30">
            {customer.name[0]}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-bosque">Hola, {customer.name} 👋</p>
            <p className="font-display text-2xl font-extrabold leading-tight text-tinta lg:text-3xl">
              ¿Repetimos tu pedido del {formatOrderDate(last.date)}?
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:ml-auto">
          <OrderThumbs order={last} />
          <div className="leading-tight">
            <p className="font-bold text-tinta">
              {orderUnits(last)} productos · {formatCLP(orderTotal(last))}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-tinta/65">
              <ClockIcon className="h-4 w-4" />
              Llega <b className="font-semibold text-bosque">{etaText(eta)}</b>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 md:shrink-0">
          <ReorderButton order={last} size="lg" className="flex-1 md:flex-none" />
          <Link href="/cuenta" className="shrink-0 text-sm font-semibold text-tinta/70 underline underline-offset-2 hover:text-bosque">
            Ver pedido
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Carro vacío con sesión: ofrece repetir el último pedido. */
export function EmptyCartReorder() {
  const { customer, orders } = useAccount();
  const last = orders[0];
  if (!customer || !last) return null;
  return (
    <div className="mt-4 w-full rounded-2xl bg-white p-4 text-left ring-1 ring-linea">
      <p className="text-sm font-semibold text-tinta">Tu último pedido · {formatOrderDate(last.date)}</p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <OrderThumbs order={last} max={3} size="h-10 w-10" />
        <span className="text-sm font-bold text-tinta">{formatCLP(orderTotal(last))}</span>
      </div>
      <ReorderButton order={last} size="sm" className="mt-3 w-full" />
    </div>
  );
}

/** Ingreso de la maqueta. Shopify pide el correo y envía un código; aquí se entra directo. */
export function SignInForm({ onDone }: { onDone?: () => void }) {
  const { signIn } = useAccount();
  const { notify } = useCart();
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) return setError(true);
        signIn(email.trim());
        notify("¡Hola! Tu último pedido está listo para repetir");
        onDone?.();
      }}
    >
      <label className="block">
        <span className="text-xs font-semibold text-tinta/60">Correo electrónico</span>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(false);
          }}
          placeholder="tu@correo.cl"
          className={`mt-1 h-11 w-full rounded-xl border bg-white px-3 text-sm outline-none transition focus:border-bosque focus:ring-2 focus:ring-bosque/15 ${error ? "border-oferta" : "border-linea"}`}
        />
      </label>
      {error && <p className="mt-1 text-xs text-oferta">Ingresa un correo válido</p>}
      <button type="submit" className="mt-3 h-11 w-full rounded-full bg-bosque text-sm font-bold text-white transition hover:bg-bosque-dark">
        Continuar
      </button>
      <p className="mt-2 text-center text-[11px] text-tinta/45">Maqueta: entras directo, sin código de verificación</p>
    </form>
  );
}

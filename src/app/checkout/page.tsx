"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { ProductTile } from "@/components/ProductCard";
import { StoreIcon, TruckIcon } from "@/components/DeliveryIcons";
import { FREE_SHIPPING_FROM, SHIPPING_COST, branches, formatCLP, linePrice } from "@/lib/data";

type Mode = "despacho" | "retiro";
const slots = ["10:00 – 12:00", "12:00 – 14:00", "15:00 – 17:00", "18:00 – 20:00"];
const days = ["Hoy", "Mañana", "Pasado mañana"];
const payments = [
  { id: "debito", label: "Tarjeta de débito", e: "💳" },
  { id: "credito", label: "Tarjeta de crédito", e: "💳" },
  { id: "transferencia", label: "Transferencia", e: "🏦" },
  { id: "efectivo", label: "Efectivo al recibir", e: "💵" },
];

export default function CheckoutPage() {
  const { lines, subtotal, savings, branch, setBranch, clear, delivery } = useCart();
  const [step, setStep] = useState(1);
  const [mode, setMode] = useState<Mode>(delivery);
  const [address, setAddress] = useState({ name: "", street: "", city: "Concepción", phone: "" });
  const [day, setDay] = useState(days[0]);
  const [slot, setSlot] = useState(slots[1]);
  const [pay, setPay] = useState("debito");
  const [order, setOrder] = useState<null | { id: string; total: number }>(null);

  const shipping = mode === "retiro" || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const addressOk = mode === "retiro" || (address.name && address.street && address.phone);

  if (order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="animate-pop mx-auto grid h-20 w-20 place-items-center rounded-full bg-bosque text-4xl text-white">✓</div>
        <h1 className="mt-6 font-display text-4xl font-bold text-bosque">¡Pedido confirmado!</h1>
        <p className="mt-2 text-tinta/70">Pedido <b>#{order.id}</b> por <b>{formatCLP(order.total)}</b></p>
        <div className="mt-6 rounded-3xl border border-linea bg-white p-6 text-left text-sm">
          <p>{mode === "despacho" ? `Despacho a ${address.street}, ${address.city}` : `Retiro en sucursal ${branch}`}</p>
          <p className="mt-1">🕑 {day}, {slot}</p>
          <p className="mt-1">{payments.find((p) => p.id === pay)?.e} {payments.find((p) => p.id === pay)?.label}</p>
        </div>
        <Link href="/" className="mt-8 inline-block rounded-full bg-bosque px-6 py-3 font-semibold text-crema">Volver al inicio</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <span className="text-6xl">🧺</span>
        <h1 className="mt-4 font-display text-3xl font-bold text-bosque">Tu carro está vacío</h1>
        <Link href="/" className="mt-6 inline-block rounded-full bg-bosque px-6 py-3 font-semibold text-crema">Ir a comprar</Link>
      </div>
    );
  }

  const card = (active: boolean) =>
    `rounded-2xl border-2 p-4 text-left transition ${active ? "border-bosque bg-bosque/5" : "border-linea bg-white hover:border-bosque/40"}`;
  const input = "h-11 w-full rounded-xl border border-linea bg-white px-3 text-sm outline-none focus:border-bosque focus:ring-4 focus:ring-bosque/10";

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <h1 className="font-display text-4xl font-bold text-bosque">Finalizar compra</h1>

      <ol className="mt-6 flex gap-2 text-sm">
        {["Entrega", "Horario", "Pago"].map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${step > i ? "bg-bosque text-white" : "bg-linea text-tinta/50"}`}>
              {step > i + 1 ? "✓" : i + 1}
            </span>
            <span className={step === i + 1 ? "font-semibold" : "text-tinta/50"}>{s}</span>
            {i < 2 && <span className="h-px flex-1 bg-linea" />}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <section className="rounded-3xl border border-linea bg-white/60 p-6">
          {step === 1 && (
            <>
              <h2 className="text-xl font-semibold">¿Cómo quieres recibir tu pedido?</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button className={card(mode === "despacho")} onClick={() => setMode("despacho")}>
                  <TruckIcon className="h-10 w-12" />
                  <p className="mt-1 font-semibold">Despacho a domicilio</p>
                  <p className="text-sm text-tinta/60">{subtotal >= FREE_SHIPPING_FROM ? "Gratis" : formatCLP(SHIPPING_COST)}</p>
                </button>
                <button className={card(mode === "retiro")} onClick={() => setMode("retiro")}>
                  <StoreIcon className="h-10 w-12" />
                  <p className="mt-1 font-semibold">Retiro en tienda</p>
                  <p className="text-sm text-tinta/60">Gratis · listo en 2 horas</p>
                </button>
              </div>
              {mode === "despacho" ? (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <input className={input} placeholder="Nombre completo" value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} />
                  <input className={input} placeholder="Teléfono" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} />
                  <input className={`${input} sm:col-span-2`} placeholder="Calle y número" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} />
                  <select className={input} value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })}>
                    {branches.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </div>
              ) : (
                <div className="mt-6 grid gap-2 sm:grid-cols-3">
                  {branches.map((b) => (
                    <button key={b} className={card(branch === b)} onClick={() => setBranch(b)}>
                      <p className="font-semibold">{b}</p>
                      <p className="text-xs text-tinta/60">Abierto 8:00 – 22:00</p>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-xl font-semibold">Elige día y horario</h2>
              <div className="mt-4 flex gap-2">
                {days.map((d) => (
                  <button key={d} className={`${card(day === d)} flex-1 text-center`} onClick={() => setDay(d)}>{d}</button>
                ))}
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {slots.map((s, i) => {
                  const full = day === "Hoy" && i === 0;
                  return (
                    <button key={s} disabled={full} className={`${card(slot === s)} disabled:cursor-not-allowed disabled:opacity-40`} onClick={() => setSlot(s)}>
                      <p className="font-semibold">{s}</p>
                      <p className="text-xs text-tinta/60">{full ? "Sin cupos" : "Disponible"}</p>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-xl font-semibold">Medio de pago</h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {payments.map((p) => (
                  <button key={p.id} className={card(pay === p.id)} onClick={() => setPay(p.id)}>
                    <span className="text-2xl">{p.e}</span>
                    <p className="mt-1 font-semibold">{p.label}</p>
                  </button>
                ))}
              </div>
              <p className="mt-4 rounded-xl bg-lluvia p-3 text-sm">ℹ️ Maqueta: no se realiza ningún cobro real.</p>
            </>
          )}

          <div className="mt-8 flex justify-between">
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} className="rounded-full px-5 py-3 font-semibold text-bosque hover:bg-bosque/10">← Volver</button>
            ) : <span />}
            {step < 3 ? (
              <button
                disabled={!addressOk}
                onClick={() => setStep(step + 1)}
                className="rounded-full bg-bosque px-6 py-3 font-semibold text-crema transition hover:bg-bosque-dark disabled:opacity-40"
              >
                Continuar
              </button>
            ) : (
              <button
                onClick={() => {
                  setOrder({ id: String(Math.floor(100000 + Math.random() * 900000)), total });
                  clear();
                  window.scrollTo({ top: 0 });
                }}
                className="rounded-full bg-copihue px-6 py-3 font-semibold text-white transition hover:brightness-110"
              >
                Pagar {formatCLP(total)}
              </button>
            )}
          </div>
        </section>

        <aside className="h-fit rounded-3xl border border-linea bg-white p-6 lg:sticky lg:top-40">
          <h2 className="font-semibold">Resumen ({lines.length} productos)</h2>
          <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto">
            {lines.map(({ product: p, qty }) => (
              <li key={p.id} className="flex items-center gap-3 text-sm">
                <ProductTile product={p} className="h-10 w-10 shrink-0 text-xl" />
                <span className="flex-1">{qty} × {p.name}</span>
                <span className="font-medium">{formatCLP(linePrice(p, qty) * qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1.5 border-t border-linea pt-4 text-sm">
            <p className="flex justify-between"><span>Subtotal</span><span>{formatCLP(subtotal)}</span></p>
            {savings > 0 && <p className="flex justify-between text-copihue"><span>Ahorro</span><span>-{formatCLP(savings)}</span></p>}
            <p className="flex justify-between"><span>{mode === "retiro" ? "Retiro" : "Despacho"}</span><span>{shipping === 0 ? "Gratis" : formatCLP(shipping)}</span></p>
            <p className="flex justify-between pt-2 text-lg font-bold"><span>Total</span><span>{formatCLP(total)}</span></p>
          </div>
        </aside>
      </div>
    </div>
  );
}

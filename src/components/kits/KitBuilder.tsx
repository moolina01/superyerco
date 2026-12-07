"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatCLP, linePrice, wholesale } from "@/lib/data";
import { kitLines, kitTotals, type Kit } from "@/lib/kits";
import { useCart } from "../CartProvider";
import { NetworkIcon } from "./KitCover";

/** Armador del kit: elegir personas, ajustar cantidades, quitar lo que no quieres y agregar todo. */
export function KitBuilder({ kit }: { kit: Kit }) {
  const { add, notify, setOpen } = useCart();
  const [people, setPeople] = useState(kit.serves);
  const [qtys, setQtys] = useState(() => Object.fromEntries(kitLines(kit).map((l) => [l.product.id, l.qty])));
  const [removed, setRemoved] = useState<Set<string>>(new Set());

  const base = kitLines(kit, people);
  const lines = base.map((l) => ({ ...l, qty: qtys[l.product.id] ?? l.qty }));
  const chosen = lines.filter((l) => !removed.has(l.product.id));
  const { total, savings, count } = kitTotals(chosen);

  const choosePeople = (n: number) => {
    setPeople(n);
    setQtys(Object.fromEntries(kitLines(kit, n).map((l) => [l.product.id, l.qty])));
  };
  const setQty = (id: string, q: number) => setQtys((s) => ({ ...s, [id]: Math.max(1, Math.min(q, 99)) }));
  const toggle = (id: string) =>
    setRemoved((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const addKit = () => {
    chosen.forEach((l) => add(l.product.id, l.qty));
    notify(`${kit.name} agregado al carro · ${count} productos`);
    setOpen(true);
  };

  return (
    <div>
      <p className="flex items-center gap-1.5 text-sm font-semibold text-tinta/60">
        <NetworkIcon network={kit.social.network} />
        Visto en {kit.social.network}
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold leading-none text-tinta lg:text-5xl">{kit.name}</h1>
      <p className="mt-3 text-lg text-tinta/80">{kit.tagline}</p>
      <p className="mt-2 text-sm text-tinta/60">{kit.description}</p>

      {kit.servingOptions && (
        <div className="mt-6">
          <p className="text-sm font-semibold text-tinta">¿Para cuántas personas?</p>
          <div className="mt-2 inline-flex rounded-full bg-musgo p-1">
            {kit.servingOptions.map((n) => (
              <button
                key={n}
                onClick={() => choosePeople(n)}
                aria-pressed={people === n}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${people === n ? "bg-bosque text-white shadow" : "text-bosque hover:bg-white/60"}`}
              >
                {n} personas
              </button>
            ))}
          </div>
        </div>
      )}

      <ul className="mt-6 divide-y divide-linea rounded-2xl border border-linea bg-white">
        {lines.map(({ product: p, qty, note }) => {
          const off = removed.has(p.id);
          const w = wholesale(p);
          const atWholesale = qty >= w.qty;
          return (
            <li key={p.id} className={`flex items-center gap-3 px-3 py-3 transition sm:px-4 ${off ? "opacity-45" : ""}`}>
              <input
                type="checkbox"
                checked={!off}
                onChange={() => toggle(p.id)}
                aria-label={off ? `Incluir ${p.name}` : `Quitar ${p.name}`}
                className="h-5 w-5 shrink-0 rounded accent-bosque"
              />
              <Link href={`/producto/${p.id}`} className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-linea">
                {p.image ? <Image src={p.image} alt="" fill sizes="56px" className="object-contain p-1" /> : <span className="grid h-full place-items-center text-2xl">{p.emoji}</span>}
              </Link>
              <div className="min-w-0 flex-1">
                <p className={`line-clamp-1 text-sm font-medium text-tinta ${off ? "line-through" : ""}`}>{p.name}</p>
                <p className="text-xs text-tinta/55">
                  {p.brand} · {p.unit}
                  {note && ` · ${note}`}
                </p>
                {atWholesale && !off && (
                  <p className="mt-0.5 text-[11px] font-bold text-bosque">✓ Precio mayorista {formatCLP(w.price)} c/u</p>
                )}
              </div>
              <div className="flex shrink-0 items-center rounded-full border border-linea">
                <button onClick={() => setQty(p.id, qty - 1)} disabled={off || qty <= 1} className="h-8 w-8 font-bold text-tinta disabled:opacity-30" aria-label="Quitar uno">
                  −
                </button>
                <span className="w-6 text-center text-sm font-semibold tabular-nums">{qty}</span>
                <button onClick={() => setQty(p.id, qty + 1)} disabled={off} className="h-8 w-8 font-bold text-tinta disabled:opacity-30" aria-label="Agregar uno">
                  +
                </button>
              </div>
              <span className="hidden w-20 shrink-0 text-right text-sm font-semibold tabular-nums sm:block">{off ? "—" : formatCLP(linePrice(p, qty) * qty)}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-linea">
        <div className="flex items-baseline justify-between">
          <span className="text-tinta/70">Total del kit</span>
          <span className="font-display text-3xl font-extrabold text-tinta">{formatCLP(total)}</span>
        </div>
        {savings > 0 && (
          <p className="mt-1 text-right text-sm font-semibold text-bosque">Ahorras {formatCLP(savings)} con precio mayorista y ofertas</p>
        )}
        <button
          onClick={addKit}
          disabled={chosen.length === 0}
          className="mt-4 h-14 w-full rounded-full bg-copihue text-lg font-semibold text-white transition hover:bg-copihue-dark active:scale-[0.99] disabled:opacity-40"
        >
          Agregar kit al carro · {count} productos
        </button>
        <p className="mt-2 text-center text-xs text-tinta/55">Puedes quitar productos o cambiar cantidades antes de agregarlo.</p>
      </div>
    </div>
  );
}

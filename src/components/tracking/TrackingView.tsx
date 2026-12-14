"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useAccount } from "../AccountProvider";
import { OrderJourney } from "./OrderJourney";

const perks = [
  { title: "Aviso en cada etapa", text: "Te escribimos por WhatsApp y correo cuando cambia el estado." },
  { title: "Repartidor en el mapa", text: "Mira dónde va tu pedido y cuántos minutos le faltan." },
  { title: "Productos revisados", text: "Elegimos tus frescos y revisamos fechas antes de salir." },
];

/** Seguimiento del pedido (página del tema con la información de la app de despacho). */
export function TrackingView() {
  const params = useSearchParams();
  const router = useRouter();
  const { orders } = useAccount();
  const id = params.get("pedido") ?? orders[0]?.id ?? "1042";
  const [query, setQuery] = useState("");

  return (
    <div className="shell py-8 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-tinta lg:text-4xl">Seguimiento de pedido</h1>
          <p className="mt-1 text-tinta/65">De la sucursal a tu puerta en menos de 3 horas.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const n = query.replace(/\D/g, "");
            if (n) router.push(`/seguimiento?pedido=${n}`);
          }}
          className="flex w-full gap-2 sm:w-auto"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            inputMode="numeric"
            placeholder="N° de pedido, ej. 1042"
            aria-label="Número de pedido"
            className="h-11 min-w-0 flex-1 rounded-full border border-linea bg-white px-4 text-sm outline-none focus:border-bosque sm:w-56"
          />
          <button className="h-11 shrink-0 rounded-full bg-bosque px-5 text-sm font-bold text-white hover:bg-bosque-dark">Buscar</button>
        </form>
      </div>

      <OrderJourney key={id} orderId={id} className="mt-6" />

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {perks.map((p) => (
          <div key={p.title} className="rounded-2xl bg-white p-5 ring-1 ring-linea">
            <p className="font-bold text-tinta">{p.title}</p>
            <p className="mt-1 text-sm text-tinta/65">{p.text}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-tinta/55">
        ¿Problemas con tu pedido?{" "}
        <Link href="/" className="font-semibold text-bosque underline underline-offset-2">
          Escríbenos por WhatsApp
        </Link>
      </p>
    </div>
  );
}

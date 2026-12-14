"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { discountPct, formatCLP, getProduct } from "@/lib/data";
import { FLASH_DEALS, msUntilMidnight } from "@/lib/flash";
import { AddToCart } from "./AddToCart";

export const BoltIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M13.5 2L4 13.5h6.5L9 22l10-12h-6.6z" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

/** Horas, minutos y segundos hasta la medianoche. null hasta montar (evita diferencias de hidratación). */
export function useCountdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(msUntilMidnight(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  if (left === null) return null;
  const s = Math.floor(left / 1000);
  return { h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** "05:12:33" en texto corrido. */
export function CountdownText() {
  const c = useCountdown();
  return <span className="tabular-nums">{c ? `${pad(c.h)}:${pad(c.m)}:${pad(c.s)}` : "--:--:--"}</span>;
}

/** Cuenta regresiva en bloques, como un marcador. */
function Countdown({ className = "" }: { className?: string }) {
  const c = useCountdown();
  const parts = [
    { v: c?.h, l: "horas" },
    { v: c?.m, l: "min" },
    { v: c?.s, l: "seg" },
  ];
  return (
    <div className={`flex items-start gap-1.5 ${className}`} role="timer" aria-label="Tiempo restante de la oferta">
      {parts.map((p, i) => (
        <div key={p.l} className="flex items-start gap-1.5">
          <div className="text-center">
            <span className="block min-w-[3.25rem] overflow-hidden rounded-xl bg-white px-2 py-1.5 font-display text-3xl font-extrabold leading-none text-tinta shadow-md tabular-nums lg:min-w-[3.75rem] lg:text-4xl">
              <span key={p.v} className={i === 2 ? "inline-block animate-digit" : undefined}>
                {p.v === undefined ? "--" : pad(p.v)}
              </span>
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wider text-white/75">{p.l}</span>
          </div>
          {i < 2 && <span className="pt-1.5 font-display text-2xl font-extrabold text-white/80 lg:text-3xl">:</span>}
        </div>
      ))}
    </div>
  );
}

/** Tarjeta de producto en oferta relámpago, con barra de unidades vendidas. */
function FlashCard({ id, stock, sold }: { id: string; stock: number; sold: number }) {
  const p = getProduct(id);
  if (!p) return null;
  const left = stock - sold;
  const pctSold = Math.round((sold / stock) * 100);
  const low = left <= 10;

  return (
    <article className="group flex w-[46vw] max-w-[220px] shrink-0 snap-start flex-col rounded-2xl bg-white p-3 ring-1 ring-linea transition duration-500 hover:shadow-xl hover:shadow-tinta/5 sm:w-auto sm:max-w-none sm:p-4">
      <Link href={`/producto/${p.id}`} className="relative block">
        <span className="absolute left-0 top-0 z-10 flex items-center gap-0.5 rounded-lg bg-oferta py-0.5 pl-1 pr-2 font-display text-base font-extrabold text-white shadow-md sm:text-lg">
          <BoltIcon className="h-4 w-4 text-sol" />-{discountPct(p)}%
        </span>
        <div className="relative aspect-square overflow-hidden">
          {p.image && (
            <Image src={p.image} alt={`${p.name} ${p.brand}`} fill sizes="220px" className="object-contain transition duration-700 ease-premium group-hover:scale-105" />
          )}
        </div>
      </Link>
      <p className="mt-3 truncate text-xs text-tinta/55 sm:text-sm">{p.brand}</p>
      <Link href={`/producto/${p.id}`} className="line-clamp-2 min-h-[2.5rem] text-sm leading-snug text-tinta hover:underline sm:text-base">
        {p.name} {p.unit}
      </Link>
      <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
        <span className="text-xl font-bold text-oferta sm:text-2xl">{formatCLP(p.price)}</span>
        <span className="text-xs text-tinta/45 line-through sm:text-sm">{formatCLP(p.oldPrice!)}</span>
      </p>

      {/* Unidades vendidas */}
      <div className="mt-3">
        <div className="h-2 overflow-hidden rounded-full bg-[#fde3d4]">
          <div className="h-full rounded-full bg-gradient-to-r from-copihue to-oferta" style={{ width: `${pctSold}%` }} />
        </div>
        <p className={`mt-1.5 text-xs font-semibold ${low ? "text-oferta" : "text-tinta/60"}`}>
          {low ? `¡Quedan solo ${left}!` : `Vendido ${pctSold}% · quedan ${left}`}
        </p>
      </div>

      <div className="mt-auto pt-3">
        <AddToCart id={p.id} />
      </div>
    </article>
  );
}

/** Sección del inicio: ofertas que terminan hoy a medianoche. */
export function FlashSale() {
  return (
    <section data-note="relampago" className="mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-oferta via-[#ea3a12] to-copihue lg:mt-12">
      <div className="lg:flex">
        {/* Encabezado con la cuenta regresiva */}
        <div className="relative flex flex-col justify-center overflow-hidden px-6 pb-5 pt-6 text-white lg:w-[300px] lg:shrink-0 lg:px-8 lg:py-10 xl:w-[340px]">
          <BoltIcon className="pointer-events-none absolute -right-10 -top-6 h-56 w-56 rotate-12 text-white/10 lg:-bottom-10 lg:top-auto lg:h-72 lg:w-72" />
          <p className="relative flex w-fit items-center gap-1.5 rounded-full bg-sol px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-tinta">
            <BoltIcon className="h-4 w-4 motion-safe:animate-flicker" />
            Solo por hoy
          </p>
          <h2 className="relative mt-3 font-display text-4xl font-extrabold leading-[0.95] lg:text-5xl">
            Ofertas
            <br className="hidden lg:block" /> relámpago
          </h2>
          <p className="relative mt-2 text-sm text-white/85">Terminan en</p>
          <Countdown className="relative mt-2" />
          <p className="relative mt-4 hidden text-xs text-white/70 lg:block">Nuevas ofertas cada día a las 00:00 · hasta agotar stock</p>
        </div>

        {/* Productos */}
        <div className="no-scrollbar flex snap-x gap-3 overflow-x-auto scroll-px-6 px-6 pb-6 lg:grid lg:flex-1 lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:py-6 lg:pl-0 lg:pr-6">
          {FLASH_DEALS.map((d) => (
            <FlashCard key={d.id} {...d} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Aviso en la ficha de producto cuando está en oferta relámpago. */
export function FlashBadge({ stock, sold }: { stock: number; sold: number }) {
  return (
    <div className="flex w-fit items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-oferta to-copihue py-2 pl-3 pr-4 text-white shadow-md">
      <BoltIcon className="h-6 w-6 shrink-0 text-sol motion-safe:animate-flicker" />
      <span className="leading-tight">
        <b className="block text-sm">Oferta relámpago · termina en <CountdownText /></b>
        <span className="text-xs text-white/85">Quedan {stock - sold} unidades a este precio</span>
      </span>
    </div>
  );
}

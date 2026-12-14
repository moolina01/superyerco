"use client";

import { useEffect, useState } from "react";
import { CUTOFF_HOUR, deliveryEta, formatLeft, type DeliveryEta } from "@/lib/delivery";
import { FREE_SHIPPING_FROM, formatCLP } from "@/lib/data";

/**
 * Sello del despacho rápido: un cronómetro marcando las 3:00, con el cuarto de
 * esfera (las 3 horas) relleno. Se usa igual en todo el sitio para que se reconozca.
 */
export function ClockIcon({ className = "h-6 w-6", mono = false }: { className?: string; mono?: boolean }) {
  if (mono) {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20 4h8M24 4v5M37 12l3-3" />
        <path d="M24 27V13a14 14 0 0114 14z" fill="currentColor" fillOpacity=".3" stroke="none" />
        <circle cx="24" cy="27" r="17" />
        <path d="M24 27V15M24 27h10" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {/* Botón y corona del cronómetro */}
      <rect x="19" y="2" width="10" height="5" rx="2" fill="#0b5d27" />
      <rect x="22" y="6" width="4" height="4" fill="#0b5d27" />
      <rect x="36" y="8.5" width="5" height="4" rx="1.5" transform="rotate(45 38.5 10.5)" fill="#0b5d27" />
      {/* Esfera */}
      <circle cx="24" cy="27" r="19" fill="#f06a0c" />
      <circle cx="24" cy="27" r="15" fill="#fff" />
      {/* Las 3 horas: de las 12 a las 3 */}
      <path d="M24 27V12a15 15 0 0115 15z" fill="#ffc21a" />
      {/* Manillas marcando las 3:00 */}
      <path d="M24 27V15.5M24 27h9.5" stroke="#16231a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="27" r="2.6" fill="#16231a" />
    </svg>
  );
}

/** Hora actual, refrescada cada 30 s. Es null hasta montar en el navegador (evita diferencias de hidratación). */
export function useDeliveryEta(): DeliveryEta | null {
  const [eta, setEta] = useState<DeliveryEta | null>(null);
  useEffect(() => {
    const tick = () => setEta(deliveryEta(new Date()));
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, []);
  return eta;
}

/** "hoy antes de las 17:45" o, mientras carga, el texto fijo del horario. */
export function etaText(eta: DeliveryEta | null) {
  return eta ? `${eta.day} antes de las ${eta.by}` : "hoy mismo";
}

/** Barra de anuncios sobre el header (sección "Announcement bar" del tema de Shopify). */
export function AnnouncementBar() {
  const eta = useDeliveryEta();
  const live = eta && eta.minutesLeft > 0;

  return (
    <div data-note="despacho" className="relative overflow-hidden bg-bosque-dark text-crema">
      {/* Líneas de velocidad de fondo */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-[repeating-linear-gradient(90deg,transparent_0_22px,rgba(255,194,26,.07)_22px_60px)] [mask-image:linear-gradient(90deg,#000,transparent)] md:block" />
      <div className="shell relative flex h-10 items-center justify-center gap-2.5 text-[13px] sm:text-sm">
        <ClockIcon className="h-6 w-6 shrink-0 motion-safe:animate-tick" />
        <p className="truncate">
          <b className="font-display text-[15px] font-extrabold tracking-wide text-sol sm:text-base">
            <span className="sm:hidden">En menos de 3 h</span>
            <span className="hidden sm:inline">Despacho en menos de 3 horas</span>
          </b>
          <span className="mx-2 text-crema/35">·</span>
          {live ? (
            <>
              <span className="hidden sm:inline">Pide en los próximos </span>
              <b className="hidden tabular-nums sm:inline">{formatLeft(eta.minutesLeft)}</b>
              <span className="hidden sm:inline"> y llega </span>
              <span className="sm:hidden">Llega </span>
              <b className="tabular-nums">hoy antes de las {eta.by}</b>
            </>
          ) : (
            <>
              Llega <b>{etaText(eta)}</b>
            </>
          )}
          <span className="hidden lg:inline">
            <span className="mx-2 text-crema/35">·</span>
            Gratis sobre {formatCLP(FREE_SHIPPING_FROM)}
          </span>
        </p>
      </div>
    </div>
  );
}

/** Tarjeta de promesa de entrega en la ficha de producto, junto al botón de compra. */
export function DeliveryPromise({ city }: { city: string }) {
  const eta = useDeliveryEta();
  const live = eta && eta.minutesLeft > 0;

  return (
    <div data-note="promesa" className="relative mt-5 overflow-hidden rounded-2xl bg-bosque-dark p-4 text-crema sm:max-w-md">
      <div className="relative flex items-center gap-3.5">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
          <ClockIcon className="h-10 w-10" />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-sol">Despacho en menos de 3 h</span>
          <span className="mt-1 block text-lg font-bold">
            Recíbelo <span className="text-sol tabular-nums">{etaText(eta)}</span>
          </span>
          <span className="mt-0.5 block text-[13px] text-crema/70">
            {live ? (
              <>
                Pide en los próximos <b className="tabular-nums text-crema">{formatLeft(eta.minutesLeft)}</b> · {city}
              </>
            ) : (
              <>Pedidos de 9:00 a {CUTOFF_HOUR}:00 · {city}</>
            )}
          </span>
        </span>
      </div>
    </div>
  );
}

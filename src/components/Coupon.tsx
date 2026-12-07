"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WELCOME_CODE, couponTerms, findCoupon } from "@/lib/coupons";
import { formatCLP } from "@/lib/data";
import { useCart } from "./CartProvider";
import { LogoBadge } from "./Logo";

const TagIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L3 13V3h10l7.6 7.6a2 2 0 010 2.8z" />
    <circle cx="7.5" cy="7.5" r="1.5" />
  </svg>
);

/** Campo para ingresar un cupón; si ya hay uno aplicado muestra su estado. */
export function CouponField({ className = "" }: { className?: string }) {
  const { coupon, applyCoupon, removeCoupon } = useCart();
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (coupon) {
    const ok = coupon.missing === 0;
    return (
      <div className={`rounded-xl border border-dashed px-3 py-2.5 text-sm ${ok ? "border-bosque/40 bg-musgo" : "border-copihue/50 bg-sol/15"} ${className}`}>
        <div className="flex items-center gap-2">
          <TagIcon className={`h-4 w-4 shrink-0 ${ok ? "text-bosque" : "text-copihue-dark"}`} />
          <span className="font-bold tracking-wide">{coupon.coupon.code}</span>
          <span className="truncate text-tinta/60">{coupon.coupon.label}</span>
          <button onClick={removeCoupon} className="ml-auto shrink-0 text-xs font-semibold text-tinta/60 underline underline-offset-2 hover:text-tinta">
            Quitar
          </button>
        </div>
        {!ok && (
          <p className="mt-1 text-xs font-semibold text-copihue-dark">
            Agrega {formatCLP(coupon.missing)} más para usar este cupón
          </p>
        )}
      </div>
    );
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className={`flex items-center gap-1.5 text-sm font-semibold text-bosque hover:underline ${className}`}>
        <TagIcon />
        ¿Tienes un cupón?
      </button>
    );
  }

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        if (!code.trim()) return;
        const err = applyCoupon(code);
        setError(err);
        if (!err) setCode("");
      }}
    >
      <div className="flex gap-2">
        <input
          autoFocus
          value={code}
          onChange={(e) => {
            setCode(e.target.value.toUpperCase());
            setError(null);
          }}
          placeholder="Código del cupón"
          aria-label="Código del cupón"
          className="h-10 min-w-0 flex-1 rounded-xl border border-linea bg-white px-3 text-sm font-semibold uppercase tracking-wide outline-none placeholder:font-normal placeholder:normal-case placeholder:tracking-normal focus:border-bosque focus:ring-4 focus:ring-bosque/10"
        />
        <button className="h-10 shrink-0 rounded-xl bg-bosque px-4 text-sm font-semibold text-white transition hover:bg-bosque-dark">Aplicar</button>
      </div>
      {error && <p className="mt-1.5 text-xs font-semibold text-oferta">{error}</p>}
    </form>
  );
}

const SEEN_KEY = "yerko:bienvenida";
const DELAY_MS = 7000;

/**
 * 1) Aplica solo el cupón que venga en el link (?cupon=TIKTOK10), útil para posts en redes.
 * 2) A los pocos segundos muestra, una sola vez, una tarjeta de bienvenida con cupón,
 *    sin tapar la página (esquina en escritorio, franja inferior en celular).
 */
export function WelcomeCoupon() {
  const { coupon, applyCoupon, notify } = useCart();
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const welcome = findCoupon(WELCOME_CODE)!;

  // Cupón desde el link
  useEffect(() => {
    const url = new URL(window.location.href);
    const code = url.searchParams.get("cupon");
    if (!code) return;
    const err = applyCoupon(code);
    if (err) notify(err);
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {}
    url.searchParams.delete("cupon");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }, [applyCoupon, notify]);

  // Tarjeta de bienvenida
  useEffect(() => {
    if (coupon || pathname.startsWith("/checkout")) return;
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => setShow(true), DELAY_MS);
    return () => clearTimeout(t);
  }, [coupon, pathname]);

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {}
  };

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Cupón de bienvenida"
      className="animate-slide-in-card motion-reduce:animate-none fixed inset-x-3 bottom-3 z-[55] overflow-hidden rounded-3xl bg-bosque-dark text-white shadow-2xl shadow-black/30 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[380px]"
    >
      <button onClick={close} aria-label="Cerrar" className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white">
        ✕
      </button>
      <div className="flex items-center gap-3 px-5 pt-5">
        <LogoBadge className="h-12 w-12" />
        <div>
          <p className="text-sm text-white/75">¡Bienvenido a Yerko!</p>
          <p className="font-display text-2xl font-extrabold leading-none">
            <span className="text-yerko">10% dcto</span> en tu primera compra
          </p>
        </div>
      </div>

      <div className="mx-5 mt-4 flex items-center justify-between rounded-2xl border-2 border-dashed border-sol/60 bg-white/5 py-2 pl-4 pr-2">
        <span className="font-display text-2xl font-extrabold tracking-wider text-sol">{welcome.code}</span>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(welcome.code);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            } catch {}
          }}
          className="rounded-xl px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:bg-white/10"
        >
          {copied ? "¡Copiado!" : "Copiar"}
        </button>
      </div>

      <div className="flex items-center gap-3 px-5 pb-5 pt-4">
        <button
          onClick={() => {
            applyCoupon(welcome.code);
            close();
          }}
          className="h-11 flex-1 rounded-full bg-copihue font-semibold text-white transition hover:bg-copihue-dark active:scale-[0.98]"
        >
          Aplicar a mi carro
        </button>
        <button onClick={close} className="text-sm font-semibold text-white/70 hover:text-white">
          Ahora no
        </button>
      </div>
      <p className="border-t border-white/10 px-5 py-2.5 text-[11px] text-white/55">{couponTerms(welcome)}</p>
    </div>
  );
}

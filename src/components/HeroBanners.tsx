"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { LogoBadge } from "./Logo";

const img = (code: string) => `/productos/${code}.jpg`;

function Photo({ code, alt, className = "" }: { code: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-white shadow-lg ring-4 ring-white/70 ${className}`}>
      <Image src={img(code)} alt={alt} fill sizes="220px" className="object-cover" />
    </div>
  );
}

const AlcoholWarning = () => (
  <div className="hidden w-[17%] shrink-0 flex-col items-center justify-center bg-black px-4 text-center text-white md:flex">
    <p className="text-sm font-bold tracking-wide">ADVERTENCIA</p>
    <p className="mt-3 text-sm font-semibold leading-snug">El consumo nocivo de alcohol daña tu salud.</p>
  </div>
);

/** Solo móvil: resume la oferta que en escritorio va en los paneles laterales. */
const MobileDeal = ({ children, className = "bg-copihue text-white" }: { children: React.ReactNode; className?: string }) => (
  <p className={`mt-3 w-fit -rotate-2 rounded-xl px-3 py-1.5 font-display text-lg font-extrabold leading-none shadow-md md:hidden ${className}`}>{children}</p>
);

type Slide = { href: string; label: string; content: React.ReactNode };

const slides: Slide[] = [
  {
    href: "/ofertas",
    label: "Tu socio en el ahorro",
    content: (
      <>
        <div className="flex w-full flex-col justify-center bg-bosque-dark px-8 md:w-[34%]">
          <p className="w-fit rounded-full bg-sol px-3 py-1 font-display text-lg font-extrabold text-bosque-dark">Yerko Mayorista</p>
          <p className="mt-2 font-display text-[2.6rem] font-extrabold leading-[0.9] text-white md:text-5xl lg:text-6xl">
            Tu socio en <span className="text-yerko">el ahorro</span>
          </p>
          <p className="mt-3 hidden text-sm text-white/80 md:block">Precios por mayor para tu casa y tu negocio</p>
          <MobileDeal>
            Hasta 25% dcto <span className="font-sans text-xs font-semibold opacity-90">por caja</span>
          </MobileDeal>
        </div>
        <div className="relative hidden w-[36%] items-center justify-center gap-4 bg-sol md:flex">
          <Photo code="7801930018829" alt="Queso mantecoso Frutillar" className="h-40 w-32 -rotate-6 lg:h-48 lg:w-36" />
          <Photo code="7809611719188" alt="Salmón Aqua" className="z-10 h-44 w-36 lg:h-52 lg:w-40" />
          <Photo code="7802920009070" alt="Yoghurt Colun" className="h-40 w-32 rotate-6 lg:h-48 lg:w-36" />
        </div>
        <div className="hidden w-[30%] flex-col items-center justify-center bg-copihue px-6 text-center text-white md:flex">
          <p className="text-lg font-semibold">hasta</p>
          <p className="text-7xl font-black leading-none tracking-tight lg:text-8xl">
            25<span className="text-5xl">%</span>
          </p>
          <p className="text-2xl font-bold">dcto</p>
          <p className="mt-2 text-sm text-white/85">comprando por caja · del 4 al 10 de diciembre</p>
        </div>
      </>
    ),
  },
  {
    href: "/categoria/bebidas",
    label: "Cervezas por caja",
    content: (
      <>
        <div className="flex w-full flex-col justify-center bg-[#3b2414] px-8 text-[#f6d28b] md:w-[36%]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em]">Para el asado</p>
          <p className="mt-2 font-display text-[2.6rem] font-bold leading-none md:text-5xl lg:text-6xl">Cervezas por caja</p>
          <p className="mt-3 hidden text-sm text-[#f6d28b]/80 md:block">Lager, ale y ámbar a precio mayorista.</p>
          <MobileDeal className="bg-[#f2a93b] text-[#3b2414]">15% dcto en Torobayo</MobileDeal>
          <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-[#f6d28b]/70 md:hidden">El consumo nocivo de alcohol daña tu salud</p>
        </div>
        <div className="relative hidden w-[22%] items-center justify-center bg-[#c98a2b] md:flex">
          <Photo code="7802107000869" alt="Cerveza Kunstmann Torobayo" className="h-52 w-36 lg:h-60 lg:w-40" />
        </div>
        <div className="hidden flex-1 flex-col items-center justify-center bg-[#f2a93b] px-6 text-center text-[#3b2414] md:flex">
          <p className="text-7xl font-black leading-none lg:text-8xl">
            15<span className="text-5xl">%</span>
          </p>
          <p className="text-2xl font-bold">dcto</p>
          <p className="mt-2 text-base font-semibold">Torobayo 500 ml</p>
        </div>
        <AlcoholWarning />
      </>
    ),
  },
  {
    href: "/categoria/lacteos",
    label: "Lácteos y quesos",
    content: (
      <>
        <div className="flex w-full flex-col justify-center bg-cielo px-8 text-white md:w-[38%]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">Precio por mayor</p>
          <p className="mt-2 font-display text-[2.6rem] font-bold leading-none md:text-5xl lg:text-6xl">Lácteos y quesos</p>
          <p className="mt-3 hidden text-sm text-white/80 md:block">Yoghurt, quesos y mantequilla para tu casa o tu almacén.</p>
          <MobileDeal className="bg-white text-cielo">Lleva 3, paga 2 en yoghurt</MobileDeal>
        </div>
        <div className="hidden flex-1 items-center justify-center gap-5 bg-[#dcebf7] md:flex">
          <Photo code="7802920116013" alt="Parmesano Colun" className="h-44 w-32 -rotate-3 lg:h-52 lg:w-40" />
          <Photo code="7802900121013" alt="Mantequilla Soprole" className="h-36 w-44 rotate-3 lg:h-40 lg:w-52" />
        </div>
        <div className="hidden w-[26%] flex-col items-center justify-center bg-white px-6 text-center text-cielo md:flex">
          <p className="text-2xl font-bold">Lleva 3</p>
          <p className="text-6xl font-black leading-none lg:text-7xl">paga 2</p>
          <p className="mt-3 text-sm font-semibold text-cielo/75">en yoghurt seleccionado</p>
        </div>
      </>
    ),
  },
  {
    href: "/checkout",
    label: "Despacho gratis",
    content: (
      <>
        <div className="flex w-full flex-col justify-center bg-sol px-8 text-tinta md:w-[55%]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-tinta/60">En todo el Gran Concepción</p>
          <p className="mt-2 text-5xl font-black leading-none lg:text-6xl">
            Despacho <span className="text-bosque">gratis</span>
          </p>
          <p className="mt-3 text-lg font-semibold">en compras sobre $35.000</p>
        </div>
        <div className="hidden flex-1 items-center justify-center bg-bosque md:flex">
          <svg viewBox="0 0 120 70" className="h-40 w-64 text-crema" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 12h62v38H8zM70 24h22l14 14v12H70z" />
            <circle cx="26" cy="54" r="7" fill="#0f7a2e" />
            <circle cx="88" cy="54" r="7" fill="#0f7a2e" />
            <path d="M78 28h12l8 8H78z" />
            <path d="M20 26h30M20 36h20" opacity=".6" />
          </svg>
        </div>
      </>
    ),
  },
  {
    href: "/categoria/despensa",
    label: "Navidad",
    content: (
      <>
        <div className="flex w-full flex-col justify-center bg-[#7a0f1f] px-8 text-white md:w-[45%]">
          <p className="text-lg font-semibold text-[#f3d27a]">Yerko Mayorista te da más</p>
          <p className="font-display text-6xl font-bold leading-none text-[#f3d27a] lg:text-7xl">Navidad</p>
          <p className="mt-3 text-sm text-white/80">Todo para tu cena, a precio mayorista.</p>
          <MobileDeal className="bg-[#f3d27a] text-[#7a0f1f]">Ver productos →</MobileDeal>
        </div>
        <div className="hidden flex-1 items-center justify-center gap-5 bg-[#0f7a2e] md:flex">
          <Photo code="7613033907289" alt="Nescafé Tradición" className="h-44 w-32 -rotate-6 lg:h-52 lg:w-36" />
          <Photo code="7802950009408" alt="Manjar Nestlé" className="h-44 w-36 lg:h-52 lg:w-40" />
          <Photo code="7802215512261" alt="Galletas Frac" className="h-36 w-40 rotate-6 lg:h-40 lg:w-44" />
        </div>
      </>
    ),
  },
];

const ArrowIcon = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {dir === "left" ? <path d="M19 12H5m6-6l-6 6 6 6" /> : <path d="M5 12h14m-6-6l6 6-6 6" />}
  </svg>
);

export function HeroBanners() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), []);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      className="mt-6"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carrusel"
    >
      <div className="relative">
        <div
          className="overflow-hidden rounded-3xl"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
        >
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
            {slides.map((s, i) => (
              <Link
                key={s.label}
                href={s.href}
                aria-label={s.label}
                aria-hidden={i !== index}
                tabIndex={i === index ? 0 : -1}
                className="flex h-56 w-full shrink-0 md:h-72"
              >
                {s.content}
              </Link>
            ))}
          </div>
        </div>
        <button
          onClick={() => go(index - 1)}
          aria-label="Banner anterior"
          className="absolute -left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-tinta/20 bg-white text-tinta shadow-md transition hover:bg-musgo sm:-left-6 sm:grid"
        >
          <ArrowIcon dir="left" />
        </button>
        <button
          onClick={() => go(index + 1)}
          aria-label="Banner siguiente"
          className="absolute -right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-tinta/20 bg-white text-tinta shadow-md transition hover:bg-musgo sm:-right-6 sm:grid"
        >
          <ArrowIcon dir="right" />
        </button>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.label}
            onClick={() => go(i)}
            aria-label={`Ir a ${s.label}`}
            className={`h-1.5 w-10 rounded-full transition ${i === index ? "bg-bosque" : "bg-tinta/15 hover:bg-tinta/30"}`}
          />
        ))}
      </div>
    </section>
  );
}

export function ClubBanner() {
  return (
    <Link href="/checkout" className="mt-8 flex h-32 overflow-hidden rounded-3xl bg-bosque-dark text-white md:h-40">
      <div className="flex shrink-0 items-center gap-3 px-6 md:px-8">
        <LogoBadge className="h-14 w-14" />
        <span className="font-display text-2xl font-bold leading-none md:text-3xl">
          Club<br />
          <span className="text-sol">Yerko</span>
        </span>
      </div>
      <div className="hidden flex-1 items-center justify-center bg-gradient-to-r from-bosque-dark via-bosque to-bosque-dark md:flex">
        <p className="text-8xl font-black leading-none tracking-tight text-yerko">
          50<span className="text-6xl">%</span>
          <span className="ml-1 text-4xl">dcto.</span>
        </p>
      </div>
      <div className="flex flex-1 flex-col items-start justify-center px-6 md:flex-none md:items-center md:px-10 md:text-center">
        <p className="text-sm md:text-lg">En tu primer despacho con</p>
        <p className="text-xl font-bold md:text-2xl">
          Club <span className="text-sol">Yerko</span>
        </p>
        <span className="mt-2 rounded-full border border-white/40 px-4 py-1 text-xs font-semibold md:text-sm">Inscríbete gratis</span>
      </div>
    </Link>
  );
}

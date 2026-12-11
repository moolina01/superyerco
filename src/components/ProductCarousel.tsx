"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/data";
import { ProductCard } from "./ProductCard";

const INTERVAL = 3000; // ms entre avances
const FIRST_DELAY = 1200; // ms hasta el primer avance al aparecer en pantalla
const DURATION = 750; // ms de cada deslizamiento
const EASE = "cubic-bezier(0.45, 0, 0.25, 1)"; // suave al entrar y al salir
const GAP = 28; // = gap-7
const MIN_TO_AUTOPLAY = 7; // con 6 o menos caben todos: no se mueve

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {dir === "left" ? <path d="M19 12H5m6-6l-6 6 6 6" /> : <path d="M5 12h14m-6-6l6 6-6 6" />}
  </svg>
);

/** Pequeño desfase estable por título, para que las secciones no se muevan al unísono. */
function stagger(title: string) {
  let h = 0;
  for (const c of title) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 1400;
}

type Props = {
  title: string;
  subtitle?: string;
  items: Product[];
  /** Muestra el número de ranking (según el orden original) sobre cada producto. */
  ranked?: boolean;
  /** Texto extra por producto (p. ej. compras de la semana). */
  note?: (p: Product) => string;
  /** Contenido bajo el título (p. ej. filtros). */
  toolbar?: React.ReactNode;
  /** Colección completa: muestra "Ver más" junto al título. */
  href?: string;
};

/**
 * Carrusel que avanza solo, de a un producto, en un bucle infinito y suave.
 * Se pausa al tocarlo o navegarlo con teclado, fuera de pantalla, con la
 * pestaña oculta y cuando el sistema pide reducir el movimiento.
 */
export function ProductCarousel({ title, subtitle, items: initial, ranked, note, toolbar, href }: Props) {
  const [items, setItems] = useState(initial);
  const [offset, setOffset] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [leaving, setLeaving] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  // En pantallas grandes avanza solo; en móvil/tablet es una fila que se desliza con el dedo
  const [desktop, setDesktop] = useState(false);
  const busy = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const firstRun = useRef(true);

  const ranks = useMemo(() => new Map(initial.map((p, i) => [p.id, i + 1])), [initial]);
  const canRotate = desktop && items.length >= MIN_TO_AUTOPLAY;

  const step = useCallback(
    (dir: 1 | -1) => {
      const first = trackRef.current?.firstElementChild as HTMLElement | null;
      if (!first || busy.current || items.length < 2) return;
      busy.current = true;
      const w = first.offsetWidth + GAP;

      if (dir === 1) {
        setLeaving(items[0].id);
        setAnimate(true);
        setOffset(-w);
        // Al terminar: el primero pasa al final, sin animación
        setTimeout(() => {
          setAnimate(false);
          setItems((prev) => [...prev.slice(1), prev[0]]);
          setOffset(0);
          setLeaving(null);
          busy.current = false;
        }, DURATION + 30);
      } else {
        // Trae el último al inicio sin animar y luego desliza hacia 0
        setAnimate(false);
        setItems((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
        setOffset(-w);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setAnimate(true);
            setOffset(0);
          }),
        );
        setTimeout(() => (busy.current = false), DURATION + 60);
      }
    },
    [items],
  );

  // Preferencia de movimiento reducido
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Escritorio (lg) vs. móvil
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Solo se mueve cuando está en pantalla
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Avance automático (se reprograma tras cada avance)
  useEffect(() => {
    if (!visible) firstRun.current = true;
    if (paused || !visible || reduced || !canRotate) return;
    const delay = firstRun.current ? FIRST_DELAY + stagger(title) : INTERVAL;
    firstRun.current = false;
    const t = setTimeout(() => {
      if (!document.hidden) step(1);
    }, delay);
    return () => clearTimeout(t);
  }, [paused, visible, reduced, canRotate, step, title]);

  return (
    <section
      ref={sectionRef}
      className="mt-8 rounded-3xl bg-white px-4 py-6 sm:px-8 lg:mt-10 lg:py-8"
      onFocus={(e) => {
        // Pausa solo con navegación por teclado (no al hacer clic en "Agregar" o en filtros)
        if ((e.target as HTMLElement).matches(":focus-visible")) setPaused(true);
      }}
      onBlur={() => setPaused(false)}
      aria-roledescription="carrusel"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-2xl font-bold text-tinta lg:text-3xl">{title}</h2>
        {href && (
          <Link
            href={href}
            aria-label={`Ver más: ${title}`}
            className="group mt-1 flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-bosque underline underline-offset-4 hover:text-copihue lg:mt-1.5 lg:text-lg"
          >
            Ver más
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M9 6l6 6-6 6" />
            </svg>
          </Link>
        )}
      </div>
      {subtitle && <p className="mt-1 text-tinta/60">{subtitle}</p>}
      {toolbar && <div className="mt-5">{toolbar}</div>}

      <div className="relative mt-4 lg:mt-6">
        {canRotate && (
          <button
            onClick={() => step(-1)}
            aria-label="Anterior"
            className="absolute -left-5 top-[38%] z-10 hidden h-11 w-11 place-items-center rounded-full border border-tinta/20 bg-white text-tinta/70 shadow-sm transition hover:text-tinta sm:grid sm:-left-7"
          >
            <Arrow dir="left" />
          </button>
        )}

        <div
          className={
            desktop
              ? "overflow-hidden"
              : "no-scrollbar -mx-4 snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 sm:-mx-8 sm:scroll-px-8 sm:px-8"
          }
          onTouchStart={(e) => {
            if (!desktop) return;
            touchX.current = e.touches[0].clientX;
            setPaused(true);
          }}
          onTouchEnd={(e) => {
            if (!desktop) return;
            if (touchX.current !== null && canRotate) {
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            }
            touchX.current = null;
            setPaused(false);
          }}
        >
          <div
            ref={trackRef}
            className="flex gap-4 sm:gap-5 lg:gap-7"
            style={
              desktop
                ? { transform: `translateX(${offset}px)`, transition: animate ? `transform ${DURATION}ms ${EASE}` : "none" }
                : undefined
            }
          >
            {items.map((p) => (
              <div
                key={p.id}
                className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-[calc(20%-22px)] xl:w-[calc(16.666%-24px)]"
                style={{
                  opacity: leaving === p.id ? 0 : 1,
                  transition: `opacity ${DURATION}ms ${EASE}`,
                }}
              >
                <ProductCard product={p} rank={ranked ? ranks.get(p.id) : undefined} note={note?.(p)} />
              </div>
            ))}
          </div>
        </div>

        {canRotate && (
          <button
            onClick={() => step(1)}
            aria-label="Siguiente"
            className="absolute -right-5 top-[38%] z-10 hidden h-11 w-11 place-items-center rounded-full border border-tinta/40 bg-white text-tinta shadow-sm transition hover:bg-musgo sm:grid sm:-right-7"
          >
            <Arrow dir="right" />
          </button>
        )}
      </div>
    </section>
  );
}

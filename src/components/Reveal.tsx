"use client";

import { useEffect, useRef } from "react";

/**
 * Aparición sutil al hacer scroll: el contenido sube un poco y se desvanece hacia adentro.
 * - Lo que ya está en pantalla al cargar no se anima (sin parpadeos).
 * - Respeta "reducir movimiento" del sistema.
 * - Sin JavaScript, el contenido se ve normal (solo se oculta después de hidratar).
 * `stagger` es un selector CSS de los elementos que aparecen en cascada (ej. ":scope > section > *").
 */
export function Reveal({ children, className = "", stagger }: { children: React.ReactNode; className?: string; stagger?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // ya visible

    const targets = stagger ? Array.from(el.querySelectorAll<HTMLElement>(stagger)) : [el];
    if (!targets.length) return;
    targets.forEach((t, i) => {
      t.dataset.reveal = "hidden";
      t.style.setProperty("--reveal-delay", `${Math.min(i, 8) * 70}ms`);
    });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        targets.forEach((t) => (t.dataset.reveal = "shown"));
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

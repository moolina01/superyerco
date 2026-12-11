"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Respuesta inmediata al tocar un enlace interno, mientras llega la página nueva:
 * la página actual se atenúa y aparece una barra de progreso arriba
 * (estilos en globals.css: html[data-navigating]). Al cambiar la ruta, la barra
 * se completa y la transición de PageTransition muestra la página nueva.
 * Así nunca se ve "de golpe" la página anterior mientras se espera.
 */
export function NavigationFeedback() {
  const pathname = usePathname();

  // Inicio: clic en un enlace interno que lleva a otra ruta
  useEffect(() => {
    let safety: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      // (No se mira e.defaultPrevented: <Link> siempre lo marca al navegar del lado del cliente)
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      document.documentElement.dataset.navigating = "loading";
      clearTimeout(safety);
      safety = setTimeout(() => delete document.documentElement.dataset.navigating, 10000);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(safety);
    };
  }, []);

  // Fin: la ruta cambió → la barra se completa y se desvanece
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.navigating !== "loading") return;
    html.dataset.navigating = "done";
    const t = setTimeout(() => {
      if (html.dataset.navigating === "done") delete html.dataset.navigating;
    }, 450);
    return () => clearTimeout(t);
  }, [pathname]);

  return <div className="nav-progress" aria-hidden />;
}

"use client";

import { ViewTransition } from "react";
import { usePathname } from "next/navigation";

/**
 * Animación suave al navegar entre páginas con <Link> o router.push:
 * la página anterior se desvanece y la nueva entra con un leve ascenso.
 * Usa las View Transitions del navegador; sin soporte, el cambio es instantáneo.
 * (Los botones atrás/adelante del navegador no animan: así lo define React.)
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} name="page" share="auto" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

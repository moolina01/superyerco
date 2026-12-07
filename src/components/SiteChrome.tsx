"use client";

import { usePathname } from "next/navigation";

/** Oculta header, footer y botones flotantes en el checkout (igual que el checkout de Shopify). */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/checkout")) return null;
  return <>{children}</>;
}

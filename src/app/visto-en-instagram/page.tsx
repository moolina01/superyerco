import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { seenOnInstagram } from "@/lib/social";

export const metadata: Metadata = {
  title: "Visto en Instagram | Yerko Mayorista",
  description: "Los productos que mostramos en nuestro Instagram, todos en un solo lugar.",
};

export default function SeenOnInstagramPage() {
  return (
    <CatalogBrowser
      title="Visto en Instagram"
      items={seenOnInstagram}
      crumbs={[{ label: "Inicio", href: "/" }, { label: "Visto en Instagram" }]}
      showCategories
    />
  );
}

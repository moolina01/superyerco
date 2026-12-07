import { products } from "@/lib/data";
import { CatalogBrowser } from "@/components/CatalogBrowser";

const offers = products.filter((p) => p.oldPrice);

export default function OffersPage() {
  return <CatalogBrowser title="Ofertas" items={offers} crumbs={[{ label: "Inicio", href: "/" }, { label: "Ofertas" }]} showCategories />;
}

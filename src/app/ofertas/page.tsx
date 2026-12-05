import { products } from "@/lib/data";
import { CatalogView } from "@/components/CatalogView";

export default function OffersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6">
      <div className="rounded-3xl bg-copihue p-8 text-white">
        <p className="text-sm uppercase tracking-widest text-white/70">Solo esta semana</p>
        <h1 className="mt-1 font-display text-4xl font-bold">🔥 Ofertas Super Yerco</h1>
        <p className="mt-2 text-white/80">Descuentos en productos del sur y básicos de la despensa.</p>
      </div>
      <CatalogView items={products.filter((p) => p.oldPrice)} />
    </div>
  );
}

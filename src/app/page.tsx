import Link from "next/link";
import { categories, products } from "@/lib/data";
import { ProductCarousel } from "@/components/ProductCarousel";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ClubBanner, HeroBanners } from "@/components/HeroBanners";
import { ServiceBanners } from "@/components/ServiceBanners";
import { WeeklyTop } from "@/components/WeeklyTop";
import { BentoBanners } from "@/components/BentoBanners";
import { LongBanner } from "@/components/LongBanner";

export default function Home() {
  const bestSellers = ["soprole-mantequilla-con-sal", "kunstmann-cerveza-torobayo", "colun-yoghurt-batido-natural", "ideal-pan-blanco-de-molde", "aqua-filete-de-salmon-atlantico", "nescafe-cafe-instantaneo-tradicion", "costa-galletas-frac-clasica", "frutillar-queso-mantecoso-laminado", "belmont-aceite-vegetal", "mckay-galletas-niza"]
    .map((id) => products.find((p) => p.id === id))
    .filter((p) => p !== undefined);
  // Completa con el resto del catálogo para que roten más productos
  bestSellers.push(...products.filter((p) => p.image && !bestSellers.includes(p)));
  const offers = products.filter((p) => p.oldPrice);
  const local = products.filter((p) => p.local);

  return (
    <div className="mx-auto max-w-7xl px-4">
      <HeroBanners />
      <ClubBanner />

      {/* Categorías */}
      <section className="mt-12">
        <h2 className="text-3xl font-bold text-tinta">Categorías</h2>
        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {[{ slug: "ofertas", name: "Ofertas", href: "/ofertas" }, ...categories.map((c) => ({ ...c, href: `/categoria/${c.slug}` }))].map((c) => (
            <Link
              key={c.slug}
              href={c.href}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-linea bg-white px-3 py-6 text-center transition hover:border-bosque hover:shadow-md"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-musgo text-tinta transition group-hover:bg-bosque group-hover:text-white">
                <CategoryIcon slug={c.slug} className="h-9 w-9" />
              </span>
              <span className="text-sm font-medium leading-tight text-tinta/85">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <WeeklyTop />
      <BentoBanners />
      <ProductCarousel title="Lo más vendidos" items={bestSellers} />
      <ProductCarousel title="Ofertas de la semana" items={offers} />

      <ServiceBanners />

      <ProductCarousel title="Hecho en el sur" items={local} />
      <LongBanner />
    </div>
  );
}

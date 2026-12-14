import Link from "next/link";
import { categories, products } from "@/lib/data";
import { ProductCarousel } from "@/components/ProductCarousel";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ClubBanner, HeroBanners } from "@/components/HeroBanners";
import { ServiceBanners } from "@/components/ServiceBanners";
import { WeeklyTop } from "@/components/WeeklyTop";
import { BentoBanners } from "@/components/BentoBanners";
import { Reveal } from "@/components/Reveal";
import { KitStrip } from "@/components/kits/KitStrip";
import { bestSellers } from "@/lib/collections";
import { ReorderBanner } from "@/components/account/Reorder";
import { FlashSale } from "@/components/FlashSale";

export default function Home() {
  const topSellers = bestSellers();
  const offers = products.filter((p) => p.oldPrice);
  const local = products.filter((p) => p.local);

  return (
    <div className="shell">
      <ReorderBanner />
      <HeroBanners />
      <Reveal>
        <ClubBanner />
      </Reveal>

      {/* Categorías */}
      <Reveal stagger=":scope > section > h2, :scope > section > div > *">
        <section data-note="categorias" className="mt-8 lg:mt-12">
          <h2 className="text-2xl font-bold text-tinta lg:text-3xl">
            Categorías
          </h2>
          <div className="no-scrollbar -mx-4 mt-4 flex snap-x gap-2.5 overflow-x-auto scroll-px-4 px-4 pb-1 lg:mx-0 lg:mt-5 lg:grid lg:grid-cols-8 lg:gap-3 lg:overflow-visible lg:px-0">
            {[
              { slug: "ofertas", name: "Ofertas", href: "/ofertas" },
              { slug: "kits", name: "Kits listos", href: "/kits" },
              ...categories.map((c) => ({
                ...c,
                href: `/categoria/${c.slug}`,
              })),
            ].map((c) => (
              <Link
                key={c.slug}
                href={c.href}
                className="group flex w-[88px] shrink-0 snap-start flex-col items-center gap-2 rounded-2xl border border-linea bg-white px-1.5 py-3 text-center transition hover:border-bosque hover:shadow-md lg:w-auto lg:gap-3 lg:px-3 lg:py-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-musgo text-tinta transition group-hover:bg-bosque group-hover:text-white lg:h-16 lg:w-16">
                  <CategoryIcon
                    slug={c.slug}
                    className="h-6 w-6 lg:h-9 lg:w-9"
                  />
                </span>
                <span className="text-xs font-medium leading-tight text-tinta/85 lg:text-sm">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <FlashSale />
      </Reveal>
      <Reveal>
        <div data-note="ranking">
          <WeeklyTop />
        </div>
      </Reveal>
      <Reveal stagger=":scope > section > *">
        <BentoBanners />
      </Reveal>
      <Reveal>
        <ProductCarousel title="Los más vendidos" subtitle="Los favoritos de nuestros clientes" href="/coleccion/mas-vendidos" items={topSellers} />
      </Reveal>
      <Reveal>
        <ProductCarousel title="Ofertas de la semana" subtitle="Descuentos que se renuevan cada semana" href="/ofertas" items={offers} />
      </Reveal>
      <Reveal stagger=":scope > section > *">
        <ServiceBanners />
      </Reveal>
      <Reveal>
        <ProductCarousel title="Hecho en Chile" subtitle="Productos y marcas nacionales" href="/coleccion/hecho-en-chile" items={local} />
      </Reveal>
      <Reveal stagger=":scope > section > div:last-child > *">
        <KitStrip />
      </Reveal>
    </div>
  );
}

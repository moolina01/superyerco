import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSkeleton } from "@/components/PageSkeleton";
import { formatCLP, getCategory, getProduct, products, wholesale } from "@/lib/data";
import { ProductCarousel } from "@/components/ProductCarousel";
import { ProductGallery } from "@/components/product/ProductGallery";
import { BuyBox } from "@/components/product/BuyBox";
import { ProductInfo, ProductReviews } from "@/components/product/ProductInfo";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/producto/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) return {};
  const w = wholesale(p);
  const price = p.oldPrice ? `${formatCLP(p.price)} (antes ${formatCLP(p.oldPrice)})` : formatCLP(p.price);
  const title = `${p.name} ${p.unit} · ${p.brand}`;
  const description = `${price} · Llevando ${w.qty} o más: ${formatCLP(w.price)} c/u. Despacho en menos de 3 horas en Yerko Mayorista.`;
  return {
    title: `${title} | Yerko Mayorista`,
    description,
    openGraph: { title: `${title} · ${formatCLP(p.price)}`, description, siteName: "Yerko Mayorista", locale: "es_CL", type: "website" },
    twitter: { card: "summary_large_image", title: `${title} · ${formatCLP(p.price)}`, description },
  };
}

export default function ProductPage({ params }: PageProps<"/producto/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: PageProps<"/producto/[id]">["params"] }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  const category = getCategory(product.category)!;

  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = products.filter((p) => p.category !== product.category && p.local);
  const similar = [...sameCategory, ...others].slice(0, 10);
  const suggestion = sameCategory.find((p) => p.image) ?? others[0];

  return (
    <div className="bg-white">
      <div className="shell pb-4 pt-6">
        <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-tinta/70 sm:gap-x-3 sm:text-lg" aria-label="Ruta de navegación">
          <Link href="/" className="underline underline-offset-2 hover:text-bosque">Inicio</Link>
          <span>/</span>
          <Link href={`/categoria/${category.slug}`} className="underline underline-offset-2 hover:text-bosque">{category.name}</Link>
          <span>/</span>
          <span className="text-tinta underline underline-offset-2">{product.name}</span>
        </nav>

        {/*
          Móvil (una columna, orden del DOM): foto → compra → información → opiniones.
          Escritorio: foto, información y opiniones a la izquierda; la caja de compra
          fija a la derecha. La última fila es 1fr para que la altura de la caja de
          compra no abra huecos entre los bloques de la izquierda.
        */}
        <div className="mt-5 grid sm:mt-8 lg:grid-cols-[1fr_minmax(380px,520px)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-12">
          <div className="mx-auto w-full min-w-0 max-w-3xl lg:col-start-1 lg:row-start-1">
            <ProductGallery product={product} />
          </div>

          <aside className="mt-6 lg:sticky lg:top-40 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-start">
            <BuyBox product={product} suggestion={suggestion} />
          </aside>

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <ProductInfo product={product} />
          </div>

          <ProductReviews product={product} className="mt-12 min-w-0 lg:col-start-1 lg:row-start-3 lg:mt-16 lg:self-start" />
        </div>

        <ProductCarousel title="Productos similares que te pueden gustar" subtitle={`Más opciones de ${category.name}`} href={`/categoria/${category.slug}`} items={similar} />
      </div>
    </div>
  );
}

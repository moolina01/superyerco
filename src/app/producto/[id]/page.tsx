import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSkeleton } from "@/components/PageSkeleton";
import { formatCLP, getCategory, getProduct, products, wholesale } from "@/lib/data";
import { ProductCarousel } from "@/components/ProductCarousel";
import { ProductGallery } from "@/components/product/ProductGallery";
import { BuyBox } from "@/components/product/BuyBox";
import { ProductInfo } from "@/components/product/ProductInfo";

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
  const description = `${price} · Llevando ${w.qty} o más: ${formatCLP(w.price)} c/u. Despacho y retiro en Yerko Mayorista.`;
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
        <nav className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-tinta/70" aria-label="Ruta de navegación">
          <Link href="/" className="underline underline-offset-2 hover:text-bosque">Inicio</Link>
          <span>/</span>
          <Link href={`/categoria/${category.slug}`} className="underline underline-offset-2 hover:text-bosque">{category.name}</Link>
          <span>/</span>
          <span className="text-tinta underline underline-offset-2">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_minmax(380px,520px)] lg:gap-12">
          {/* Columna izquierda */}
          <div className="min-w-0">
            <div className="mx-auto max-w-3xl">
              <ProductGallery product={product} />
            </div>
            <ProductInfo product={product} />
          </div>

          {/* Columna derecha: caja de compra */}
          <aside className="lg:sticky lg:top-40 lg:self-start">
            <BuyBox product={product} suggestion={suggestion} />
          </aside>
        </div>

        <ProductCarousel title="Productos similares que te pueden gustar" items={similar} />
      </div>
    </div>
  );
}

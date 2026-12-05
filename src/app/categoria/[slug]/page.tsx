import { Suspense } from "react";
import { PageSkeleton } from "@/components/PageSkeleton";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory, products } from "@/lib/data";
import { CatalogView } from "@/components/CatalogView";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default function CategoryPage({ params }: PageProps<"/categoria/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: { params: PageProps<"/categoria/[slug]">["params"] }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6">
      <nav className="text-sm text-tinta/50">
        <Link href="/" className="hover:underline">Inicio</Link> / <span className="text-tinta">{category.name}</span>
      </nav>
      <div className="mt-4 flex items-center gap-4 rounded-3xl p-6" style={{ background: category.tint }}>
        <span className="text-5xl">{category.emoji}</span>
        <h1 className="font-display text-4xl font-bold text-bosque">{category.name}</h1>
      </div>
      <CatalogView items={products.filter((p) => p.category === slug)} />
    </div>
  );
}

import { Suspense } from "react";
import { PageSkeleton } from "@/components/PageSkeleton";
import { notFound } from "next/navigation";
import { categories, getCategory, products } from "@/lib/data";
import { CatalogBrowser } from "@/components/CatalogBrowser";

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
    <CatalogBrowser
      title={category.name}
      items={products.filter((p) => p.category === slug)}
      crumbs={[{ label: "Inicio", href: "/" }, { label: category.name }]}
    />
  );
}

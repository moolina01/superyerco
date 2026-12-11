import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageSkeleton } from "@/components/PageSkeleton";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { collections, getCollection } from "@/lib/collections";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/coleccion/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return { title: `${c.title} | Yerko Mayorista`, description: c.subtitle };
}

export default function CollectionPage({ params }: PageProps<"/coleccion/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}

async function CollectionContent({ params }: { params: PageProps<"/coleccion/[slug]">["params"] }) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  return (
    <CatalogBrowser
      title={collection.title}
      items={collection.items()}
      crumbs={[{ label: "Inicio", href: "/" }, { label: collection.title }]}
      showCategories
    />
  );
}

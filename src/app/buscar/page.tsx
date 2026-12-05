import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/PageSkeleton";
import { SearchView } from "@/components/search/SearchView";

export const metadata: Metadata = { title: "Búsqueda · Supermercado Yerco" };

export default function SearchPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SearchView />
    </Suspense>
  );
}

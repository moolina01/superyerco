import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/PageSkeleton";
import { SearchView } from "@/components/search/SearchView";

export const metadata: Metadata = { title: "Búsqueda · Yerko Mayorista" };

export default function SearchPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SearchView />
    </Suspense>
  );
}

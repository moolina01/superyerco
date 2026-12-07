"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { searchProducts } from "@/lib/data";
import { CatalogBrowser } from "../CatalogBrowser";

export function SearchView() {
  const q = useSearchParams().get("q") ?? "";
  const items = useMemo(() => searchProducts(q), [q]);

  return (
    <CatalogBrowser
      title={
        <>
          Búsqueda: <span className="break-all">{q || "—"}</span>
        </>
      }
      items={items}
      showBack
      showCategories
    />
  );
}

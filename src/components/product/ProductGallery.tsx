"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/data";

export function ProductGallery({ product }: { product: Product }) {
  const [zoom, setZoom] = useState(false);
  const alt = `${product.name} ${product.brand}`;

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [zoom]);

  return (
    <div className="flex gap-6">
      {/* Miniaturas */}
      <div className="hidden w-24 shrink-0 flex-col gap-3 pt-24 sm:flex">
        <button className="relative aspect-square w-full border-b-4 border-bosque pb-1" aria-label="Imagen 1">
          {product.image ? (
            <Image src={product.image} alt="" fill sizes="96px" className="object-contain" />
          ) : (
            <span className="grid h-full place-items-center text-4xl">{product.emoji}</span>
          )}
        </button>
      </div>

      {/* Imagen principal */}
      <div className="flex-1">
        <button
          onClick={() => product.image && setZoom(true)}
          className="relative block aspect-square w-full cursor-zoom-in"
          aria-label="Ampliar imagen"
        >
          {product.image ? (
            <Image src={product.image} alt={alt} fill priority sizes="(max-width: 1024px) 100vw, 700px" className="object-contain" />
          ) : (
            <span className="grid h-full place-items-center text-[10rem]">{product.emoji}</span>
          )}
        </button>
        {product.image && (
          <button
            onClick={() => setZoom(true)}
            aria-label="Ampliar imagen"
            className="mx-auto mt-4 grid h-12 w-12 place-items-center rounded-full border-2 border-tinta text-tinta transition hover:bg-musgo"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4 4M11 8.5v5M8.5 11h5" />
            </svg>
          </button>
        )}
      </div>

      {zoom && product.image && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-tinta/80 p-4" onClick={() => setZoom(false)} role="dialog" aria-modal="true" aria-label={alt}>
          <div className="relative h-[85vh] w-full max-w-4xl rounded-3xl bg-white">
            <Image src={product.image} alt={alt} fill sizes="900px" className="object-contain p-6" />
          </div>
          <button className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white text-xl" aria-label="Cerrar">
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

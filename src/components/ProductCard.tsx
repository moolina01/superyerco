import Image from "next/image";
import Link from "next/link";
import { formatCLP, getCategory, rating, unitPrice, type Product } from "@/lib/data";
import { AddToCart } from "./AddToCart";

export function ProductTile({ product, className = "", sizes = "200px" }: { product: Product; className?: string; sizes?: string }) {
  const tint = getCategory(product.category)?.tint ?? "#eee";
  if (product.image) {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-white ring-1 ring-linea ${className}`}>
        <Image src={product.image} alt={`${product.name} ${product.brand}`} fill sizes={sizes} className="object-contain p-[6%]" />
      </div>
    );
  }
  return (
    <div className={`grid place-items-center rounded-2xl ${className}`} style={{ background: tint }}>
      <span className="drop-shadow-sm" aria-hidden>
        {product.emoji}
      </span>
    </div>
  );
}

export function ProductCard({ product, rank, note }: { product: Product; rank?: number; note?: string }) {
  const perUnit = unitPrice(product);

  return (
    <article className="flex h-full flex-col bg-white px-1">
      <Link href={`/producto/${product.id}`} className="group relative block">
        {rank && (
          <span
            className={`absolute left-0 top-0 z-10 grid h-11 min-w-11 place-items-center rounded-xl px-2 font-display text-2xl font-bold text-white shadow-md ${rank <= 3 ? "bg-copihue" : "bg-bosque"}`}
            aria-label={`Puesto ${rank}`}
          >
            {rank}
          </span>
        )}
        <div className="relative aspect-square overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={`${product.name} ${product.brand}`}
              fill
              sizes="(max-width: 640px) 50vw, 260px"
              className="object-contain transition duration-300 group-hover:scale-105"
            />
          ) : (
            <span className="grid h-full place-items-center text-7xl">{product.emoji}</span>
          )}
        </div>
      </Link>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
        <span className="text-2xl font-bold text-tinta">{formatCLP(product.price)}</span>
        {product.oldPrice ? (
          <span className="text-base text-tinta/60 line-through">{formatCLP(product.oldPrice)}</span>
        ) : (
          <span className="text-lg text-tinta/60">x {product.unit}</span>
        )}
      </div>
      {perUnit && (
        <span className="mt-1 w-fit rounded-md bg-[#f1f1f1] px-2 py-0.5 text-sm text-tinta/70">{perUnit}</span>
      )}

      <p className="mt-6 text-base text-tinta/55">{product.brand}</p>
      <Link href={`/producto/${product.id}`} className="mt-1 line-clamp-2 min-h-[3.25rem] text-lg leading-snug text-tinta hover:underline">
        {product.name} {product.unit}
      </Link>

      {note && (
        <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-bosque">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
          </svg>
          {note}
        </p>
      )}

      <div className="mt-auto pt-5">
        <AddToCart id={product.id} />
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-base text-tinta/80">
        <svg viewBox="0 0 20 20" className="h-5 w-5 text-[#f5b800]" fill="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
        {rating(product)}
      </p>
    </article>
  );
}

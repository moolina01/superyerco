import Image from "next/image";
import Link from "next/link";
import { formatCLP, getCategory, rating, unitPrice, wholesale, type Product } from "@/lib/data";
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

export function ProductCard({ product, rank, note, badge = false }: { product: Product; rank?: number; note?: string; badge?: boolean }) {
  const perUnit = unitPrice(product);
  const w = wholesale(product);

  return (
    <article className="flex h-full flex-col bg-white px-1">
      {badge && (
        <p
          className={`mb-4 h-7 rounded-full text-center text-sm font-bold leading-7 sm:text-base ${
            product.oldPrice ? "bg-sol text-tinta" : product.local ? "bg-musgo text-bosque" : ""
          }`}
        >
          {product.oldPrice ? "Oferta" : product.local ? "Hecho en Chile" : ""}
        </p>
      )}
      <Link href={`/producto/${product.id}`} className="group relative block">
        {rank && (
          <span
            className={`absolute left-0 top-0 z-10 grid h-8 min-w-8 place-items-center rounded-lg px-1.5 font-display text-lg sm:h-11 sm:min-w-11 sm:rounded-xl sm:px-2 sm:text-2xl font-bold text-white shadow-md ${rank <= 3 ? "bg-copihue" : "bg-bosque"}`}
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
              sizes="(max-width: 640px) 40vw, 260px"
              className="object-contain transition duration-300 group-hover:scale-105"
            />
          ) : (
            <span className="grid h-full place-items-center text-5xl sm:text-7xl">{product.emoji}</span>
          )}
        </div>
      </Link>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-2 sm:mt-5 sm:gap-x-3">
        <span className="text-lg font-bold text-tinta sm:text-2xl">{formatCLP(product.price)}</span>
        {product.oldPrice ? (
          <span className="text-xs text-tinta/60 line-through sm:text-base">{formatCLP(product.oldPrice)}</span>
        ) : (
          <span className="text-xs text-tinta/60 sm:text-lg">x {product.unit}</span>
        )}
      </div>
      <p className="mt-1.5 flex w-fit items-center gap-1.5 rounded-md bg-sol px-1.5 py-0.5 text-[11px] font-bold leading-tight text-tinta sm:px-2 sm:text-sm">
        <span className="rounded bg-tinta px-1 text-[10px] font-extrabold tracking-wide text-sol sm:text-xs">x{w.qty}</span>
        {formatCLP(w.price)} c/u
      </p>
      {perUnit && (
        <span className="mt-1 w-fit rounded-md bg-[#f1f1f1] px-1.5 py-0.5 text-[11px] text-tinta/70 sm:px-2 sm:text-sm">{perUnit}</span>
      )}

      <p className="mt-3 text-xs text-tinta/55 sm:mt-6 sm:text-base">{product.brand}</p>
      <Link href={`/producto/${product.id}`} className="mt-0.5 line-clamp-2 min-h-[2.5rem] text-sm leading-snug text-tinta hover:underline sm:mt-1 sm:min-h-[3.25rem] sm:text-lg">
        {product.name} {product.unit}
      </Link>

      {note && (
        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-bosque sm:text-sm">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
          </svg>
          {note}
        </p>
      )}

      <div className="mt-auto pt-3 sm:pt-5">
        <AddToCart id={product.id} />
      </div>
      <p className="mt-2 flex items-center gap-1 text-xs text-tinta/80 sm:mt-4 sm:gap-1.5 sm:text-base">
        <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#f5b800] sm:h-5 sm:w-5" fill="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
        {rating(product)}
      </p>
    </article>
  );
}

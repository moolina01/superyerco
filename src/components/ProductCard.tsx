import Image from "next/image";
import Link from "next/link";
import { formatCLP, getCategory, rating, unitPrice, type Product } from "@/lib/data";
import { AddToCart, WholesaleChip } from "./AddToCart";
import { InstagramBadge } from "./InstagramBadge";
import { instagramPost } from "@/lib/social";
import { flashDeal } from "@/lib/flash";
import { BoltIcon } from "./FlashSale";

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
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const seenOnIg = !!instagramPost(product.id);

  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-2.5 ring-1 ring-linea transition duration-500 hover:shadow-xl hover:shadow-tinta/5 hover:ring-tinta/15 sm:p-4">
      {badge && (product.oldPrice || product.local) && (
        <p
          className={`mb-3 w-fit rounded-full px-3 text-xs font-bold leading-6 sm:text-sm ${
            product.oldPrice ? "bg-oferta text-white" : "bg-musgo text-bosque"
          }`}
        >
          {product.oldPrice ? "Oferta" : "Hecho en Chile"}
        </p>
      )}
      <Link href={`/producto/${product.id}`} className="group relative block">
        {rank && (
          <span
            className={`absolute left-0 top-0 z-10 grid h-7 w-7 place-items-center rounded-full pt-0.5 font-display text-base font-extrabold leading-none shadow-md sm:h-9 sm:w-9 sm:text-xl ${
              rank <= 3 ? "bg-sol text-tinta ring-2 ring-white" : "bg-white text-tinta/80 ring-1 ring-linea"
            }`}
            aria-label={`Puesto ${rank}`}
          >
            {rank}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute right-0 top-0 z-10 rounded-lg bg-oferta px-1.5 py-0.5 font-display text-sm font-extrabold text-white shadow-md sm:px-2 sm:py-1 sm:text-lg">
            {flashDeal(product.id) && <BoltIcon className="-ml-0.5 mr-0.5 inline h-3.5 w-3.5 align-[-1px] text-sol sm:h-4 sm:w-4" />}-{discount}%
          </span>
        )}
        <div className="relative aspect-square overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={`${product.name} ${product.brand}`}
              fill
              sizes="(max-width: 640px) 40vw, 260px"
              className="object-contain transition duration-700 ease-premium group-hover:scale-105"
            />
          ) : (
            <span className="grid h-full place-items-center text-5xl sm:text-7xl">{product.emoji}</span>
          )}
          {seenOnIg && <InstagramBadge className="absolute bottom-1 left-0 z-10" />}
        </div>
      </Link>

      <p className="mt-3 flex items-center justify-between gap-2 text-xs text-tinta/55 sm:mt-4 sm:text-sm">
        <span className="truncate">{product.brand}</span>
        <span className="flex shrink-0 items-center gap-0.5 text-tinta/70">
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-[#f5b800] sm:h-4 sm:w-4" fill="currentColor" aria-hidden>
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
          </svg>
          {rating(product)}
        </span>
      </p>
      <Link href={`/producto/${product.id}`} className="mt-0.5 line-clamp-2 min-h-[2.5rem] text-sm leading-snug text-tinta hover:underline sm:min-h-[3rem] sm:text-base">
        {product.name} {product.unit}
      </Link>

      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 sm:mt-3">
        <span className={`text-lg font-bold sm:text-2xl ${product.oldPrice ? "text-oferta" : "text-tinta"}`}>{formatCLP(product.price)}</span>
        {product.oldPrice && <span className="text-xs text-tinta/50 line-through sm:text-sm">{formatCLP(product.oldPrice)}</span>}
      </div>
      {perUnit && <p className="text-[11px] text-tinta/55 sm:text-xs">{perUnit}</p>}
      <WholesaleChip id={product.id} className="mt-2" />

      {note && (
        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-bosque sm:text-sm">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
          </svg>
          {note}
        </p>
      )}

      <div className="mt-auto pt-3 sm:pt-4">
        <AddToCart id={product.id} />
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { FREE_SHIPPING_FROM, discountPct, formatCLP, unitPrice, wholesale, type Product } from "@/lib/data";
import { AddToCart } from "../AddToCart";
import { ShareButtons } from "./ShareButtons";
import { InstagramIcon } from "../InstagramBadge";
import { instagramPost } from "@/lib/social";
import { useCart } from "../CartProvider";
import { DeliveryPromise } from "../FastDelivery";
import { FlashBadge } from "../FlashSale";
import { flashDeal } from "@/lib/flash";

const Row = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
  <li className="flex items-center gap-4 text-[17px] text-tinta/85">
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-tinta" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {icon}
    </svg>
    <span className="flex-1">{children}</span>
  </li>
);

export function BuyBox({ product, suggestion }: { product: Product; suggestion?: Product }) {
  const { branch, add } = useCart();
  const off = discountPct(product);
  const perUnit = unitPrice(product);
  const igPost = instagramPost(product.id);
  const flash = flashDeal(product.id);

  return (
    <div className="rounded-2xl border border-linea bg-white p-5 sm:p-7">
      {(off > 0 || product.local) && (
        <div className="flex flex-wrap items-center gap-3">
          {off > 0 && (
            <span className="rounded-md border-2 border-copihue px-2.5 py-1 text-sm font-semibold text-copihue">
              -{off}% · antes {formatCLP(product.oldPrice!)}
            </span>
          )}
          {product.local && <span className="rounded-md bg-[#d7eef5] px-2.5 py-1 text-sm font-semibold text-tinta">Hecho en Chile</span>}
        </div>
      )}

      {igPost && (
        <a
          href={igPost.url}
          className="mt-5 flex items-center gap-3 rounded-xl bg-[#fdf2f6] px-3 py-2.5 ring-1 ring-[#e1306c]/20 transition hover:ring-[#e1306c]/50"
        >
          <InstagramIcon className="h-9 w-9 shrink-0" />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-sm font-bold text-tinta">Visto en Instagram</span>
            <span className="block truncate text-sm text-tinta/65">“{igPost.caption}” · Mira el reel</span>
          </span>
          <span className="text-tinta/40">→</span>
        </a>
      )}

      <Link href={`/categoria/${product.category}`} className="mt-5 block w-fit text-lg text-tinta/80 underline underline-offset-2 hover:text-bosque">
        {product.brand}
      </Link>
      <h1 className="mt-2 text-2xl font-bold leading-tight text-tinta sm:text-3xl">
        {product.name} {product.unit}
      </h1>
      {flash && (
        <div className="mt-4">
          <FlashBadge stock={flash.stock} sold={flash.sold} />
        </div>
      )}
      <p className={`mt-3 text-4xl font-bold tracking-tight sm:mt-4 sm:text-5xl ${product.oldPrice ? "text-oferta" : "text-tinta"}`}>{formatCLP(product.price)}</p>
      {perUnit && <p className="mt-3 text-lg text-tinta/80">{perUnit.replace(" x ", "/").replace("/kg", "/Kilo").replace("/lt", "/Litro").replace("/un", "/Unidad")}</p>}

      <div data-note="mayorista" className="mt-5 flex w-fit items-center gap-4 rounded-xl border-2 border-dashed border-copihue/60 bg-sol/25 px-4 py-3">
        <span className="rounded-lg bg-tinta px-2.5 py-1.5 font-display text-lg font-extrabold leading-none text-sol">x{wholesale(product).qty}</span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-tinta/70">Precio mayorista llevando {wholesale(product).qty} o más</span>
          <span className="block text-2xl font-extrabold text-tinta">{formatCLP(wholesale(product).price)} <span className="text-base font-semibold text-tinta/60">c/u</span></span>
        </span>
      </div>

      <div className="mt-6 sm:max-w-xs">
        <AddToCart id={product.id} size="lg" label="Agregar al carro" />
      </div>
      <DeliveryPromise city={branch} />
      <ShareButtons product={product} />

      <hr className="my-7 border-linea" />

      <ul className="space-y-6">
        <Row icon={<path d="M4 5h16v14H4zM4 10h16M8 14h3" />}>
          <span className="flex flex-wrap items-center gap-x-8">
            Garantía de frescura
            <Link href="/politicas/cambios-y-devoluciones#frescura" className="font-medium text-tinta underline underline-offset-2">Detalles</Link>
          </span>
        </Row>
        <Row icon={<path d="M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 016 0v2" />}>
          Retiro sin costo, <b className="text-tinta">hoy</b> en {branch}
        </Row>
        <Row icon={<><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="17.5" r="1.7" /><circle cx="17" cy="17.5" r="1.7" /></>}>
          Despacho <b className="text-tinta">gratis</b> sobre {formatCLP(FREE_SHIPPING_FROM)}
        </Row>
        <Row icon={<><path d="M12 3l-5 7h3l-4 6h4l-3 4h10l-3-4h4l-4-6h3z" /></>}>
          Vendido y enviado por Yerko Mayorista · boleta o factura
        </Row>
      </ul>

      {/* Banner de beneficio */}
      <a href="#" className="mt-8 flex items-center gap-4 rounded-xl bg-copihue p-4 text-white shadow-md transition hover:brightness-110">
        <span className="grid h-14 w-24 shrink-0 place-items-center rounded-lg border-2 border-white/80 bg-bosque-dark text-center font-display text-sm font-bold leading-tight">
          Club<br />Yerko
        </span>
        <span className="flex-1 text-lg leading-snug">5% de vuelta en tus compras con Club Yerko</span>
        <span className="text-sm font-semibold underline underline-offset-2">Inscríbete aquí</span>
      </a>

      {/* Sugerido */}
      {suggestion && (
        <div className="mt-8 flex gap-5 rounded-xl border border-linea p-5 shadow-sm">
          <Link href={`/producto/${suggestion.id}`} className="relative h-36 w-28 shrink-0">
            {suggestion.image && <Image src={suggestion.image} alt={suggestion.name} fill sizes="112px" className="object-contain" />}
          </Link>
          <div className="flex flex-1 flex-col">
            <p className="text-sm text-tinta/55">Te puede interesar</p>
            <p className="mt-1">
              <span className="text-xl font-bold">{formatCLP(suggestion.price)}</span>{" "}
              <span className="text-tinta/60">{unitPrice(suggestion)?.replace(" x ", "/")}</span>
            </p>
            <Link href={`/producto/${suggestion.id}`} className="mt-1 leading-snug hover:underline">
              {suggestion.name} {suggestion.unit}
            </Link>
            <button
              onClick={() => add(suggestion.id)}
              className="mt-3 flex h-11 w-fit items-center gap-2 rounded-full bg-bosque px-6 font-semibold text-white transition hover:bg-bosque-dark"
            >
              <span className="text-xl leading-none">+</span> Agregar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

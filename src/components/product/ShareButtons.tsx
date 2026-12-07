"use client";

import { useState } from "react";
import { formatCLP, type Product } from "@/lib/data";

/** Compartir el producto: WhatsApp directo, menú nativo del celular o copiar el link. */
export function ShareButtons({ product }: { product: Product }) {
  const [copied, setCopied] = useState(false);

  const url = () => `${window.location.origin}/producto/${product.id}`;
  const text = () => {
    const price = product.oldPrice
      ? `a ${formatCLP(product.price)} (antes ${formatCLP(product.oldPrice)})`
      : `a ${formatCLP(product.price)}`;
    return `Mira en Yerko Mayorista: ${product.name} ${product.unit} ${price}`;
  };

  const whatsapp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text()}\n${url()}`)}`, "_blank", "noopener");
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, text: text(), url: url() });
      } catch {}
      return;
    }
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="mt-4 flex max-w-xs gap-2">
      <button
        onClick={whatsapp}
        className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#25d366] text-sm font-semibold text-white transition hover:brightness-95 active:scale-[0.98]"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
        </svg>
        Compartir por WhatsApp
      </button>
      <button
        onClick={share}
        aria-label={copied ? "Link copiado" : "Compartir o copiar link"}
        title={copied ? "¡Link copiado!" : "Compartir"}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-linea bg-white text-tinta transition hover:border-tinta/30"
      >
        {copied ? (
          <svg viewBox="0 0 20 20" className="h-5 w-5 text-bosque" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 10.5l4 4 8-9" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6" />
          </svg>
        )}
      </button>
    </div>
  );
}

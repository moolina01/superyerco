import { getProduct } from "@/lib/data";

const DURATION = 750;

/**
 * Animación "volar al carrito": una miniatura del producto sale desde el
 * botón que se tocó y viaja en curva hasta el ícono del carro, que rebota
 * al recibirla. Se omite si el sistema pide reducir el movimiento.
 */
export function flyToCart(from: HTMLElement | null, id: string) {
  if (typeof window === "undefined" || !from) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.dispatchEvent(new Event("cart:land"));
    return;
  }
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  const product = getProduct(id);
  if (!target || !product) return;

  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const size = 64;
  const startX = a.left + a.width / 2 - size / 2;
  const startY = a.top + a.height / 2 - size / 2;
  const dx = b.left + b.width / 2 - size / 2 - startX;
  const dy = b.top + b.height / 2 - size / 2 - startY;

  // Contenedor externo: eje X. Interno: eje Y. Con curvas de aceleración
  // distintas por eje, el recorrido dibuja un arco en vez de una recta.
  const outer = document.createElement("div");
  outer.setAttribute("aria-hidden", "true");
  Object.assign(outer.style, {
    position: "fixed",
    left: `${startX}px`,
    top: `${startY}px`,
    width: `${size}px`,
    height: `${size}px`,
    zIndex: "9999",
    pointerEvents: "none",
  });
  const inner = document.createElement("div");
  Object.assign(inner.style, {
    width: "100%",
    height: "100%",
    borderRadius: "9999px",
    background: "#fff",
    boxShadow: "0 8px 24px rgba(0,0,0,.18), 0 0 0 3px rgba(255,255,255,.9)",
    display: "grid",
    placeItems: "center",
    overflow: "hidden",
    fontSize: "34px",
  });
  if (product.image) {
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = "";
    Object.assign(img.style, { width: "82%", height: "82%", objectFit: "contain" });
    inner.appendChild(img);
  } else {
    inner.textContent = product.emoji ?? "🛒";
  }
  outer.appendChild(inner);
  document.body.appendChild(outer);

  const opts = { duration: DURATION, fill: "forwards" as const };
  outer.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)` }], {
    ...opts,
    easing: "cubic-bezier(0.35, 0, 0.6, 1)",
  });
  const fly = inner.animate(
    [
      { transform: "translateY(0) scale(0.6)", opacity: 0 },
      { transform: `translateY(${dy * 0.05}px) scale(1.05)`, opacity: 1, offset: 0.15 },
      { transform: `translateY(${dy}px) scale(0.3)`, opacity: 0.85 },
    ],
    { ...opts, easing: "cubic-bezier(0.55, 0, 0.85, 0.4)" },
  );
  fly.onfinish = () => {
    outer.remove();
    window.dispatchEvent(new Event("cart:land"));
  };
}

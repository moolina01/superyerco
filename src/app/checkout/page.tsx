"use client";

/**
 * Maqueta del checkout de Shopify (checkout de una página).
 * Solo usa lo que el editor de checkout de Shopify permite personalizar sin Plus:
 * logo, colores (fondo, acento, botones), tipografía y forma de los campos.
 * La estructura, el orden de las secciones y los textos son los de Shopify.
 */

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { useAccount } from "@/components/AccountProvider";
import { ProductTile } from "@/components/ProductCard";
import { LogoBadge } from "@/components/Logo";
import { evaluateCoupon, findCoupon } from "@/lib/coupons";
import { FREE_SHIPPING_FROM, SHIPPING_COST, branches, formatCLP, linePrice, type Product } from "@/lib/data";

type Mode = "despacho" | "retiro";

const regions = ["Arica y Parinacota", "Tarapacá", "Antofagasta", "Atacama", "Coquimbo", "Valparaíso", "Región Metropolitana", "O'Higgins", "Maule", "Ñuble", "Biobío", "La Araucanía", "Los Ríos", "Los Lagos", "Aysén", "Magallanes"];
const payments = [
  { id: "webpay", label: "Webpay Plus", sub: "Débito, crédito y prepago", note: "Después de hacer clic en “Pagar ahora”, serás redirigido a Webpay para completar tu compra de forma segura.", redirect: true },
  { id: "mercadopago", label: "Mercado Pago", sub: "Tarjetas, saldo y cuotas", note: "Después de hacer clic en “Pagar ahora”, serás redirigido a Mercado Pago para completar tu compra de forma segura.", redirect: true },
  { id: "transferencia", label: "Transferencia bancaria", sub: "", note: "Te mostraremos los datos para transferir al confirmar el pedido. Lo despachamos cuando recibamos el pago.", redirect: false },
  { id: "efectivo", label: "Pago contra entrega", sub: "", note: "Paga en efectivo o con tarjeta al recibir tu pedido.", redirect: false },
];

type Address = { firstName: string; lastName: string; street: string; apt: string; city: string; region: string; zip: string; phone: string };
const emptyAddress: Address = { firstName: "", lastName: "", street: "", apt: "", city: "", region: "Biobío", zip: "", phone: "" };

type Order = {
  id: string;
  email: string;
  name: string;
  mode: Mode;
  address: Address;
  branch: string;
  shippingLabel: string;
  payment: (typeof payments)[number];
  lines: { product: Product; qty: number }[];
  subtotal: number;
  discount: number;
  code: string | null;
  shipping: number;
  total: number;
};

/* ---------- Piezas con el estilo de los campos de Shopify ---------- */

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  className = "",
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  className?: string;
  autoComplete?: string;
}) {
  return (
    <div className={className}>
      <label className="relative block">
        <input
          type={type}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          placeholder={label}
          className={`peer h-[52px] w-full rounded-md border bg-white px-3 pt-4 text-sm text-tinta outline-none transition placeholder:text-transparent focus:ring-2 ${
            error ? "border-oferta focus:ring-oferta/20" : "border-[#d9d9d9] focus:border-bosque focus:ring-bosque/20"
          }`}
        />
        <span className="pointer-events-none absolute left-3 top-2 text-xs text-tinta/55 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm">
          {label}
        </span>
      </label>
      {error && <p className="mt-1.5 text-xs text-oferta">{error}</p>}
    </div>
  );
}

function SelectField({ label, value, onChange, options, className = "" }: { label: string; value: string; onChange: (v: string) => void; options: string[]; className?: string }) {
  return (
    <label className={`relative block ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-[52px] w-full appearance-none rounded-md border border-[#d9d9d9] bg-white px-3 pt-4 text-sm text-tinta outline-none focus:border-bosque focus:ring-2 focus:ring-bosque/20"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <span className="pointer-events-none absolute left-3 top-2 text-xs text-tinta/55">{label}</span>
      <svg viewBox="0 0 20 20" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta/50" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  );
}

/** Grupo de opciones con borde, como los de método de envío/pago de Shopify. */
function OptionGroup({ children }: { children: React.ReactNode }) {
  return <div className="overflow-hidden rounded-md border border-[#d9d9d9] bg-white">{children}</div>;
}

function Option({
  checked,
  onSelect,
  title,
  sub,
  right,
  children,
}: {
  checked: boolean;
  onSelect: () => void;
  title: React.ReactNode;
  sub?: React.ReactNode;
  right?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-[#d9d9d9] last:border-b-0">
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={checked}
        className={`flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm transition ${checked ? "rounded-md bg-bosque/[0.06] ring-1 ring-inset ring-bosque" : "hover:bg-black/[0.02]"}`}
      >
        <span className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border ${checked ? "border-bosque bg-bosque" : "border-[#c4c4c4] bg-white"}`}>
          {checked && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-tinta">{title}</span>
          {sub && <span className="block text-xs text-tinta/55">{sub}</span>}
        </span>
        {right && <span className="shrink-0 font-semibold text-tinta">{right}</span>}
      </button>
      {checked && children && <div className="border-t border-[#d9d9d9] bg-[#f6f6f6] px-4 py-4 text-sm text-tinta/75">{children}</div>}
    </div>
  );
}

const TagIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L3 13V3h10l7.6 7.6a2 2 0 010 2.8z" />
    <circle cx="7.5" cy="7.5" r="1.5" />
  </svg>
);

const BagIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 016 0v2" />
  </svg>
);

function CheckoutHeader() {
  return (
    <header className="border-b border-[#e3e3e3] bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1100px] items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Yerko Mayorista, volver a la tienda">
          <LogoBadge className="h-11 w-11" />
          <span className="font-display text-xl font-extrabold leading-none text-bosque-dark">
            Yerko <span className="text-copihue">Mayorista</span>
          </span>
        </Link>
        <Link href="/" className="text-bosque transition hover:text-bosque-dark" aria-label="Volver al carro">
          <BagIcon />
        </Link>
      </div>
    </header>
  );
}

function PolicyLinks() {
  return (
    <nav className="mt-10 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#e3e3e3] py-5 text-xs text-bosque">
      {["Política de reembolso", "Envío", "Política de privacidad", "Términos del servicio", "Contacto"].map((l) => (
        <a key={l} href="#" className="underline underline-offset-2 hover:text-bosque-dark">
          {l}
        </a>
      ))}
    </nav>
  );
}

/** Columna de resumen (derecha en escritorio, desplegable arriba en celular). */
function Summary({
  lines,
  subtotal,
  shippingText,
  discount,
  code,
  total,
  editable,
}: {
  lines: { product: Product; qty: number }[];
  subtotal: number;
  shippingText: string;
  discount: number;
  code: string | null;
  total: number;
  editable: boolean;
}) {
  const items = lines.reduce((s, l) => s + l.qty, 0);
  const tax = Math.round(total - total / 1.19);
  return (
    <div>
      <ul className="space-y-4">
        {lines.map(({ product: p, qty }) => (
          <li key={p.id} className="flex items-center gap-3.5 text-sm">
            <span className="relative shrink-0">
              <ProductTile product={p} className="h-16 w-16 text-2xl" sizes="64px" />
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-tinta/70 px-1.5 text-[11px] font-semibold text-white">{qty}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="line-clamp-2 text-tinta">{p.name}</span>
              <span className="block text-xs text-tinta/55">
                {p.unit}
                {linePrice(p, qty) < p.price && " · precio mayorista"}
              </span>
            </span>
            <span className="shrink-0 tabular-nums text-tinta">{formatCLP(linePrice(p, qty) * qty)}</span>
          </li>
        ))}
      </ul>

      {editable && <DiscountForm subtotal={subtotal} />}

      <dl className="mt-6 space-y-2.5 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal · {items} {items === 1 ? "artículo" : "artículos"}</dt>
          <dd className="tabular-nums">{formatCLP(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between">
            <dt>
              Descuento del pedido
              {code && (
                <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold uppercase text-tinta/60">
                  <TagIcon className="h-3 w-3" /> {code}
                </span>
              )}
            </dt>
            <dd className="tabular-nums">-{formatCLP(discount)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt>Envío</dt>
          <dd className={shippingText.startsWith("$") || shippingText === "GRATIS" ? "tabular-nums" : "text-xs text-tinta/55"}>{shippingText}</dd>
        </div>
        <div className="flex items-baseline justify-between pt-2 text-lg font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">
            <span className="mr-1.5 text-xs font-normal text-tinta/55">CLP</span>
            {formatCLP(total)}
          </dd>
        </div>
        <p className="text-xs text-tinta/55">Incluye {formatCLP(tax)} de impuestos</p>
      </dl>
    </div>
  );
}

/** Campo de "Código de descuento" de Shopify. Si no cumple el mínimo, no se aplica (como en Shopify). */
function DiscountForm({ subtotal }: { subtotal: number }) {
  const { coupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const c = findCoupon(code);
    if (!c) return setError("Ingresa un código de descuento válido");
    const r = evaluateCoupon(c, subtotal);
    if (r.missing > 0) return setError(`Agrega ${formatCLP(r.missing)} más a tu pedido para usar este código`);
    applyCoupon(c.code);
    setCode("");
    setError(null);
  };

  return (
    <div className="mt-6">
      <form onSubmit={submit} className="flex gap-3">
        <Field
          label="Código de descuento"
          value={code}
          onChange={(v) => {
            setCode(v.toUpperCase());
            setError(null);
          }}
          error={error ?? undefined}
          className="flex-1"
        />
        <button
          disabled={!code.trim()}
          className="h-[52px] shrink-0 rounded-md border border-[#d9d9d9] bg-[#ededed] px-5 text-sm font-semibold text-tinta transition enabled:border-bosque enabled:bg-bosque enabled:text-white enabled:hover:bg-bosque-dark disabled:text-tinta/40"
        >
          Aplicar
        </button>
      </form>
      {coupon && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-black/[0.07] py-1 pl-2.5 pr-1 text-xs font-semibold uppercase text-tinta">
            <TagIcon />
            {coupon.coupon.code}
            <button onClick={removeCoupon} aria-label={`Quitar ${coupon.coupon.code}`} className="grid h-5 w-5 place-items-center rounded text-tinta/60 hover:bg-black/10 hover:text-tinta">
              ✕
            </button>
          </span>
          {coupon.missing > 0 && <span className="text-xs text-oferta">Agrega {formatCLP(coupon.missing)} más para usar este código</span>}
        </div>
      )}
    </div>
  );
}

/* ---------- Página ---------- */

export default function CheckoutPage() {
  const { lines, subtotal, branch, setBranch, clear, delivery, coupon } = useCart();
  const { customer, saveOrder } = useAccount();
  const [email, setEmail] = useState(customer?.email ?? "");
  const [news, setNews] = useState(true);
  const [mode, setMode] = useState<Mode>(delivery);
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [pay, setPay] = useState(payments[0].id);
  const [sameBilling, setSameBilling] = useState(true);
  const [billing, setBilling] = useState<Address>(emptyAddress);
  const [tried, setTried] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  const set = (k: keyof Address) => (v: string) => setAddress((a) => ({ ...a, [k]: v }));
  const setB = (k: keyof Address) => (v: string) => setBilling((a) => ({ ...a, [k]: v }));

  const discount = coupon?.discount ?? 0;
  const freeShipping = subtotal >= FREE_SHIPPING_FROM || !!coupon?.freeShipping;
  const addressReady = !!(address.street.trim() && address.city.trim());
  const shipping = mode === "retiro" || freeShipping ? 0 : SHIPPING_COST;
  const total = subtotal - discount + (mode === "despacho" && !addressReady ? 0 : shipping);
  const shippingText =
    mode === "retiro" ? "GRATIS" : !addressReady ? "Ingresa la dirección de envío" : shipping === 0 ? "GRATIS" : formatCLP(shipping);

  // Validación al estilo Shopify: errores debajo de cada campo después de intentar pagar
  const needsBilling = mode === "retiro" || !sameBilling;
  const errors: Partial<Record<string, string>> = {};
  if (!/^\S+@\S+\.\S+$/.test(email) && !/^\+?\d[\d\s]{7,}$/.test(email)) errors.email = "Ingresa un correo electrónico o un número de teléfono móvil";
  if (mode === "despacho") {
    if (!address.lastName.trim()) errors.lastName = "Ingresa tus apellidos";
    if (!address.street.trim()) errors.street = "Ingresa una dirección";
    if (!address.city.trim()) errors.city = "Ingresa una ciudad";
    if (!address.phone.trim()) errors.phone = "Ingresa un número de teléfono";
  }
  if (needsBilling) {
    if (!billing.lastName.trim()) errors.bLastName = "Ingresa tus apellidos";
    if (!billing.street.trim()) errors.bStreet = "Ingresa una dirección";
    if (!billing.city.trim()) errors.bCity = "Ingresa una ciudad";
  }
  const err = (k: string) => (tried ? errors[k] : undefined);

  if (order) return <ThankYou order={order} />;

  if (lines.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <CheckoutHeader />
        <div className="mx-auto max-w-md px-5 py-20 text-center">
          <h1 className="text-2xl font-semibold text-tinta">Tu carro está vacío</h1>
          <Link href="/" className="mt-6 inline-block rounded-md bg-copihue px-6 py-3.5 text-sm font-semibold text-white hover:bg-copihue-dark">
            Seguir comprando
          </Link>
        </div>
      </div>
    );
  }

  const payment = payments.find((p) => p.id === pay)!;
  const submit = () => {
    setTried(true);
    if (Object.keys(errors).length > 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const name = (mode === "despacho" ? address.firstName : billing.firstName) || "";
    const id = String(1000 + Math.floor(Math.random() * 9000));
    if (customer) saveOrder({ id, date: new Date().toISOString(), items: lines.map((l) => ({ id: l.product.id, qty: l.qty })) });
    setOrder({
      id,
      email,
      name,
      mode,
      address: mode === "despacho" ? address : billing,
      branch,
      shippingLabel: mode === "retiro" ? `Retiro en Yerko ${branch}` : "Despacho en menos de 3 horas",
      payment,
      lines,
      subtotal,
      discount,
      code: coupon && discount > 0 ? coupon.coupon.code : null,
      shipping,
      total,
    });
    clear();
    window.scrollTo({ top: 0 });
  };

  const summaryProps = { lines, subtotal, shippingText, discount, code: coupon && discount > 0 ? coupon.coupon.code : null, total, editable: true };

  return (
    <div className="min-h-screen bg-white">
      <CheckoutHeader />

      {/* Resumen desplegable (celular) */}
      <div className="border-b border-[#e3e3e3] bg-crema lg:hidden">
        <button onClick={() => setSummaryOpen(!summaryOpen)} className="mx-auto flex w-full max-w-[580px] items-center justify-between px-5 py-4 text-sm text-bosque">
          <span className="flex items-center gap-2">
            {summaryOpen ? "Ocultar resumen del pedido" : "Mostrar resumen del pedido"}
            <svg viewBox="0 0 20 20" className={`h-4 w-4 transition ${summaryOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-lg font-semibold tabular-nums text-tinta">{formatCLP(total)}</span>
        </button>
        {summaryOpen && (
          <div className="mx-auto max-w-[580px] px-5 pb-6">
            <Summary {...summaryProps} />
          </div>
        )}
      </div>

      <div className="overflow-x-clip">
        <div className="mx-auto grid max-w-[1100px] lg:min-h-[calc(100vh-72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-x-[82px]">
          {/* Formulario */}
          <main className="bg-white px-5 pt-8 lg:pr-0">
            {/* Contacto */}
            <section>
              <div className="flex items-baseline justify-between">
                <h2 className="text-xl font-semibold text-tinta">Contacto</h2>
                <a href="#" className="text-sm text-bosque underline underline-offset-2">Iniciar sesión</a>
              </div>
              <Field label="Correo electrónico o número de teléfono móvil" value={email} onChange={setEmail} error={err("email")} autoComplete="email" className="mt-3" />
              <label className="mt-3 flex items-center gap-2.5 text-sm text-tinta">
                <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} className="h-[18px] w-[18px] rounded accent-bosque" />
                Enviarme novedades y ofertas por correo electrónico
              </label>
            </section>

            {/* Entrega */}
            <section className="mt-8">
              <h2 className="text-xl font-semibold text-tinta">Entrega</h2>
              <div className="mt-3">
                <OptionGroup>
                  <Option checked={mode === "despacho"} onSelect={() => setMode("despacho")} title="Envío" right={<TruckMini />} />
                  <Option checked={mode === "retiro"} onSelect={() => setMode("retiro")} title="Retiro en tienda" right={<StoreMini />} />
                </OptionGroup>
              </div>

              {mode === "despacho" ? (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <SelectField label="País / Región" value="Chile" onChange={() => {}} options={["Chile"]} className="col-span-2" />
                  <Field label="Nombre (opcional)" value={address.firstName} onChange={set("firstName")} autoComplete="given-name" />
                  <Field label="Apellidos" value={address.lastName} onChange={set("lastName")} error={err("lastName")} autoComplete="family-name" />
                  <Field label="Dirección" value={address.street} onChange={set("street")} error={err("street")} autoComplete="address-line1" className="col-span-2" />
                  <Field label="Casa, apartamento, etc. (opcional)" value={address.apt} onChange={set("apt")} autoComplete="address-line2" className="col-span-2" />
                  <Field label="Ciudad" value={address.city} onChange={set("city")} error={err("city")} autoComplete="address-level2" />
                  <SelectField label="Región" value={address.region} onChange={set("region")} options={regions} />
                  <Field label="Código postal (opcional)" value={address.zip} onChange={set("zip")} autoComplete="postal-code" className="col-span-2 sm:col-span-1" />
                  <Field label="Teléfono" type="tel" value={address.phone} onChange={set("phone")} error={err("phone")} autoComplete="tel" className="col-span-2 sm:col-span-1" />
                </div>
              ) : (
                <div className="mt-4">
                  <p className="mb-2 text-sm text-tinta/70">Ubicaciones de retiro</p>
                  <OptionGroup>
                    {branches.map((b) => (
                      <Option
                        key={b}
                        checked={branch === b}
                        onSelect={() => setBranch(b)}
                        title={`Yerko ${b}`}
                        sub="Normalmente está listo en 2 horas"
                        right="GRATIS"
                      />
                    ))}
                  </OptionGroup>
                </div>
              )}
            </section>

            {/* Métodos de envío */}
            {mode === "despacho" && (
              <section className="mt-8">
                <h2 className="text-base font-semibold text-tinta">Métodos de envío</h2>
                <div className="mt-3">
                  {addressReady ? (
                    <OptionGroup>
                      <Option
                        checked
                        onSelect={() => {}}
                        title="Despacho en menos de 3 horas"
                        sub="Pide antes de las 18:00 y llega hoy. Después, mañana antes de las 12:00."
                        right={freeShipping ? "GRATIS" : formatCLP(SHIPPING_COST)}
                      />
                    </OptionGroup>
                  ) : (
                    <p className="rounded-md bg-[#f6f6f6] px-4 py-4 text-sm text-tinta/60">
                      Ingresa tu dirección de envío para ver los métodos de envío disponibles.
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Pago */}
            <section className="mt-8">
              <h2 className="text-xl font-semibold text-tinta">Pago</h2>
              <p className="mt-1 text-sm text-tinta/60">Todas las transacciones son seguras y están encriptadas.</p>
              <div className="mt-3">
                <OptionGroup>
                  {payments.map((p) => (
                    <Option key={p.id} checked={pay === p.id} onSelect={() => setPay(p.id)} title={p.label} sub={p.sub || undefined} right={<PayLogo id={p.id} />}>
                      <div className="flex flex-col items-center gap-3 px-4 py-2 text-center">
                        {p.redirect && (
                          <svg viewBox="0 0 48 32" className="h-10 w-16 text-tinta/40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                            <rect x="1.5" y="1.5" width="45" height="29" rx="3" />
                            <path d="M1.5 8h45M24 14v10m0 0l-4-4m4 4l4-4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                        <p className="max-w-sm">{p.note}</p>
                      </div>
                    </Option>
                  ))}
                </OptionGroup>
              </div>
            </section>

            {/* Dirección de facturación */}
            <section className="mt-8">
              <h2 className="text-base font-semibold text-tinta">Dirección de facturación</h2>
              {mode === "despacho" && (
                <div className="mt-3">
                  <OptionGroup>
                    <Option checked={sameBilling} onSelect={() => setSameBilling(true)} title="La misma dirección de envío" />
                    <Option checked={!sameBilling} onSelect={() => setSameBilling(false)} title="Usar una dirección de facturación distinta" />
                  </OptionGroup>
                </div>
              )}
              {needsBilling && (
                <div className={`grid grid-cols-2 gap-3 ${mode === "despacho" ? "mt-3 rounded-md bg-[#f6f6f6] p-4" : "mt-3"}`}>
                  <SelectField label="País / Región" value="Chile" onChange={() => {}} options={["Chile"]} className="col-span-2" />
                  <Field label="Nombre (opcional)" value={billing.firstName} onChange={setB("firstName")} />
                  <Field label="Apellidos" value={billing.lastName} onChange={setB("lastName")} error={err("bLastName")} />
                  <Field label="Dirección" value={billing.street} onChange={setB("street")} error={err("bStreet")} className="col-span-2" />
                  <Field label="Ciudad" value={billing.city} onChange={setB("city")} error={err("bCity")} />
                  <SelectField label="Región" value={billing.region} onChange={setB("region")} options={regions} />
                </div>
              )}
            </section>

            <button
              onClick={submit}
              className="mt-8 h-14 w-full rounded-md bg-copihue text-lg font-semibold text-white transition hover:bg-copihue-dark active:scale-[0.995]"
            >
              Pagar ahora
            </button>
            {tried && Object.keys(errors).length > 0 && (
              <p className="mt-3 text-center text-sm text-oferta">Revisa los campos marcados para continuar.</p>
            )}

            <PolicyLinks />
          </main>

          {/* Resumen (escritorio) */}
          <aside className="relative isolate hidden px-5 pt-8 before:absolute before:inset-y-0 before:-left-[41px] before:-z-10 before:w-[100vw] before:border-l before:border-[#e3e3e3] before:bg-crema lg:block lg:pl-0 lg:pr-5">
            <div className="sticky top-8">
              <Summary {...summaryProps} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ---------- Página de gracias (equivalente a la "Thank you page" de Shopify) ---------- */

function ThankYou({ order }: { order: Order }) {
  const a = order.address;
  return (
    <div className="min-h-screen bg-white">
      <CheckoutHeader />
      <div className="mx-auto grid max-w-[1100px] gap-10 px-5 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-x-[82px]">
        <main>
          <div className="flex items-center gap-4">
            <span className="animate-pop grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-bosque text-bosque">
              <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 10.5l4 4 8-9" />
              </svg>
            </span>
            <div>
              <p className="text-sm text-tinta/60">Pedido #{order.id}</p>
              <h1 className="text-2xl font-semibold text-tinta">¡Gracias{order.name ? `, ${order.name}` : ""}!</h1>
            </div>
          </div>

          <div className="mt-6 rounded-md border border-[#d9d9d9] p-5">
            <h2 className="font-semibold text-tinta">Tu pedido está confirmado</h2>
            <p className="mt-1 text-sm text-tinta/70">Recibirás un correo electrónico de confirmación con el número de tu pedido en breve.</p>
            {order.mode === "despacho" && (
              <Link
                href={`/seguimiento?pedido=${order.id}`}
                className="mt-4 inline-block rounded-md bg-copihue px-5 py-3 text-sm font-semibold text-white transition hover:bg-copihue-dark"
              >
                Seguir mi pedido
              </Link>
            )}
          </div>

          {order.payment.id === "transferencia" && (
            <div className="mt-4 rounded-md border border-[#d9d9d9] p-5 text-sm">
              <h2 className="font-semibold text-tinta">Datos para transferir</h2>
              <p className="mt-2 text-tinta/70">
                Yerko Mayorista SpA · RUT 76.000.000-0
                <br />
                Banco de ejemplo · Cuenta corriente 00-000-00000-00
                <br />
                Monto: <b className="text-tinta">{formatCLP(order.total)}</b> · Indica el pedido #{order.id} en el comentario.
              </p>
            </div>
          )}

          <div className="mt-4 rounded-md border border-[#d9d9d9] p-5">
            <h2 className="font-semibold text-tinta">Detalles del pedido</h2>
            <div className="mt-4 grid gap-5 text-sm sm:grid-cols-2">
              <div>
                <h3 className="font-semibold text-tinta">Información de contacto</h3>
                <p className="mt-1 text-tinta/70">{order.email}</p>
              </div>
              <div>
                <h3 className="font-semibold text-tinta">Método de pago</h3>
                <p className="mt-1 text-tinta/70">
                  {order.payment.label} · {formatCLP(order.total)}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-tinta">{order.mode === "retiro" ? "Lugar de retiro" : "Dirección de envío"}</h3>
                <p className="mt-1 text-tinta/70">
                  {order.mode === "retiro" ? (
                    <>
                      Yerko {order.branch}
                      <br />
                      Te avisaremos cuando esté listo
                    </>
                  ) : (
                    <>
                      {[a.firstName, a.lastName].filter(Boolean).join(" ")}
                      <br />
                      {a.street}
                      {a.apt && `, ${a.apt}`}
                      <br />
                      {a.city}, {a.region}
                    </>
                  )}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-tinta">Método de envío</h3>
                <p className="mt-1 text-tinta/70">{order.shippingLabel}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-tinta/70">
              ¿Necesitas ayuda?{" "}
              <a href="#" className="text-bosque underline underline-offset-2">
                Contáctanos
              </a>
            </p>
            <Link href="/" className="rounded-md bg-copihue px-6 py-4 text-sm font-semibold text-white transition hover:bg-copihue-dark">
              Seguir comprando
            </Link>
          </div>
          <PolicyLinks />
        </main>

        <aside className="h-fit rounded-md bg-crema p-5 lg:rounded-none lg:bg-transparent lg:p-0">
          <Summary
            lines={order.lines}
            subtotal={order.subtotal}
            shippingText={order.shipping === 0 ? "GRATIS" : formatCLP(order.shipping)}
            discount={order.discount}
            code={order.code}
            total={order.total}
            editable={false}
          />
        </aside>
      </div>
    </div>
  );
}

/* ---------- Íconos pequeños ---------- */

const TruckMini = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-tinta/60" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
    <circle cx="7" cy="17.5" r="1.7" />
    <circle cx="17" cy="17.5" r="1.7" />
  </svg>
);

const StoreMini = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-tinta/60" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 10v10h16V10M3 6l2-3h14l2 3v2a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0z" />
  </svg>
);

/** Marcas de los medios de pago como texto (en Shopify se muestran los logos de cada pasarela). */
function PayLogo({ id }: { id: string }) {
  if (id === "webpay")
    return <span className="rounded border border-[#d9d9d9] bg-white px-1.5 py-0.5 text-[11px] font-bold tracking-tight text-[#6b1f7c]">webpay</span>;
  if (id === "mercadopago")
    return <span className="rounded border border-[#d9d9d9] bg-white px-1.5 py-0.5 text-[11px] font-bold tracking-tight text-[#009ee3]">mercado pago</span>;
  return null;
}

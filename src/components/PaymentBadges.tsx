/**
 * Medios de pago y sello de compra segura. El pago se procesa con Mercado Pago
 * (integración oficial de Shopify en Chile); en Shopify, los íconos de tarjetas
 * los entrega el tema con `payment_type_svg_tag`.
 */

const Chip = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`grid h-7 min-w-11 place-items-center rounded-md bg-white px-1.5 ring-1 ring-black/10 ${className}`}>{children}</span>
);

export function MercadoPagoMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 40 28" className="h-[1.1em] w-auto" aria-hidden>
        <ellipse cx="20" cy="14" rx="19" ry="13" fill="#00a0e3" />
        <ellipse cx="20" cy="14" rx="16" ry="10.5" fill="#fff" />
        <path d="M9 15.5c3-1 5.5-3.5 8.5-3.5 1.6 0 2.4.9 3.5.9 1.4 0 2.6-1.4 4.4-1.4 2 0 3.6 1.4 5.6 2.6" fill="none" stroke="#2d3277" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 15.5l2.5 2.6M17.5 14.6l2.8 2.8M21 14.4l2.6 2.4" stroke="#2d3277" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-bold leading-none tracking-tight text-[#00a0e3]">
        mercado <span className="text-[#2d3277]">pago</span>
      </span>
    </span>
  );
}

/** Marcas de tarjetas aceptadas. */
export function CardBrands({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-wrap items-center gap-1.5 ${className}`} aria-label="Visa, Mastercard, American Express y tarjetas de débito">
      <Chip>
        <span className="text-[13px] font-black italic tracking-tight text-[#1a1f71]">VISA</span>
      </Chip>
      <Chip>
        <span className="relative block h-4 w-6" aria-hidden>
          <span className="absolute left-0 top-0 h-4 w-4 rounded-full bg-[#eb001b]" />
          <span className="absolute right-0 top-0 h-4 w-4 rounded-full bg-[#f79e1b] mix-blend-multiply" />
        </span>
      </Chip>
      <Chip className="bg-[#2e77bc]! ring-0!">
        <span className="text-[10px] font-black tracking-wider text-white">AMEX</span>
      </Chip>
      <Chip>
        <span className="text-[10px] font-bold uppercase tracking-wide text-tinta/75">Débito</span>
      </Chip>
    </span>
  );
}

export const LockIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
    <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5M12 14.5v2.5" />
  </svg>
);

/** Sello de compra segura bajo el botón de pago (carro). */
export function SecurePayment({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <p className="flex items-center gap-1.5 text-xs text-tinta/65">
        <LockIcon className="h-3.5 w-3.5 text-bosque" />
        Pago 100% seguro con <MercadoPagoMark className="text-xs" />
      </p>
      <CardBrands className="justify-center" />
    </div>
  );
}

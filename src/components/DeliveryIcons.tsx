/** Íconos de entrega con la paleta del logo Yerko (naranjo, amarillo, verde profundo y ruedas azules). */

export function TruckIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 36" className={className} aria-hidden>
      {/* Líneas de velocidad */}
      <path d="M0.5 12h3M-1 17h4.5" stroke="#ffb000" strokeWidth="2" strokeLinecap="round" />
      {/* Caja de carga */}
      <rect x="5" y="4" width="26" height="21" rx="3.5" fill="#f06a0c" />
      <rect x="5" y="4" width="26" height="6" rx="3" fill="#ffb000" />
      <path d="M11 15.5h14M11 19.5h9" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".85" />
      {/* Cabina */}
      <path d="M31 11h8a3 3 0 0 1 2.6 1.5l4.4 7.4V25H31z" fill="#0b5d27" />
      <path d="M34 14h4.6l3 5.2H34z" fill="#cfe6ff" />
      <rect x="3.5" y="23.5" width="43" height="4" rx="2" fill="#07401b" />
      {/* Ruedas azules, como el carro del logo */}
      <circle cx="13" cy="29" r="5" fill="#1f6fe5" stroke="#0d3f8f" strokeWidth="1.6" />
      <circle cx="37" cy="29" r="5" fill="#1f6fe5" stroke="#0d3f8f" strokeWidth="1.6" />
      <circle cx="12" cy="28" r="1.6" fill="#9cc4ff" />
      <circle cx="36" cy="28" r="1.6" fill="#9cc4ff" />
    </svg>
  );
}

export function StoreIcon({ className = "h-7 w-7" }: { className?: string }) {
  const stripes = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden>
      {/* Edificio */}
      <rect x="6" y="15" width="36" height="23" rx="2" fill="#0b5d27" />
      {/* Letrero */}
      <rect x="4" y="2" width="40" height="7" rx="2.5" fill="#07401b" />
      <path d="M14 5.5h20" stroke="#ffc21a" strokeWidth="2.2" strokeLinecap="round" />
      {/* Toldo a rayas naranjo / amarillo */}
      {stripes.map((i) => (
        <path
          key={i}
          d={`M${3 + i * 7} 9h7v7a3.5 3.5 0 0 1-7 0z`}
          fill={i % 2 === 0 ? "#f06a0c" : "#ffc21a"}
        />
      ))}
      {/* Vitrinas y puerta */}
      <rect x="10" y="23" width="8" height="8" rx="1.2" fill="#cfe6ff" />
      <rect x="31" y="23" width="7" height="8" rx="1.2" fill="#cfe6ff" />
      <rect x="20.5" y="24" width="8" height="14" rx="1.2" fill="#1f6fe5" />
      <circle cx="26.5" cy="31.5" r=".9" fill="#ffc21a" />
    </svg>
  );
}

export function DeliveryIcon({ type, className }: { type: "despacho" | "retiro"; className?: string }) {
  return type === "despacho" ? <TruckIcon className={className} /> : <StoreIcon className={className} />;
}

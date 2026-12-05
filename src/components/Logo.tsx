/** Logo “Supermercado Yerco”: logotipo de dos líneas. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center ${className}`}>
      <span className="flex flex-col leading-none">
        <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-crema/75">Supermercado</span>
        <span className="font-display text-[28px] font-bold leading-[0.95] text-crema">
          Yerco<span className="text-copihue">.</span>
        </span>
      </span>
    </span>
  );
}

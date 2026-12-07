import Image from "next/image";
import logo from "../../public/marca/yerko-logo.png";

/** Logo oficial de Yerko Mayorista (insignia circular), con el borde dorado del original. */
export function LogoBadge({ className = "h-12 w-12", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full shadow-md ring-[3px] ring-[#ffb000] ${className}`}>
      <Image src={logo} alt="Yerko Mayorista · Tu socio en el ahorro" fill sizes="96px" priority={priority} className="object-cover" />
    </span>
  );
}

/** Logo con firma de texto al lado (para fondos oscuros, ej. footer). */
export function Logo({ className = "", tagline = false }: { className?: string; tagline?: boolean }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoBadge className="h-20 w-20" />
      {tagline && (
        <span className="flex flex-col leading-none">
          <span className="text-yerko font-display text-3xl font-extrabold">YERKO</span>
          <span className="mt-1 text-xs font-bold uppercase tracking-[0.3em] text-white">Mayorista</span>
          <span className="mt-1.5 text-sm text-crema/70">Tu socio en el ahorro</span>
        </span>
      )}
    </span>
  );
}

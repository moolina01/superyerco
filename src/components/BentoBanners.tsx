import Image from "next/image";
import Link from "next/link";
import { formatCLP } from "@/lib/data";
import { productPhoto } from "@/lib/imageVersion";
import { getKit, kitLines, kitTotals } from "@/lib/kits";

const kitPrice = (slug: string) => formatCLP(kitTotals(kitLines(getKit(slug)!)).total);

function Photo({ code, alt, className = "" }: { code: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-white shadow-lg ring-2 ring-white/70 md:rounded-2xl md:ring-4 transition duration-500 ${className}`}>
      <Image src={productPhoto(`${code}.jpg`)} alt={alt} fill sizes="240px" className="object-cover" />
    </div>
  );
}

const Cta = ({ children, className }: { children: React.ReactNode; className: string }) => (
  <span className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold md:px-5 md:py-2.5 md:text-sm transition group-hover:scale-105 ${className}`}>{children} →</span>
);

export function BentoBanners() {
  return (
    <section className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:grid-rows-2 md:gap-4">
      {/* Rectángulo grande */}
      <Link
        href="/categoria/lacteos"
        className="group relative col-span-2 flex min-h-[230px] flex-col overflow-hidden rounded-2xl bg-bosque p-5 text-crema transition hover:shadow-xl md:row-span-2 md:min-h-[560px] md:rounded-3xl md:p-10"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9be27a] md:text-xs">Semana del ahorro</p>
        <p className="mt-2 max-w-[58%] font-display text-[28px] font-bold leading-[0.95] sm:max-w-md sm:text-5xl md:mt-3 md:text-6xl">
          Arma tu pedido <span className="text-sol">por mayor</span>
        </p>
        <p className="mt-4 hidden max-w-[300px] text-crema/80 sm:block">Quesos, lácteos y salmón con precio especial llevando 6 o más.</p>
        <Cta className="relative z-10 mt-4 bg-crema text-bosque md:mt-auto">Ver lácteos y quesos</Cta>

        <div className="pointer-events-none absolute bottom-4 right-3 flex items-end gap-1.5 sm:bottom-8 sm:right-6 sm:gap-3 md:bottom-10 md:right-10">
          <Photo code="7801930018829" alt="Queso mantecoso Frutillar" className="relative h-20 w-16 -rotate-6 group-hover:-rotate-3 sm:h-40 sm:w-32 md:h-44" />
          <Photo code="7809611719188" alt="Salmón Aqua" className="relative z-10 mb-5 h-24 w-[72px] group-hover:-translate-y-2 sm:mb-8 sm:h-48 sm:w-36 md:h-52" />
          <Photo code="7802920009070" alt="Yoghurt Colun" className="relative h-[72px] w-14 rotate-6 group-hover:rotate-3 sm:h-36 sm:w-28 md:h-40" />
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-copihue px-3 py-1.5 text-center text-[11px] font-bold leading-tight text-white shadow-lg md:right-8 md:top-8 md:px-4 md:py-2 md:text-sm">
          hasta<br />
          <span className="text-lg md:text-2xl">-25%</span>
        </span>
      </Link>

      {/* Cuadrado superior */}
      <Link
        href="/kits/completada"
        className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-2xl bg-[#3b2414] p-4 sm:aspect-square md:rounded-3xl md:p-7 text-[#f6d28b] transition hover:shadow-xl md:aspect-auto"
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f2a93b] md:text-xs md:tracking-[0.25em]">Kit listo · para 10</p>
        <p className="mt-1.5 text-lg font-black leading-none md:mt-2 md:text-3xl">Kit Completada</p>
        <p className="mt-1.5 text-xl font-black leading-none text-white md:mt-2 md:text-4xl">{kitPrice("completada")}</p>
        <Cta className="relative z-10 mt-3 bg-[#f2a93b] text-[#3b2414] md:mt-auto">Ver el kit</Cta>
        <p className="absolute inset-x-0 bottom-0 z-20 bg-[#2a190d]/90 px-3 py-1.5 text-[8px] font-semibold uppercase leading-tight tracking-wide text-[#f6d28b]/85 md:relative md:inset-auto md:z-10 md:mt-3 md:max-w-[55%] md:bg-transparent md:p-0 md:text-[10px] md:leading-snug md:text-[#f6d28b]/70">
          Advertencia: el consumo nocivo de alcohol daña tu salud
        </p>
        <Photo code="7803403004018" alt="Pan de completo Ideal" className="absolute bottom-8 right-12 h-16 w-16 -rotate-6 group-hover:-rotate-3 md:-bottom-6 md:right-28 md:h-28 md:w-28" />
        <Photo code="7802100020130" alt="Cerveza Escudo" className="absolute bottom-6 right-2 h-24 w-16 rotate-6 group-hover:rotate-3 md:-bottom-6 md:right-5 md:h-40 md:w-28" />
      </Link>

      {/* Cuadrado inferior */}
      <Link
        href="/kits/once"
        className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-2xl bg-sol p-4 sm:aspect-square md:rounded-3xl md:p-7 text-tinta transition hover:shadow-xl md:aspect-auto"
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-bosque md:text-xs md:tracking-[0.25em]">Kit listo · para 6</p>
        <p className="mt-1.5 text-lg font-black leading-none md:mt-2 md:text-3xl">Kit Once</p>
        <p className="mt-1.5 text-2xl font-black leading-none text-copihue md:mt-2 md:text-4xl">{kitPrice("once")}</p>
        <p className="mt-1 hidden max-w-[50%] text-sm leading-tight text-tinta/70 md:block">pan, mantequilla, jamón, queso y té</p>
        <Cta className="relative z-10 mt-3 bg-bosque text-crema md:mt-auto">Ver el kit</Cta>
        <Photo code="7803403003271" alt="Pan de molde Ideal" className="absolute -bottom-6 right-14 h-20 w-14 -rotate-6 group-hover:-rotate-3 md:-bottom-8 md:right-28 md:h-36 md:w-24" />
        <Photo code="7802900121013" alt="Mantequilla Soprole" className="absolute bottom-2 right-2 h-14 w-16 rotate-6 group-hover:rotate-3 md:bottom-3 md:right-3 md:h-24 md:w-28" />
      </Link>
    </section>
  );
}

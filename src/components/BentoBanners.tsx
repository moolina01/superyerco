import Image from "next/image";
import Link from "next/link";

function Photo({ code, alt, className = "" }: { code: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-lg ring-4 ring-white/70 transition duration-500 ${className}`}>
      <Image src={`/productos/${code}.jpg`} alt={alt} fill sizes="240px" className="object-cover" />
    </div>
  );
}

const Cta = ({ children, className }: { children: React.ReactNode; className: string }) => (
  <span className={`mt-auto w-fit rounded-full px-5 py-2.5 text-sm font-bold transition group-hover:scale-105 ${className}`}>{children} →</span>
);

export function BentoBanners() {
  return (
    <section className="mt-10 grid gap-4 md:grid-cols-3 md:grid-rows-2">
      {/* Rectángulo grande */}
      <Link
        href="/categoria/lacteos"
        className="group relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl bg-bosque p-8 text-crema transition hover:shadow-xl md:col-span-2 md:row-span-2 md:min-h-[560px] md:p-10"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8fd19e]">Semana del Sur</p>
        <p className="mt-3 max-w-md font-display text-5xl font-bold leading-[0.95] md:text-6xl">
          Sabores del sur <span className="italic text-[#f4b6b6]">para tu mesa</span>
        </p>
        <p className="mt-4 max-w-[300px] text-crema/80">Quesos de Frutillar, lácteos Colun de La Unión y salmón del seno de Reloncaví.</p>
        <Cta className="relative z-10 bg-crema text-bosque">Ver productos del sur</Cta>

        <div className="pointer-events-none absolute bottom-8 right-6 hidden items-end gap-3 sm:flex md:bottom-10 md:right-10">
          <Photo code="7801930018829" alt="Queso mantecoso Frutillar" className="relative h-40 w-32 -rotate-6 group-hover:-rotate-3 md:h-44 md:w-32" />
          <Photo code="7809611719188" alt="Salmón Aqua" className="relative z-10 mb-8 h-48 w-36 group-hover:-translate-y-2 md:h-52 md:w-36" />
          <Photo code="7802920009070" alt="Yoghurt Colun" className="relative h-36 w-28 rotate-6 group-hover:rotate-3 md:h-40 md:w-28" />
        </div>
        <span className="absolute right-8 top-8 hidden rounded-full bg-copihue px-4 py-2 text-center text-sm font-bold leading-tight text-white shadow-lg md:block">
          hasta<br />
          <span className="text-2xl">-25%</span>
        </span>
      </Link>

      {/* Cuadrado superior */}
      <Link
        href="/categoria/bebidas"
        className="group relative flex aspect-square flex-col overflow-hidden rounded-3xl bg-[#3b2414] p-7 text-[#f6d28b] transition hover:shadow-xl md:aspect-auto"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f2a93b]">Hecha en Valdivia</p>
        <p className="mt-2 text-3xl font-black leading-none">Cervezas del sur</p>
        <p className="mt-2 text-4xl font-black leading-none text-white">
          2 x $4.290
        </p>
        <Cta className="relative z-10 bg-[#f2a93b] text-[#3b2414]">Ver cervezas</Cta>
        <p className="relative z-10 mt-3 max-w-[55%] text-[10px] font-semibold uppercase leading-snug tracking-wide text-[#f6d28b]/70">
          Advertencia: el consumo nocivo de alcohol daña tu salud
        </p>
        <Photo code="7802107000869" alt="Cerveza Kunstmann Torobayo" className="absolute -bottom-6 right-5 h-40 w-28 rotate-6 group-hover:rotate-3" />
      </Link>

      {/* Cuadrado inferior */}
      <Link
        href="/categoria/panaderia"
        className="group relative flex aspect-square flex-col overflow-hidden rounded-3xl bg-[#f6e58d] p-7 text-tinta transition hover:shadow-xl md:aspect-auto"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bosque">Para la once</p>
        <p className="mt-2 text-3xl font-black leading-none">Arma tu once</p>
        <p className="mt-2 text-4xl font-black leading-none text-copihue">-20%</p>
        <p className="mt-1 max-w-[50%] text-sm text-tinta/70">en pan, mantequilla y té</p>
        <Cta className="relative z-10 bg-bosque text-crema">Ver panadería</Cta>
        <Photo code="7803403003271" alt="Pan de molde Ideal" className="absolute -bottom-8 right-28 h-36 w-24 -rotate-6 group-hover:-rotate-3" />
        <Photo code="7802900121013" alt="Mantequilla Soprole" className="absolute bottom-3 right-3 h-24 w-28 rotate-6 group-hover:rotate-3" />
      </Link>
    </section>
  );
}

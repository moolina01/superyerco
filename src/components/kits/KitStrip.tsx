import Link from "next/link";
import { formatCLP } from "@/lib/data";
import { kitLines, kitTotals, kits } from "@/lib/kits";
import { KitCover, NetworkIcon } from "./KitCover";
import { QuickAddKit } from "./QuickAddKit";

/** Sección compacta de la home: los kits que se mueven en redes, agregables de un clic. */
export function KitStrip() {
  return (
    <section data-note="kits" className="mt-10 lg:mt-14">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-tinta lg:text-3xl">Kits listos</h2>
          <p className="mt-1 text-sm text-tinta/60 lg:text-base">Lo que ves en nuestras redes, al carro de un clic.</p>
        </div>
        <Link
          href="/kits"
          aria-label="Ver más: Kits listos"
          className="group mt-1 flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-bosque underline underline-offset-4 hover:text-copihue lg:mt-1.5 lg:text-lg"
        >
          Ver más
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 6l6 6-6 6" />
          </svg>
        </Link>
      </div>

      <div className="no-scrollbar -mx-4 mt-4 flex snap-x gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
        {kits.map((k) => {
          const { total, savings } = kitTotals(kitLines(k));
          return (
            <article
              key={k.slug}
              className="group relative flex w-[85%] shrink-0 snap-start items-center gap-3 rounded-2xl sm:gap-4 bg-white p-3 ring-1 ring-linea transition hover:shadow-lg sm:w-[60%] lg:w-auto"
            >
              <KitCover kit={k} className="aspect-square w-24 shrink-0 rounded-xl [&>span]:hidden sm:w-28 lg:w-32" />
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="flex items-center gap-1 text-[11px] font-semibold text-tinta/50">
                  <NetworkIcon network={k.social.network} className="h-3 w-3" />
                  Visto en {k.social.network}
                </p>
                <Link href={`/kits/${k.slug}`} className="mt-0.5 font-display text-xl font-extrabold leading-tight text-tinta after:absolute after:inset-0 after:rounded-2xl">
                  {k.name}
                </Link>
                <p className="text-xs text-tinta/60">{k.serves ? `Para ${k.serves} personas` : `${k.items.length} productos por caja`}</p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-x-2 gap-y-2">
                  <span>
                    <span className="block text-lg font-bold leading-none text-tinta">{formatCLP(total)}</span>
                    {savings > 0 && <span className="text-[11px] font-semibold text-bosque">Ahorras {formatCLP(savings)}</span>}
                  </span>
                  <QuickAddKit slug={k.slug} className="relative z-10 shrink-0" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

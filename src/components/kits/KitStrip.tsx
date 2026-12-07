import Link from "next/link";
import { formatCLP } from "@/lib/data";
import { kitLines, kitTotals, kits } from "@/lib/kits";
import { KitCover, NetworkIcon } from "./KitCover";
import { QuickAddKit } from "./QuickAddKit";

/** Sección compacta de la home: los kits que se mueven en redes, agregables de un clic. */
export function KitStrip() {
  return (
    <section className="mt-10 lg:mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-tinta lg:text-3xl">Kits listos</h2>
          <p className="mt-1 text-sm text-tinta/60 lg:text-base">Lo que ves en nuestras redes, al carro de un clic.</p>
        </div>
        <Link href="/kits" className="shrink-0 text-sm font-semibold text-bosque underline underline-offset-2 hover:text-bosque-dark">
          Ver todos
        </Link>
      </div>

      <div className="no-scrollbar -mx-4 mt-4 flex snap-x gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
        {kits.map((k) => {
          const { total, savings } = kitTotals(kitLines(k));
          return (
            <article
              key={k.slug}
              className="group relative flex w-[85%] shrink-0 snap-start items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-linea transition hover:shadow-lg sm:w-[60%] lg:w-auto"
            >
              <KitCover kit={k} className="aspect-square w-28 shrink-0 rounded-xl [&>span]:hidden lg:w-32" />
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="flex items-center gap-1 text-[11px] font-semibold text-tinta/50">
                  <NetworkIcon network={k.social.network} className="h-3 w-3" />
                  Visto en {k.social.network}
                </p>
                <Link href={`/kits/${k.slug}`} className="mt-0.5 font-display text-xl font-extrabold leading-tight text-tinta after:absolute after:inset-0 after:rounded-2xl">
                  {k.name}
                </Link>
                <p className="text-xs text-tinta/60">{k.serves ? `Para ${k.serves} personas` : `${k.items.length} productos por caja`}</p>
                <div className="mt-2 flex items-center justify-between gap-2">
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

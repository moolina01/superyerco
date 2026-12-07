import type { Metadata } from "next";
import Link from "next/link";
import { KitCover, NetworkIcon } from "@/components/kits/KitCover";
import { formatCLP } from "@/lib/data";
import { kitLines, kitTotals, kits } from "@/lib/kits";

export const metadata: Metadata = {
  title: "Kits listos | Yerko Mayorista",
  description: "Kits armados con lo que mostramos en redes: agrégalos al carro de un clic, con precio mayorista.",
};

export default function KitsPage() {
  return (
    <div className="shell pb-16 pt-8">
      <h1 className="font-display text-4xl font-extrabold text-tinta lg:text-5xl">Kits listos</h1>
      <p className="mt-2 max-w-xl text-tinta/70">Lo que ves en nuestras redes, armado y listo para agregar al carro de un clic. Todo con precio mayorista.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {kits.map((k) => {
          const { total, savings } = kitTotals(kitLines(k));
          return (
            <Link key={k.slug} href={`/kits/${k.slug}`} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-linea transition hover:shadow-xl">
              <KitCover kit={k} className="aspect-[4/3] transition duration-500 group-hover:scale-[1.02]" />
              <div className="p-5">
                <h2 className="font-display text-2xl font-extrabold text-tinta">{k.name}</h2>
                <p className="mt-1 text-sm text-tinta/70">{k.tagline}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-tinta/55">
                  <NetworkIcon network={k.social.network} className="h-3.5 w-3.5" />“{k.social.caption}”
                </p>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-tinta/55">{k.serves ? `Para ${k.serves} personas · ` : ""}{k.items.length} productos</p>
                    <p className="text-2xl font-bold text-tinta">{formatCLP(total)}</p>
                    {savings > 0 && <p className="text-xs font-semibold text-bosque">Ahorras {formatCLP(savings)}</p>}
                  </div>
                  <span className="rounded-full bg-copihue px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-copihue-dark">Ver kit →</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageSkeleton } from "@/components/PageSkeleton";
import { KitBuilder } from "@/components/kits/KitBuilder";
import { KitCover, NetworkIcon } from "@/components/kits/KitCover";
import { formatCLP } from "@/lib/data";
import { getKit, kitLines, kitTotals, kits } from "@/lib/kits";

export function generateStaticParams() {
  return kits.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: PageProps<"/kits/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const kit = getKit(slug);
  if (!kit) return {};
  const { total } = kitTotals(kitLines(kit));
  return {
    title: `${kit.name} | Yerko Mayorista`,
    description: `${kit.tagline}. Desde ${formatCLP(total)}, todo al carro de un clic.`,
  };
}

export default function KitPage({ params }: PageProps<"/kits/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <KitContent params={params} />
    </Suspense>
  );
}

async function KitContent({ params }: { params: PageProps<"/kits/[slug]">["params"] }) {
  const { slug } = await params;
  const kit = getKit(slug);
  if (!kit) notFound();
  const others = kits.filter((k) => k.slug !== kit.slug);

  return (
    <div className="shell pb-16 pt-6">
      <nav className="flex flex-wrap items-center gap-x-2 text-sm sm:gap-x-3 text-tinta/70" aria-label="Ruta de navegación">
        <Link href="/" className="underline underline-offset-2 hover:text-bosque">Inicio</Link>
        <span>/</span>
        <Link href="/kits" className="underline underline-offset-2 hover:text-bosque">Kits</Link>
        <span>/</span>
        <span className="text-tinta">{kit.name}</span>
      </nav>

      {/* minmax(0,1fr): sin esto, el texto truncado de la tarjeta social estira la columna más allá de la pantalla */}
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-8 sm:mt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
        <div className="min-w-0 lg:sticky lg:top-40 lg:self-start">
          <KitCover kit={kit} large className="aspect-[4/5] rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]" />
          <a
            href={kit.social.url}
            className="mt-3 flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-linea transition hover:ring-tinta/20"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tinta text-white">
              <NetworkIcon network={kit.social.network} className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-tinta">“{kit.social.caption}”</span>
              <span className="block text-xs text-tinta/55">Mira el video en {kit.social.network}</span>
            </span>
            <span className="text-tinta/40">→</span>
          </a>
        </div>
        <KitBuilder kit={kit} />
      </div>

      {others.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-tinta">Otros kits</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {others.map((k) => (
              <Link key={k.slug} href={`/kits/${k.slug}`} className="group flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-linea transition hover:shadow-lg">
                <KitCover kit={k} className="aspect-square w-24 shrink-0 rounded-xl [&>span]:hidden" />
                <span className="min-w-0">
                  <span className="block font-display text-xl font-extrabold text-tinta">{k.name}</span>
                  <span className="block text-sm text-tinta/60">{k.tagline}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

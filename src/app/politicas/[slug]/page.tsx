import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPANY, UPDATED, getPolicy, policies } from "@/lib/policies";
import { whatsappUrl } from "@/lib/contact";

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/politicas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPolicy(slug);
  return p ? { title: `${p.title} | Yerko Mayorista`, description: p.summary.join(" ") } : {};
}

const Check = () => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export default async function PolicyPage({ params }: PageProps<"/politicas/[slug]">) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <div className="shell py-8 lg:py-10">
      <nav className="text-sm text-tinta/60" aria-label="Ruta">
        <Link href="/" className="hover:text-bosque hover:underline">Inicio</Link>
        <span className="mx-2">/</span>
        <span>Políticas</span>
        <span className="mx-2">/</span>
        <span className="text-tinta">{policy.title}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        {/* Índice de políticas */}
        <aside className="lg:sticky lg:top-52 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-tinta/50">Políticas</p>
          <ul className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {policies.map((p) => {
              const active = p.slug === policy.slug;
              return (
                <li key={p.slug} className="shrink-0">
                  <Link
                    href={`/politicas/${p.slug}`}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-xl px-4 py-2.5 text-sm transition ${
                      active ? "bg-bosque font-semibold text-white" : "bg-white text-tinta/75 ring-1 ring-linea hover:text-bosque lg:bg-transparent lg:ring-0 lg:hover:bg-musgo"
                    }`}
                  >
                    {p.title}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 hidden rounded-2xl bg-bosque-dark p-5 text-crema lg:block">
            <p className="font-display text-lg font-extrabold text-white">¿Tienes dudas?</p>
            <p className="mt-1 text-sm text-crema/75">Te respondemos por WhatsApp de lunes a sábado, de 9:00 a 20:00.</p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-4 block rounded-full bg-sol py-2.5 text-center text-sm font-bold text-tinta transition hover:brightness-105">
              Escríbenos
            </a>
          </div>
        </aside>

        {/* Contenido */}
        <article data-note="politicas" className="min-w-0 max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold leading-tight text-tinta lg:text-5xl">{policy.title}</h1>
          <p className="mt-2 text-sm text-tinta/55">Última actualización: {UPDATED}</p>

          <div className="mt-6 rounded-2xl bg-musgo p-5 ring-1 ring-bosque/10 md:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-bosque">En resumen</p>
            <ul className="mt-3 grid gap-2.5 md:grid-cols-2">
              {policy.summary.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-[15px] leading-snug text-tinta">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bosque text-white">
                    <Check />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contenido de la política */}
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Secciones">
            {policy.sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-tinta/70 ring-1 ring-linea transition hover:text-bosque hover:ring-bosque/40">
                {i + 1}. {s.title}
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-9">
            {policy.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-52">
                <h2 className="flex items-baseline gap-3 text-xl font-bold text-tinta md:text-2xl">
                  <span className="font-display text-base font-extrabold text-copihue">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-tinta/80 md:text-base">
                  {s.blocks.map((b, j) =>
                    b.list ? (
                      <ul key={j} className="space-y-2 pl-1">
                        {b.list.map((li) => (
                          <li key={li} className="flex gap-3">
                            <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-copihue" />
                            <span>{li}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j}>{b.p}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-white p-5 text-sm text-tinta/70 ring-1 ring-linea">
            <p className="font-semibold text-tinta">{COMPANY.name}</p>
            <p>RUT {COMPANY.rut} · {COMPANY.address}</p>
            <p>
              {COMPANY.email} · {COMPANY.phone}
            </p>
          </div>
          <p className="mt-4 text-xs text-tinta/40">Texto modelo de la maqueta: debe ser revisado por un abogado y completado con los datos reales de la empresa antes de publicar.</p>
        </article>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { SOCIAL } from "@/lib/contact";
import { instagramPost, seenOnInstagram } from "@/lib/social";
import { InstagramIcon } from "./InstagramBadge";
import { NetworkIcon } from "./kits/KitCover";

const FacebookIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" />
  </svg>
);

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * Franja "Síguenos" antes del footer: redes y un adelanto de los últimos posts. En Shopify es una sección del tema (los posts se pueden poner a mano
 * o con una app de feed de Instagram).
 */
export function SocialBand() {
  const posts = seenOnInstagram.filter((p) => p.image).slice(0, 4);

  return (
    <section className="shell mt-16 lg:mt-20" aria-labelledby="siguenos">
      <div className="grid gap-6 overflow-hidden rounded-3xl bg-white p-5 ring-1 ring-linea sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
        {/* Texto + redes */}
        <div>
          <h2 id="siguenos" className="font-display text-3xl font-extrabold leading-none text-tinta">
            Síguenos <span className="text-copihue">{SOCIAL.handle}</span>
          </h2>
          <p className="mt-2 text-tinta/65">Recetas, kits y ofertas de la semana antes que nadie.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={SOCIAL.instagram} {...external} className="flex items-center gap-2 rounded-full bg-[#fdf2f6] py-1.5 pl-1.5 pr-4 text-sm font-semibold text-tinta ring-1 ring-[#e1306c]/20 transition hover:ring-[#e1306c]/60">
              <InstagramIcon className="h-7 w-7" /> Instagram
            </a>
            <a href={SOCIAL.tiktok} {...external} className="flex items-center gap-2 rounded-full bg-tinta py-1.5 pl-2 pr-4 text-sm font-semibold text-white transition hover:bg-black">
              <span className="grid h-6 w-6 place-items-center">
                <NetworkIcon network="TikTok" className="h-5 w-5" />
              </span>
              TikTok
            </a>
            <a href={SOCIAL.facebook} {...external} className="flex items-center gap-2 rounded-full bg-[#1877f2] py-1.5 pl-2 pr-4 text-sm font-semibold text-white transition hover:brightness-95">
              <span className="grid h-6 w-6 place-items-center">
                <FacebookIcon />
              </span>
              Facebook
            </a>
          </div>
        </div>

        {/* Adelanto de posts (escritorio) */}
        <div className="hidden grid-cols-4 gap-2 lg:grid">
          {posts.map((p) => (
            <Link
              key={p.id}
              href={`/producto/${p.id}`}
              title={instagramPost(p.id)?.caption}
              className="group relative block h-24 w-24 overflow-hidden rounded-xl bg-white ring-1 ring-linea xl:h-28 xl:w-28"
            >
              <Image src={p.image!} alt={p.name} fill sizes="112px" className="object-cover transition duration-300 group-hover:scale-110" />
              <span className="absolute right-1 top-1">
                <InstagramIcon className="h-5 w-5 drop-shadow" />
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

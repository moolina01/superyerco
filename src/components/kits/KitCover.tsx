import Image from "next/image";
import { kitLines, type Kit } from "@/lib/kits";

export function NetworkIcon({ network, className = "h-4 w-4" }: { network: Kit["social"]["network"]; className?: string }) {
  if (network === "TikTok")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
        <path d="M16.6 3c.3 2.3 1.6 3.7 3.9 3.9v2.6a6.8 6.8 0 01-3.8-1.2v5.6c0 3.6-2.6 6.1-6 6.1a5.9 5.9 0 01-6-6c0-3.6 3-6.2 6.6-5.8v2.8c-1.8-.4-3.7.8-3.7 3a3 3 0 003.1 3.1c1.7 0 3-1.2 3-3.4V3h2.9z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Portada del kit: collage de sus productos sobre el color del kit.
 * En Shopify sería la imagen de portada subida para el kit (o el thumbnail del reel).
 */
export function KitCover({ kit, className = "", large = false }: { kit: Kit; className?: string; large?: boolean }) {
  const photos = kitLines(kit)
    .filter((l) => l.product.image)
    .slice(0, 4);
  const rot = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6"];
  const pos = large
    ? ["left-[6%] top-[22%] w-[42%]", "right-[6%] top-[14%] w-[40%]", "left-[14%] bottom-[6%] w-[38%]", "right-[10%] bottom-[10%] w-[40%]"]
    : ["left-[5%] top-[26%] w-[44%]", "right-[5%] top-[18%] w-[42%]", "left-[12%] bottom-[5%] w-[40%]", "right-[8%] bottom-[8%] w-[42%]"];

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: kit.theme.bg }}>
      {photos.map((l, i) => (
        <div key={l.product.id} className={`absolute aspect-square overflow-hidden rounded-2xl bg-white shadow-xl ring-4 ring-white/60 ${pos[i]} ${rot[i]}`}>
          <Image src={l.product.image!} alt={l.product.name} fill sizes={large ? "300px" : "180px"} className="object-cover" />
        </div>
      ))}
      <span
        className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur"
      >
        <NetworkIcon network={kit.social.network} className="h-3.5 w-3.5" />
        Visto en {kit.social.network}
      </span>
    </div>
  );
}

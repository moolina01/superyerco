import { ImageResponse } from "next/og";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { FREE_SHIPPING_FROM, formatCLP, getProduct, wholesale } from "@/lib/data";

/**
 * Tarjeta que aparece al compartir un producto por WhatsApp, Instagram, Facebook, etc.
 * Se genera sola desde el catálogo: foto, precio, oferta y precio mayorista.
 */
export const alt = "Producto en Yerko Mayorista";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const root = process.cwd();
const font = (file: string) => readFile(join(root, "src/assets/fonts", file));
const fontsP = Promise.all([font("Baloo2-ExtraBold.ttf"), font("DMSans-Medium.ttf"), font("DMSans-Bold.ttf")]);
const logoP = readFile(join(root, "public/marca/yerko-logo.png")).then((b) => `data:image/png;base64,${b.toString("base64")}`);

const C = {
  bosque: "#0b5d27",
  bosqueDark: "#07401b",
  sol: "#ffc21a",
  oferta: "#e3121b",
  tinta: "#16231a",
  crema: "#fff9ee",
};

/** WhatsApp suele omitir vistas previas pesadas (~300 KB): pasamos el PNG a JPEG liviano. */
async function toJpeg(res: ImageResponse) {
  const jpeg = await sharp(Buffer.from(await res.arrayBuffer())).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}

async function photo(path?: string) {
  if (!path) return null;
  try {
    const b = await readFile(join(root, "public", path.split("?")[0]));
    return `data:image/jpeg;base64,${b.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  const [[baloo, dmMedium, dmBold], logo] = await Promise.all([fontsP, logoP]);
  const fonts = [
    { name: "Baloo", data: baloo, weight: 800 as const, style: "normal" as const },
    { name: "DM Sans", data: dmMedium, weight: 500 as const, style: "normal" as const },
    { name: "DM Sans", data: dmBold, weight: 700 as const, style: "normal" as const },
  ];

  // Producto inexistente: tarjeta genérica de la marca
  if (!product) {
    return toJpeg(new ImageResponse(
      (
        <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", gap: 40, background: C.bosqueDark, fontFamily: "Baloo", color: "white" }}>
          <img alt="" src={logo} width={220} height={220} style={{ borderRadius: 999, border: `8px solid #ffb000` }} />
          <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 0.95 }}>
            <span>Yerko</span>
            <span style={{ color: C.sol }}>Mayorista</span>
          </div>
        </div>
      ),
      { ...size, fonts },
    ));
  }

  const img = await photo(product.image);
  const w = wholesale(product);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const name = `${product.name} ${product.unit}`;

  return toJpeg(new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: C.bosqueDark, fontFamily: "DM Sans" }}>
        {/* Foto */}
        <div style={{ display: "flex", position: "relative", width: 560, height: "100%", padding: 36 }}>
          <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "white", borderRadius: 36, padding: 36 }}>
            {img ? (
              <img alt="" src={img} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            ) : (
              <img alt="" src={logo} width={300} height={300} style={{ borderRadius: 999 }} />
            )}
          </div>
          {discount > 0 && (
            <div style={{ display: "flex", position: "absolute", top: 60, right: 60, background: C.oferta, color: "white", fontFamily: "Baloo", fontSize: 52, lineHeight: 1, padding: "14px 22px 6px", borderRadius: 20, transform: "rotate(6deg)" }}>
              -{discount}%
            </div>
          )}
        </div>

        {/* Información */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "44px 56px 40px 20px", color: "white" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img alt="" src={logo} width={72} height={72} style={{ borderRadius: 999, border: "4px solid #ffb000" }} />
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Baloo", fontSize: 34, lineHeight: 0.9 }}>
              <span style={{ color: C.sol }}>YERKO</span>
              <span style={{ fontFamily: "DM Sans", fontWeight: 700, fontSize: 15, letterSpacing: 5, marginTop: 6 }}>MAYORISTA</span>
            </div>
          </div>

          <div style={{ display: "flex", marginTop: 34, fontSize: 26, color: "rgba(255,255,255,0.7)" }}>{product.brand}</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: name.length > 34 ? 42 : 50, fontWeight: 700, lineHeight: 1.1, maxHeight: 120, overflow: "hidden" }}>
            {name}
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 22 }}>
            <span style={{ fontFamily: "Baloo", fontSize: 92, lineHeight: 1, color: product.oldPrice ? "#ff5a5f" : C.sol }}>{formatCLP(product.price)}</span>
            {product.oldPrice && (
              <span style={{ fontSize: 34, color: "rgba(255,255,255,0.6)", textDecoration: "line-through" }}>{formatCLP(product.oldPrice)}</span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 18, alignSelf: "flex-start", background: C.sol, color: C.tinta, borderRadius: 18, padding: "12px 22px 12px 12px" }}>
            <span style={{ display: "flex", background: C.tinta, color: C.sol, fontFamily: "Baloo", fontSize: 34, lineHeight: 1, padding: "10px 14px 2px", borderRadius: 12 }}>
              x{w.qty}
            </span>
            <span style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>{formatCLP(w.price)} c/u</span>
            <span style={{ display: "flex", fontSize: 20, opacity: 0.75 }}>precio mayorista</span>
          </div>

          <div style={{ display: "flex", marginTop: "auto", fontSize: 22, color: "rgba(255,255,255,0.75)" }}>
            Despacho en menos de 3 horas · Gratis sobre {formatCLP(FREE_SHIPPING_FROM)}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  ));
}

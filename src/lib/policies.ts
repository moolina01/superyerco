import { branches, formatCLP, FREE_SHIPPING_FROM, SHIPPING_COST } from "@/lib/data";
import { CUTOFF_HOUR, OPEN_HOUR } from "@/lib/delivery";

/**
 * Políticas de la tienda (en Shopify: Configuración → Políticas, publicadas en /policies/...).
 * ⚠️ Texto modelo para la maqueta: debe revisarlo un abogado y completarse con los datos
 * reales de la empresa antes de publicar.
 */

export const COMPANY = {
  name: "Yerko Mayorista SpA",
  rut: "76.000.000-0",
  address: "Av. Los Carrera 0000, Concepción, Región del Biobío",
  email: "contacto@yerkomayorista.cl",
  phone: "+56 9 0000 0000",
};

export const UPDATED = "14 de diciembre de 2026";

type Block = { p?: string; list?: string[] };
export type Section = { id: string; title: string; blocks: Block[] };
export type Policy = { slug: string; title: string; short: string; summary: string[]; sections: Section[] };

const comunas = branches.join(", ");

export const policies: Policy[] = [
  {
    slug: "despacho-y-retiro",
    title: "Despacho y retiro",
    short: "Despacho",
    summary: [
      "Despacho en menos de 3 horas en el Gran Concepción.",
      `Pedidos de ${OPEN_HOUR}:00 a ${CUTOFF_HOUR}:00; después, llega al día siguiente antes de las 12:00.`,
      `Despacho gratis sobre ${formatCLP(FREE_SHIPPING_FROM)}; bajo ese monto cuesta ${formatCLP(SHIPPING_COST)}.`,
      "Retiro gratis en sucursal, listo en 2 horas.",
    ],
    sections: [
      {
        id: "cobertura",
        title: "Cobertura",
        blocks: [{ p: `Despachamos a domicilio en las comunas de ${comunas}. Al ingresar tu dirección en el pago te confirmamos si está dentro de la zona de despacho.` }],
      },
      {
        id: "plazos",
        title: "Plazos de entrega",
        blocks: [
          { p: "Nuestro compromiso es entregar tu pedido en menos de 3 horas desde que se confirma el pago." },
          {
            list: [
              `Pedidos confirmados entre las ${OPEN_HOUR}:00 y las ${CUTOFF_HOUR}:00: llegan el mismo día, en menos de 3 horas.`,
              `Pedidos confirmados después de las ${CUTOFF_HOUR}:00 o antes de las ${OPEN_HOUR}:00: salen en el primer turno y llegan antes de las 12:00.`,
              "Domingos y festivos el horario puede variar; lo verás informado al momento de pagar.",
            ],
          },
          { p: "En situaciones de fuerza mayor (cortes de ruta, emergencias o condiciones climáticas) podríamos reprogramar la entrega. En ese caso te avisaremos por WhatsApp y correo." },
        ],
      },
      {
        id: "costos",
        title: "Costo del despacho",
        blocks: [
          {
            list: [
              `Compras sobre ${formatCLP(FREE_SHIPPING_FROM)}: despacho gratis.`,
              `Compras bajo ${formatCLP(FREE_SHIPPING_FROM)}: ${formatCLP(SHIPPING_COST)}.`,
              "Los cupones de despacho gratis se aplican sobre este costo.",
            ],
          },
        ],
      },
      {
        id: "recepcion",
        title: "Recepción del pedido",
        blocks: [
          { p: "Una persona mayor de edad debe recibir el pedido en la dirección indicada. Te recomendamos revisarlo al recibirlo, especialmente los productos refrigerados y congelados." },
          { p: "Si no hay nadie para recibir, el repartidor te contactará. De no ser posible la entrega, el pedido vuelve a la sucursal y coordinaremos un nuevo despacho." },
          { p: "Los productos con alcohol solo se entregan a mayores de 18 años que presenten su cédula de identidad, según la Ley N° 19.925." },
        ],
      },
      {
        id: "seguimiento",
        title: "Seguimiento",
        blocks: [{ p: "Te avisamos por WhatsApp y correo cuando tu pedido se confirma, cuando se está preparando y cuando sale a despacho. También puedes seguirlo en vivo desde la página de seguimiento." }],
      },
      {
        id: "retiro",
        title: "Retiro en sucursal",
        blocks: [
          { p: "El retiro en tienda es gratis en todas nuestras sucursales. Tu pedido normalmente está listo en 2 horas; te avisaremos cuando puedas pasar a buscarlo." },
          { p: "Para retirar, presenta tu número de pedido y la cédula de identidad del titular de la compra o de la persona autorizada. Guardamos los pedidos hasta 48 horas; los productos refrigerados se mantienen en cadena de frío." },
        ],
      },
    ],
  },
  {
    slug: "cambios-y-devoluciones",
    title: "Cambios y devoluciones",
    short: "Devoluciones",
    summary: [
      "Garantía de frescura: si un producto fresco no te gustó, te lo cambiamos o devolvemos el dinero.",
      "Avísanos dentro de 24 horas desde la entrega, con una foto del producto.",
      "Productos con falla: garantía legal de 6 meses.",
      "Devolvemos el dinero al mismo medio de pago.",
    ],
    sections: [
      {
        id: "frescura",
        title: "Garantía de frescura",
        blocks: [
          { p: "Elegimos tus productos frescos (carnes, pescados, lácteos, panadería, frutas y verduras) revisando su calidad y fecha de vencimiento. Si alguno no llega en las condiciones que esperas, te lo cambiamos o te devolvemos su valor." },
          { p: "Para hacer válida la garantía, escríbenos dentro de las 24 horas siguientes a la entrega con tu número de pedido y una foto del producto." },
        ],
      },
      {
        id: "pedido-incompleto",
        title: "Productos faltantes o equivocados",
        blocks: [{ p: "Si recibiste un producto distinto al que pediste o falta un producto pagado, avísanos dentro de 24 horas. Te enviamos el producto correcto sin costo o te devolvemos su valor." }],
      },
      {
        id: "garantia-legal",
        title: "Garantía legal",
        blocks: [
          { p: "Conforme a la Ley N° 19.496 sobre Protección de los Derechos de los Consumidores, si un producto presenta fallas o defectos puedes elegir entre su cambio, reparación o la devolución del dinero, dentro de los 6 meses siguientes a su recepción." },
        ],
      },
      {
        id: "retracto",
        title: "Derecho a retracto",
        blocks: [
          { p: "En las compras realizadas a distancia puedes ejercer tu derecho a retracto dentro de 10 días desde la recepción del producto, según el artículo 3 bis de la Ley N° 19.496." },
          { p: "El producto debe devolverse sin uso, en su envase original y con sus sellos intactos. Por su naturaleza, no aplica a productos perecibles o de consumo inmediato ni a productos cuyo envase haya sido abierto." },
        ],
      },
      {
        id: "como",
        title: "Cómo solicitar un cambio o devolución",
        blocks: [
          {
            list: [
              "Escríbenos por WhatsApp o a nuestro correo con tu número de pedido.",
              "Cuéntanos qué producto y el motivo; si aplica, adjunta una foto.",
              "Coordinamos el retiro en tu domicilio o la devolución en cualquier sucursal.",
            ],
          },
        ],
      },
      {
        id: "reembolsos",
        title: "Reembolsos",
        blocks: [{ p: "Devolvemos el dinero al mismo medio de pago usado en la compra. El plazo en que se ve reflejado depende del emisor de tu tarjeta y de Mercado Pago, y normalmente es de 5 a 10 días hábiles." }],
      },
    ],
  },
  {
    slug: "terminos-y-condiciones",
    title: "Términos y condiciones",
    short: "Términos",
    summary: [
      "Vendemos solo en Chile, con precios en pesos chilenos que incluyen IVA.",
      "Pagas de forma segura con Mercado Pago; nunca vemos los datos de tu tarjeta.",
      "Las ofertas valen hasta la fecha indicada o hasta agotar stock.",
      "Emitimos boleta o factura electrónica.",
    ],
    sections: [
      {
        id: "empresa",
        title: "Quiénes somos",
        blocks: [{ p: `Este sitio es operado por ${COMPANY.name}, RUT ${COMPANY.rut}, con domicilio en ${COMPANY.address} (en adelante, “Yerko Mayorista”). Al comprar en el sitio aceptas estos términos.` }],
      },
      {
        id: "precios",
        title: "Precios y stock",
        blocks: [
          {
            list: [
              "Los precios están en pesos chilenos e incluyen IVA.",
              "El precio mayorista se aplica automáticamente al llevar la cantidad indicada en cada producto.",
              "Los productos se venden sujetos a disponibilidad de stock. Si un producto pagado no está disponible, te contactaremos para reemplazarlo o devolver su valor.",
              "Los productos por peso (por ejemplo, el filete de salmón) pueden variar levemente; cobramos el peso real y devolvemos la diferencia si corresponde.",
            ],
          },
        ],
      },
      {
        id: "pago",
        title: "Medios de pago y compra segura",
        blocks: [
          { p: "Los pagos se procesan con Mercado Pago, que acepta tarjetas de crédito, débito y prepago, además del saldo de tu cuenta Mercado Pago. Las cuotas disponibles dependen de tu tarjeta." },
          { p: "Yerko Mayorista no almacena ni tiene acceso a los datos de tu tarjeta: se ingresan directamente en Mercado Pago, que cumple el estándar de seguridad PCI DSS. Todo el sitio funciona con conexión cifrada (HTTPS)." },
        ],
      },
      {
        id: "promociones",
        title: "Ofertas, cupones y Club Yerko",
        blocks: [
          {
            list: [
              "Las ofertas son válidas en las fechas indicadas o hasta agotar el stock informado.",
              "Las ofertas relámpago terminan a las 23:59 del día en que se publican.",
              "Los cupones tienen un monto mínimo de compra, se usan una vez por cliente y no son acumulables con otros cupones.",
              "Las bases de cada promoción están disponibles en la sección Bases de promociones.",
            ],
          },
        ],
      },
      {
        id: "documentos",
        title: "Boleta y factura",
        blocks: [{ p: "Emitimos boleta electrónica por defecto. Si necesitas factura, indica los datos de tu empresa al momento de pagar; la enviamos a tu correo." }],
      },
      {
        id: "alcohol",
        title: "Venta de alcohol",
        blocks: [{ p: "La venta de bebidas alcohólicas está prohibida a menores de 18 años (Ley N° 19.925). Al comprarlas declaras ser mayor de edad, y deberás acreditarlo al recibir o retirar tu pedido." }],
      },
      {
        id: "reclamos",
        title: "Consultas y reclamos",
        blocks: [{ p: `Puedes escribirnos a ${COMPANY.email} o por WhatsApp. Si no quedas conforme con nuestra respuesta, puedes acudir al Servicio Nacional del Consumidor (SERNAC).` }],
      },
    ],
  },
  {
    slug: "privacidad",
    title: "Política de privacidad",
    short: "Privacidad",
    summary: [
      "Usamos tus datos solo para procesar y entregar tus pedidos, y para atenderte.",
      "Solo te enviamos ofertas si lo aceptas, y puedes darte de baja cuando quieras.",
      "No vendemos tus datos a terceros.",
      "Puedes pedir acceder, corregir o eliminar tus datos.",
    ],
    sections: [
      {
        id: "responsable",
        title: "Responsable",
        blocks: [{ p: `${COMPANY.name}, RUT ${COMPANY.rut}, es responsable del tratamiento de tus datos personales, conforme a la Ley N° 19.628 sobre Protección de la Vida Privada y sus modificaciones.` }],
      },
      {
        id: "datos",
        title: "Qué datos recopilamos",
        blocks: [
          {
            list: [
              "Datos de contacto: nombre, correo, teléfono y dirección de despacho.",
              "Datos de compra: productos, montos, historial de pedidos y documentos tributarios.",
              "Datos de navegación: páginas visitadas y dispositivo, mediante cookies (ver Política de cookies).",
            ],
          },
          { p: "No recopilamos ni almacenamos los datos de tu tarjeta: los procesa directamente Mercado Pago." },
        ],
      },
      {
        id: "uso",
        title: "Para qué los usamos",
        blocks: [
          {
            list: [
              "Procesar, preparar, despachar y dar seguimiento a tus pedidos.",
              "Emitir boletas y facturas.",
              "Atender consultas, cambios y devoluciones.",
              "Enviarte ofertas y novedades, solo si lo aceptaste.",
              "Mejorar el sitio y prevenir fraudes.",
            ],
          },
        ],
      },
      {
        id: "terceros",
        title: "Con quién los compartimos",
        blocks: [{ p: "Solo con los proveedores necesarios para operar la tienda: la plataforma de comercio electrónico (Shopify), el procesador de pagos (Mercado Pago), el servicio de despacho y los servicios de correo y mensajería. No vendemos ni arrendamos tus datos." }],
      },
      {
        id: "derechos",
        title: "Tus derechos",
        blocks: [
          { p: `Puedes solicitar el acceso, la rectificación, la eliminación o la oposición al tratamiento de tus datos escribiendo a ${COMPANY.email}. Respondemos en un plazo máximo de 15 días hábiles.` },
          { p: "Para dejar de recibir comunicaciones comerciales, usa el enlace de baja incluido en cada correo." },
        ],
      },
      {
        id: "seguridad",
        title: "Seguridad y conservación",
        blocks: [{ p: "Protegemos tus datos con conexión cifrada y acceso restringido. Los conservamos mientras tengas una cuenta activa o durante el tiempo que exige la normativa tributaria." }],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Política de cookies",
    short: "Cookies",
    summary: [
      "Usamos cookies necesarias para que el carro y el pago funcionen.",
      "Las cookies de medición y publicidad son opcionales.",
      "Puedes cambiar tus preferencias cuando quieras.",
    ],
    sections: [
      {
        id: "que-son",
        title: "Qué son las cookies",
        blocks: [{ p: "Son pequeños archivos que el sitio guarda en tu navegador para recordar información, como los productos de tu carro o tu comuna de despacho." }],
      },
      {
        id: "tipos",
        title: "Qué cookies usamos",
        blocks: [
          {
            list: [
              "Necesarias: carro de compras, sesión, comuna de despacho y seguridad del pago. No se pueden desactivar.",
              "De medición: nos ayudan a entender cómo se usa el sitio para mejorarlo.",
              "De publicidad: permiten mostrarte ofertas relevantes en redes sociales. Solo se activan si las aceptas.",
            ],
          },
        ],
      },
      {
        id: "gestion",
        title: "Cómo gestionarlas",
        blocks: [{ p: "Puedes aceptar o rechazar las cookies opcionales desde el aviso de cookies del sitio, y también eliminarlas desde la configuración de tu navegador." }],
      },
    ],
  },
];

export function getPolicy(slug: string) {
  return policies.find((p) => p.slug === slug);
}

/** Enlace a la política según el texto del enlace del footer o del checkout. */
export const POLICY_LINKS: Record<string, string> = {
  "Despacho y retiro": "/politicas/despacho-y-retiro",
  Envío: "/politicas/despacho-y-retiro",
  "Cambios y devoluciones": "/politicas/cambios-y-devoluciones",
  "Política de reembolso": "/politicas/cambios-y-devoluciones",
  "Términos y condiciones": "/politicas/terminos-y-condiciones",
  "Términos del servicio": "/politicas/terminos-y-condiciones",
  "Política de privacidad": "/politicas/privacidad",
  Privacidad: "/politicas/privacidad",
  "Política de cookies": "/politicas/cookies",
  Cookies: "/politicas/cookies",
  "Seguimiento de pedido": "/seguimiento",
};

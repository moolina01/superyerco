/**
 * Notas del "modo propuesta": para qué le sirve al negocio cada sección de la maqueta.
 * Cada nota se ancla al elemento con el atributo data-note="<id>".
 * El orden de esta lista define la numeración en cada página.
 */
export type Note = { id: string; title: string; why: string; result: string; shopify: string };

export const NOTES: Note[] = [
  {
    id: "despacho",
    title: "Promesa de despacho en menos de 3 horas",
    why: "La rapidez es la principal razón para comprar el supermercado online. Repetirla en todas las páginas la convierte en la marca de la tienda.",
    result: "Diferencia a Yerko de las grandes cadenas y genera urgencia con la cuenta regresiva.",
    shopify: "Barra de anuncios del tema",
  },
  {
    id: "entrega",
    title: "Despacho o retiro, desde el primer momento",
    why: "Lo primero que necesita saber el cliente es si su pedido le llega a la casa o si puede retirarlo cerca.",
    result: "Menos carros abandonados al llegar al pago por sorpresas con el despacho.",
    shopify: "Zonas de envío y retiro en tienda",
  },
  {
    id: "buscador",
    title: "Buscador que entiende errores",
    why: "En el supermercado online gran parte de los clientes busca en vez de navegar. Si no encuentra el producto, no lo compra.",
    result: "Sugerencias mientras escribe y corrección de errores, como “mantequiya”.",
    shopify: "Búsqueda predictiva de Shopify",
  },
  {
    id: "megamenu",
    title: "Mega menú de categorías",
    why: "Con cientos de productos, el cliente necesita ver todo el surtido de un vistazo: categorías, subcategorías y destacados en un solo panel.",
    result: "Llega a cualquier producto en dos clics, ve más productos por visita y deja un espacio para destacar marcas o promociones.",
    shopify: "Menú de navegación con mega menú del tema",
  },
  {
    id: "menu-movil",
    title: "Menú móvil por niveles",
    why: "La mayoría de las compras online se hacen desde el celular. Un menú de dos niveles, con filas grandes, se usa cómodo con el pulgar.",
    result: "Navegación con una mano y sin perderse: categoría, luego subcategoría, con vuelta atrás en un toque.",
    shopify: "Menú del tema en panel lateral",
  },
  {
    id: "cuenta",
    title: "Cuenta de cliente con repetir pedido",
    why: "Las compras del supermercado se repiten casi iguales cada semana.",
    result: "La compra semanal se hace en un clic: fideliza y genera ventas recurrentes.",
    shopify: "Cuentas de cliente e historial de pedidos",
  },
  {
    id: "carro",
    title: "Carro con meta de despacho gratis",
    why: "Mostrar cuánto falta para el despacho gratis motiva a agregar más productos antes de pagar.",
    result: "Sube el ticket promedio, que es lo que hace rentable cada despacho.",
    shopify: "Barra de progreso en el tema",
  },
  {
    id: "repetir",
    title: "Último pedido en la portada",
    why: "Al iniciar sesión, lo primero que ve el cliente es su compra anterior, lista para repetir.",
    result: "Recompra en segundos y más pedidos por cliente al mes.",
    shopify: "Sección para clientes con sesión",
  },
  {
    id: "hero",
    title: "Banners principales",
    why: "El primer pantallazo comunica la propuesta de valor: precio mayorista y despacho rápido.",
    result: "Espacio para campañas de temporada y para marcas aliadas, que pueden pagar por aparecer.",
    shopify: "Presentación de diapositivas editable",
  },
  {
    id: "club",
    title: "Club Yerko",
    why: "Convertir visitantes en clientes registrados es la base de todo el marketing directo.",
    result: "Base de datos propia para correos, WhatsApp y ofertas personalizadas.",
    shopify: "App de fidelización",
  },
  {
    id: "categorias",
    title: "Categorías a un toque",
    why: "El cliente de supermercado compra por pasillos. Las categorías replican esa lógica.",
    result: "Navegación rápida, sobre todo desde el celular.",
    shopify: "Colecciones",
  },
  {
    id: "relampago",
    title: "Ofertas relámpago",
    why: "Una oferta que termina hoy le da al cliente una razón para entrar todos los días.",
    result: "Visitas diarias, urgencia de compra y rotación de productos con vencimiento cercano.",
    shopify: "Precios programados con app y cuenta regresiva en el tema",
  },
  {
    id: "ranking",
    title: "Lo más comprado de la semana",
    why: "Ver lo que compran otros clientes da confianza y ayuda a decidir.",
    result: "Más ventas en los productos de mayor rotación.",
    shopify: "Colección automática por ventas",
  },
  {
    id: "servicios",
    title: "Hogares y negocios",
    why: "Yerko vende tanto a familias como a almacenes, restoranes y empresas. Cada uno necesita su propio camino.",
    result: "Abre el canal de ventas a negocios, con volúmenes más altos.",
    shopify: "Secciones del tema y formulario de cotización",
  },
  {
    id: "kits",
    title: "Kits listos",
    why: "El cliente piensa en ocasiones (“el asado”, “la once”), no en productos sueltos.",
    result: "Varios productos en un clic: sube el ticket y conecta con el contenido de redes sociales.",
    shopify: "Bundles de Shopify",
  },
  {
    id: "completa",
    title: "Completa tu pedido",
    why: "Justo antes de pagar es el mejor momento para sugerir un producto más (venta cruzada).",
    result: "Sube el ticket promedio, destacando el producto que completa el despacho gratis.",
    shopify: "Recomendaciones complementarias de Shopify",
  },
  {
    id: "mayorista",
    title: "Precio mayorista por cantidad",
    why: "Es la identidad de Yerko: comprando más, se paga menos por unidad.",
    result: "Más unidades por pedido y diferenciación frente al supermercado tradicional.",
    shopify: "Descuentos por volumen",
  },
  {
    id: "promesa",
    title: "Hora de llegada en el producto",
    why: "Saber cuándo llega el pedido, justo al momento de decidir, elimina la última duda.",
    result: "Más clientes que agregan al carro desde la ficha.",
    shopify: "Bloque del tema con el horario de despacho",
  },
  {
    id: "seguimiento",
    title: "Seguimiento del pedido",
    why: "“¿Dónde está mi pedido?” es la consulta más frecuente en el servicio al cliente de un supermercado online.",
    result: "Menos llamadas y mensajes, y más confianza en la entrega.",
    shopify: "Página del tema conectada a la app de despacho",
  },
  {
    id: "historial",
    title: "Historial de pedidos",
    why: "Tener todas las compras anteriores a mano permite repetir cualquiera de ellas.",
    result: "Fidelización y ventas recurrentes.",
    shopify: "Cuentas de cliente",
  },
  {
    id: "politicas",
    title: "Políticas claras",
    why: "Reglas claras de despacho, cambios y privacidad son un requisito legal y generan confianza.",
    result: "Menos reclamos y cumplimiento de la Ley del Consumidor.",
    shopify: "Configuración → Políticas",
  },
  {
    id: "whatsapp",
    title: "WhatsApp siempre a mano",
    why: "En Chile, el cliente prefiere resolver sus dudas por WhatsApp antes que por correo o teléfono.",
    result: "Atención inmediata que evita perder ventas por una duda.",
    shopify: "Botón del tema o app de chat",
  },
];

export const NOTE_ORDER = NOTES.map((n) => n.id);

export function getNote(id: string) {
  return NOTES.find((n) => n.id === id);
}

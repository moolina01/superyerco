/** Promesa de despacho: llega en menos de 3 horas, pedidos de 9:00 a 18:00. */
export const DELIVERY_HOURS = 3;
export const OPEN_HOUR = 9;
export const CUTOFF_HOUR = 18;

export type DeliveryEta = {
  /** true si el pedido llega hoy */
  today: boolean;
  /** "hoy" o "mañana" */
  day: string;
  /** hora límite de llegada, ej. "17:45" */
  by: string;
  /** minutos que quedan para pedir y que llegue hoy (0 si ya pasó el corte) */
  minutesLeft: number;
};

const hhmm = (d: Date) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;

export function deliveryEta(now: Date): DeliveryEta {
  const h = now.getHours();
  const mins = h * 60 + now.getMinutes();

  // Antes de abrir o después del corte: sale con el primer turno (9:00 → llega antes de las 12:00)
  if (h < OPEN_HOUR || mins >= CUTOFF_HOUR * 60) {
    const first = new Date(now);
    first.setHours(OPEN_HOUR + DELIVERY_HOURS, 0, 0, 0);
    const today = h < OPEN_HOUR;
    return { today, day: today ? "hoy" : "mañana", by: hhmm(first), minutesLeft: 0 };
  }

  // Dentro del horario: ahora + 3 h, redondeado hacia arriba a 15 min
  const eta = new Date(now.getTime() + DELIVERY_HOURS * 3600_000);
  eta.setSeconds(0, 0);
  eta.setMinutes(Math.ceil(eta.getMinutes() / 15) * 15);
  return { today: true, day: "hoy", by: hhmm(eta), minutesLeft: CUTOFF_HOUR * 60 - mins };
}

/** "2 h 14 min", "45 min" */
export function formatLeft(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h} h${m ? ` ${m} min` : ""}` : `${m} min`;
}

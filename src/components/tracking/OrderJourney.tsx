"use client";

import { useEffect, useRef, useState } from "react";
import { StoreIcon, TruckIcon } from "../DeliveryIcons";
import { ClockIcon, useDeliveryEta } from "../FastDelivery";

/**
 * Demostración del recorrido de un pedido: compra → preparación → despacho → entregado.
 * Un mapa ilustrado muestra el camión avanzando por la ruta y una línea de pasos marca
 * el avance con sus horarios. Se reproduce solo cuando está en pantalla.
 */

type Step = { title: string; short: string; desc: string; icon: React.ReactNode };

const icon = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
);

const STEPS: Step[] = [
  {
    title: "Compra confirmada",
    short: "Compra",
    desc: "Recibimos tu pedido y tu pago. Te llega la confirmación por correo y WhatsApp.",
    icon: icon(<><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>),
  },
  {
    title: "Preparando tu pedido",
    short: "Preparación",
    desc: "Elegimos tus productos en la sucursal más cercana, revisando frescura y fechas de vencimiento.",
    icon: icon(<><path d="M4 9h16l-1.5 10.5a1.5 1.5 0 01-1.5 1.5H7a1.5 1.5 0 01-1.5-1.5z" /><path d="M8 9l3-5M16 9l-3-5M9 13v4M12 13v4M15 13v4" /></>),
  },
  {
    title: "Tu pedido va en camino",
    short: "Despacho",
    desc: "Salió de la sucursal. Sigue al repartidor en el mapa y recibe un aviso cuando esté llegando.",
    icon: icon(<><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="17.5" r="1.7" /><circle cx="17" cy="17.5" r="1.7" /></>),
  },
  {
    title: "¡Pedido entregado!",
    short: "Entregado",
    desc: "Llegó a tu puerta en menos de 3 horas. Puedes calificar la entrega y repetir el pedido cuando quieras.",
    icon: icon(<><path d="M4 11l8-7 8 7v9H4z" /><path d="M9 14.5l2 2 4-4" /></>),
  },
];

/** Duración (ms) de cada paso en la demostración; el último queda en pantalla antes de repetir. */
const DURATIONS = [2600, 4600, 7400, 3600];
const TOTAL = DURATIONS.reduce((a, b) => a + b, 0);
const ITEMS = 31;

/* Mapa: coordenadas en el viewBox 600 × 260 */
const W = 600;
const H = 260;
const ROUTE = "M86 196 C 150 196, 170 120, 240 118 S 330 170, 400 150 S 480 70, 522 76";
const STORE = { x: 86, y: 196 };
const HOME = { x: 522, y: 76 };
const pct = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

const hhmm = (d: Date) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export function OrderJourney({ orderId = "1042", loop = false, className = "" }: { orderId?: string; loop?: boolean; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const route = useRef<SVGPathElement>(null);
  const [elapsed, setElapsed] = useState(0);
  const [visible, setVisible] = useState(false);
  const [start, setStart] = useState<Date | null>(null);
  const [samples, setSamples] = useState<{ x: number; y: number }[]>([]);
  const eta = useDeliveryEta();

  // Hora de compra = ahora (solo en el navegador, para no desfasar la hidratación)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStart(new Date());
    // Puntos de la ruta, para ubicar el camión sin leer el DOM en cada render
    const path = route.current;
    if (path) {
      const len = path.getTotalLength();
      setSamples(Array.from({ length: 201 }, (_, i) => {
        const p = path.getPointAtLength((len * i) / 200);
        return { x: p.x, y: p.y };
      }));
    }
  }, []);

  // Solo avanza cuando se ve en pantalla
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setElapsed((e) => {
        const next = e + dt;
        if (next >= TOTAL) return loop ? 0 : TOTAL;
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, loop]);

  // Paso actual y avance dentro del paso (0 a 1)
  let step = 0;
  let acc = 0;
  while (step < DURATIONS.length - 1 && elapsed >= acc + DURATIONS[step]) acc += DURATIONS[step++];
  const t = Math.min((elapsed - acc) / DURATIONS[step], 1);
  const finished = !loop && elapsed >= TOTAL;

  // Camión sobre la ruta
  const drive = step < 2 ? 0 : step === 2 ? ease(t) : 1;
  const idx = Math.round(drive * 200);
  const pt = samples[idx] ?? STORE;
  const ahead = samples[Math.min(idx + 2, 200)] ?? pt;
  const facingLeft = ahead.x < pt.x - 0.2;
  const picked = step === 0 ? 0 : step === 1 ? Math.round(ease(t) * ITEMS) : ITEMS;
  const minutesLeft = Math.max(1, Math.round((1 - drive) * 38));

  // Horarios de la demostración
  const at = (min: number) => (start ? hhmm(new Date(start.getTime() + min * 60_000)) : "—");
  const times = [at(0), at(4), at(42), step === 3 ? at(118) : eta ? `antes de las ${eta.by}` : "< 3 h"];

  // Avance total de la línea de pasos (0 a 1)
  const line = (step + (step === 3 ? 0 : t)) / 3;
  const current = STEPS[step];

  return (
    <div ref={root} data-note="seguimiento" className={`overflow-hidden rounded-3xl bg-white ring-1 ring-linea ${className}`}>
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col lg:border-r lg:border-linea">
        {/* Encabezado */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-linea p-5 md:p-6 lg:flex-1 lg:flex-col lg:border-b-0 lg:p-8">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm text-tinta/60">
              Pedido #{orderId}
              <span className="rounded-full bg-musgo px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-bosque">Demostración</span>
            </p>
            <p key={step} className="animate-pop-in mt-1 font-display text-2xl font-extrabold leading-tight text-tinta md:text-3xl">
              {current.title}
            </p>
            <p className="mt-1 max-w-xl text-sm text-tinta/65">{current.desc}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 rounded-2xl bg-bosque-dark px-3.5 py-2 text-crema">
              <ClockIcon className="h-7 w-7" />
              <span className="leading-tight">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-sol">{step === 3 ? "Entregado" : "Llega"}</span>
                <b className="text-sm tabular-nums">{step === 3 ? `a las ${at(118)}` : eta ? `hoy antes de las ${eta.by}` : "en menos de 3 h"}</b>
              </span>
            </span>
            {!loop && (
              <button
                onClick={() => setElapsed(0)}
                className={`grid h-11 w-11 place-items-center rounded-full ring-1 ring-linea transition hover:bg-musgo ${finished ? "bg-sol ring-sol" : "bg-white"}`}
                aria-label="Repetir demostración"
                title="Repetir demostración"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6" />
                  <path d="M4 4v4.6h4.6" />
                </svg>
              </button>
            )}
          </div>
        </div>
  
        {/* Línea de pasos */}
        <div className="relative order-last px-4 pb-6 pt-6 md:px-10 lg:order-none lg:border-t lg:border-linea lg:px-6">
          <div className="absolute left-[12.5%] right-[12.5%] top-[46px] h-1.5 rounded-full bg-linea">
            <div className="h-full rounded-full bg-gradient-to-r from-bosque to-copihue" style={{ width: `${line * 100}%` }} />
          </div>
          <ol className="relative grid grid-cols-4">
            {STEPS.map((s, i) => {
              const done = i < step || (i === 3 && step === 3);
              const active = i === step && step < 3;
              return (
                <li key={s.short} className="flex flex-col items-center text-center">
                  <span
                    className={`relative grid h-11 w-11 place-items-center rounded-full ring-4 ring-white transition duration-500 md:h-12 md:w-12 ${
                      done ? "bg-bosque text-white" : active ? "scale-110 bg-copihue text-white shadow-lg" : "bg-[#efe9da] text-tinta/40"
                    }`}
                  >
                    {active && <span className="absolute inset-0 rounded-full bg-copihue/40 motion-safe:animate-ping" />}
                    <span className="relative">{done && i !== 3 ? icon(<path d="M5 12.5l4.5 4.5L19 7.5" />) : s.icon}</span>
                  </span>
                  <span className={`mt-2 text-xs font-bold md:text-sm ${i <= step ? "text-tinta" : "text-tinta/40"}`}>{s.short}</span>
                  <span className={`text-[11px] tabular-nums md:text-xs ${i <= step ? "text-tinta/60" : "text-tinta/30"}`}>{times[i]}</span>
                </li>
              );
            })}
          </ol>
        </div>
        </div>
        {/* Mapa ilustrado */}
        <div className="relative self-center bg-[#f6f1e4]" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            {/* Manzanas */}
            {Array.from({ length: 7 }, (_, c) =>
              Array.from({ length: 4 }, (_, r) => (
                <rect key={`${c}-${r}`} x={14 + c * 84} y={12 + r * 62} width="70" height="48" rx="8" fill={(c * 3 + r) % 5 === 0 ? "#dcefd5" : "#ece4cf"} />
              )),
            )}
            {/* Río / costa */}
            <path d="M0 236 C 120 220, 220 250, 330 238 S 520 214, 600 230 V260 H0z" fill="#cfe3f7" />
            {/* Calles principales */}
            <path d="M0 110 H600 M0 172 H600 M224 0 V260 M392 0 V260" stroke="#fff" strokeWidth="9" />
            {/* Ruta: completa en punteado y recorrida en naranjo */}
            <path ref={route} d={ROUTE} fill="none" stroke="#16231a" strokeOpacity=".22" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
            <path d={ROUTE} pathLength={1} fill="none" stroke="#f06a0c" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - drive} />
          </svg>
  
          {/* Sucursal */}
          <div className="absolute -translate-x-1/2 -translate-y-full" style={pct(STORE.x, STORE.y)}>
            <div className={`relative mx-auto w-fit rounded-2xl bg-white p-1.5 shadow-lg ring-2 ${step === 1 ? "ring-copihue" : "ring-white"}`}>
              {step === 1 && <span className="absolute inset-0 rounded-2xl ring-4 ring-copihue/40 motion-safe:animate-ping" />}
              <StoreIcon className="h-9 w-10 md:h-11 md:w-12" />
            </div>
            <p className="mt-1 text-center text-[10px] font-bold text-tinta/70 md:text-xs">Yerko Concepción</p>
            {step === 1 && (
              <Bubble className="bottom-full left-1/2 mb-2 -translate-x-1/2">
                <span className="flex items-center gap-2">
                  <Ring value={picked / ITEMS} />
                  <span className="leading-tight">
                    <b className="block tabular-nums">{picked}/{ITEMS} productos</b>
                    <span className="text-tinta/60">en tu carro</span>
                  </span>
                </span>
              </Bubble>
            )}
          </div>
  
          {/* Casa del cliente */}
          <div className="absolute -translate-x-1/2 -translate-y-full" style={pct(HOME.x, HOME.y)}>
            <div className={`relative grid h-12 w-12 place-items-center rounded-full shadow-lg transition md:h-14 md:w-14 ${step === 3 ? "scale-110 bg-bosque" : "bg-white"}`}>
              {step === 3 && <span className="absolute inset-0 rounded-full ring-4 ring-bosque/30 motion-safe:animate-ping" />}
              <svg viewBox="0 0 24 24" className={`h-7 w-7 ${step === 3 ? "text-white" : "text-bosque"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {step === 3 ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M4 11l8-7 8 7v9H4zM10 20v-5h4v5" />}
              </svg>
            </div>
            <p className="mt-1 text-center text-[10px] font-bold text-tinta/70 md:text-xs">Tu casa</p>
            {step === 3 && (
              <Bubble className="right-full top-0 mr-3 md:right-auto md:top-auto md:bottom-full md:left-1/2 md:mb-2 md:mr-0 md:-translate-x-1/2">
                <b>¡Llegó!</b> <span className="text-tinta/60">en 1 h 58 min</span>
              </Bubble>
            )}
          </div>
  
          {/* Camión */}
          {step >= 2 && step < 3 && (
            <div className="absolute z-10 -translate-x-1/2 -translate-y-[85%]" style={pct(pt.x, pt.y)}>
              <div className="motion-safe:animate-bob">
                <TruckIcon className={`h-10 w-12 drop-shadow-md md:h-12 md:w-14 ${facingLeft ? "-scale-x-100" : ""}`} />
              </div>
              <Bubble className={`left-1/2 -translate-x-1/2 ${pt.y < 120 ? "top-full mt-1" : "bottom-full mb-1"}`}>
                <span className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-sol font-display text-sm font-extrabold text-bosque-dark">J</span>
                  <span className="leading-tight">
                    <b className="block">Juan va en camino</b>
                    <span className="tabular-nums text-tinta/60">llega en {minutesLeft} min</span>
                  </span>
                </span>
              </Bubble>
            </div>
          )}
        </div>
  
      </div>
    </div>
  );
}

function Bubble({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`animate-pop-in absolute z-20 whitespace-nowrap rounded-xl bg-white px-3 py-2 text-[11px] text-tinta shadow-xl ring-1 ring-black/5 md:text-xs ${className}`}>
      {children}
    </div>
  );
}

/** Anillo de avance de la preparación. */
function Ring({ value }: { value: number }) {
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8 -rotate-90" aria-hidden>
      <circle cx="18" cy="18" r="15" fill="none" stroke="#ebe4d2" strokeWidth="4" />
      <circle cx="18" cy="18" r="15" fill="none" stroke="#f06a0c" strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - value} />
    </svg>
  );
}

"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { NOTE_ORDER, getNote } from "@/lib/proposal";

/**
 * Modo propuesta de Rock Agency: una capa sobre la maqueta que explica para qué le
 * sirve al negocio cada sección. Apagado no se ve nada; se activa con un botón discreto
 * o con la tecla P. No es parte de la tienda: usa el morado de la agencia.
 */

const PURPLE = "#5d4f8b";
const KEY = "rock:modo-propuesta";

type Item = { id: string; rect: DOMRect; inLayer: boolean };

/** Está realmente en pantalla (no escondido fuera del borde, como el carro o el menú cerrados).
 *  Se usa el ancho sin la barra de scroll. */
function onScreen(r: DOMRect) {
  const w = document.documentElement.clientWidth;
  return r.right > 24 && r.left < w - 24 && r.bottom > 0 && r.top < window.innerHeight;
}

/** Elemento visible que lleva la nota (hay secciones con versión de escritorio y de celular). */
function findTarget(id: string) {
  const shown = [...document.querySelectorAll<HTMLElement>(`[data-note="${id}"]`)].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 8 && r.height > 8 && onScreen(r);
  });
  return shown.find((el) => el.closest("[data-note-layer]")) ?? shown[0];
}

export function ProposalMode() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [vp, setVp] = useState({ w: 0, h: 0 });

  // Recordar si estaba activo entre páginas y visitas
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem(KEY) === "1") setOn(true);
    } catch {}
  }, []);
  // Al activar el modo se abre de inmediato la primera nota, para recorrerlas en orden
  const [autoStart, setAutoStart] = useState(false);
  const toggle = useCallback(() => {
    setOn((v) => {
      try {
        localStorage.setItem(KEY, v ? "0" : "1");
      } catch {}
      setAutoStart(!v);
      return !v;
    });
    setActive(null);
  }, []);

  // Al cambiar de página se cierra la nota abierta
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(null);
  }, [pathname]);

  // Medir dónde están las secciones con nota (al hacer scroll, cambiar tamaño o cambiar el contenido)
  useEffect(() => {
    if (!on) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const found: Item[] = [];
      for (const id of NOTE_ORDER) {
        if (id === "megamenu" && window.innerWidth < 1024) continue; // en celular, "Categorías" abre el menú móvil
        const el = findTarget(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (!onScreen(rect)) continue;
        found.push({ id, rect, inLayer: !!el.closest("[data-note-layer]") });
      }
      setItems(found);
      setVp({ w: document.documentElement.clientWidth, h: window.innerHeight });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    const t = setInterval(schedule, 700);
    return () => {
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
      clearInterval(t);
      cancelAnimationFrame(raf);
    };
  }, [on, pathname]);

  // Con una capa abierta (carro, mega menú o menú móvil), solo las notas de esa capa
  const layerOpen = items.some((i) => i.inLayer);
  const visible = items.filter((i) => i.inLayer === layerOpen);
  const index = visible.findIndex((i) => i.id === active);
  const current = index >= 0 ? visible[index] : null;
  const note = current ? getNote(current.id) : null;

  useEffect(() => {
    if (!autoStart || visible.length === 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(visible[0].id);
    setAutoStart(false);
  }, [autoStart, visible]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (visible.length === 0) return;
      const next = visible[(Math.max(index, dir === 1 ? -1 : 0) + dir + visible.length) % visible.length];
      setActive(next.id);
      findTarget(next.id)?.scrollIntoView({ behavior: "smooth", block: "center" });
    },
    [visible, index],
  );

  // Teclado: P activa o desactiva; flechas recorren; Esc cierra la nota
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable='true']") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "p" || e.key === "P") toggle();
      else if (!on) return;
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [on, go, toggle]);

  if (pathname.startsWith("/checkout")) return null;

  return (
    <>
      {/* Marco de la sección activa */}
      {on && current && (
        <div
          aria-hidden
          className="pointer-events-none fixed z-[74] rounded-2xl transition-all duration-300 ease-premium"
          style={{
            left: current.rect.left - 6,
            top: current.rect.top - 6,
            width: current.rect.width + 12,
            height: current.rect.height + 12,
            boxShadow: `0 0 0 2px ${PURPLE}, 0 0 0 8px ${PURPLE}1f`,
          }}
        />
      )}

      {/* Puntos numerados */}
      {on &&
        (() => {
          // Cada punto va sobre la esquina superior derecha de su sección (mitad afuera),
          // y se corre a la izquierda si choca con otro punto ya ubicado.
          const placed: { x: number; y: number }[] = [];
          return visible.map((it, i) => {
            let x = Math.min(it.rect.right + 4, vp.w - 6);
            const y = Math.max(it.rect.top - 2, 14);
            if (it.rect.bottom < 20 || y > vp.h - 24) return null;
            while (placed.some((p) => Math.abs(p.y - y) < 26 && Math.abs(p.x - x) < 30)) x -= 30;
            placed.push({ x, y });
            return { it, i, x, y };
          });
        })().map((pin) => {
          if (!pin) return null;
          const { it, i, x, y } = pin;
          const n = getNote(it.id)!;
          const isActive = it.id === active;
          return (
            <button
              data-proposal-ui
              key={it.id}
              onClick={() => setActive(isActive ? null : it.id)}
              className="group fixed z-[75] flex -translate-x-full -translate-y-1/2 items-center gap-1.5 rounded-full p-0.5 text-xs font-semibold shadow-lg transition-[background-color,color] duration-200 animate-fade-in"
              style={{
                left: x,
                top: y,
                background: isActive ? PURPLE : "rgba(255,255,255,0.96)",
                color: isActive ? "#fff" : PURPLE,
                boxShadow: `0 0 0 1px ${PURPLE}33, 0 6px 18px -6px ${PURPLE}66`,
              }}
              aria-label={`Nota ${i + 1}: ${n.title}`}
            >
              <span className="max-w-0 overflow-hidden whitespace-nowrap pl-0 transition-all duration-300 ease-premium group-hover:max-w-64 group-hover:pl-2">{n.title}</span>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold" style={{ background: isActive ? "rgba(255,255,255,.18)" : `${PURPLE}14` }}>
                {i + 1}
              </span>
            </button>
          );
        })}

      {/* Nota */}
      {on && note && (
        <div
          data-proposal-ui
          key={note.id}
          role="dialog"
          aria-label={note.title}
          className="animate-pop-in fixed inset-x-3 bottom-20 z-[76] rounded-2xl bg-white p-5 shadow-2xl sm:inset-x-auto sm:left-6 sm:w-[360px]"
          style={{ boxShadow: `0 0 0 1px ${PURPLE}22, 0 24px 48px -12px rgba(22,35,26,.28)` }}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: PURPLE }}>
              Para el negocio · {index + 1} de {visible.length}
            </p>
            <button onClick={() => setActive(null)} aria-label="Cerrar nota" className="-mr-1 grid h-7 w-7 place-items-center rounded-full text-tinta/40 transition hover:bg-black/5 hover:text-tinta">
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </button>
          </div>
          <h3 className="mt-2 font-display text-xl font-extrabold leading-tight text-tinta">{note.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-tinta/70">{note.why}</p>
          <div className="mt-3 flex gap-2.5 rounded-xl p-3 text-sm leading-snug text-tinta" style={{ background: `${PURPLE}0f` }}>
            <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke={PURPLE} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
            </svg>
            <span>
              <b className="font-semibold">Qué logra: </b>
              {note.result}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="min-w-0 text-xs leading-snug text-tinta/45">
              En Shopify: <span className="text-tinta/65">{note.shopify}</span>
            </span>
            <div className="flex shrink-0 gap-1.5">
              {([-1, 1] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => go(d)}
                  aria-label={d === 1 ? "Nota siguiente" : "Nota anterior"}
                  className="grid h-8 w-8 place-items-center rounded-full transition hover:brightness-95"
                  style={{ background: d === 1 ? PURPLE : `${PURPLE}14`, color: d === 1 ? "#fff" : PURPLE }}
                >
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={d === 1 ? "M8 5l5 5-5 5" : "M12 5l-5 5 5 5"} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Botón discreto */}
      <button
        data-proposal-ui
        onClick={toggle}
        aria-pressed={on}
        title="Modo propuesta (tecla P)"
        className={`fixed bottom-6 left-6 z-[54] flex items-center gap-2 rounded-full py-1.5 pl-1.5 text-xs font-semibold backdrop-blur-md transition duration-300 sm:pr-3.5 ${
          on ? "bg-white text-tinta shadow-lg" : "bg-white/55 text-tinta/55 shadow-sm hover:bg-white/90 hover:text-tinta"
        }`}
        style={{ boxShadow: on ? `0 0 0 1px ${PURPLE}40, 0 10px 24px -10px ${PURPLE}80` : "0 0 0 1px rgba(22,35,26,.08)" }}
      >
        <Image src="/rockagency.png" alt="" width={24} height={24} className={`rounded-full transition duration-300 ${on ? "" : "opacity-70 grayscale-[30%]"}`} />
        <span className="hidden sm:inline">
          Modo propuesta
          {on && (
            <span className="ml-1.5 font-normal text-tinta/50">
              · {visible.length} {visible.length === 1 ? "nota" : "notas"}
            </span>
          )}
        </span>
        <span className="relative mr-1.5 h-4 w-7 rounded-full transition sm:mr-0" style={{ background: on ? PURPLE : "rgba(22,35,26,.18)" }} aria-hidden>
          <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all duration-300 ${on ? "left-3.5" : "left-0.5"}`} />
        </span>
      </button>
    </>
  );
}

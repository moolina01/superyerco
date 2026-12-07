"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { branches, getProduct, linePrice, type Product } from "@/lib/data";

type CartLine = { product: Product; qty: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  savings: number;
  qtyOf: (id: string) => number;
  setQty: (id: string, qty: number) => void;
  add: (id: string, qty?: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  branch: string;
  setBranch: (b: string) => void;
  toast: string | null;
  notify: (msg: string) => void;
  delivery: Delivery;
  setDelivery: (d: Delivery) => void;
};

export type Delivery = "despacho" | "retiro";

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "superyerco-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [branch, setBranch] = useState(branches[0]);
  const [toast, setToast] = useState<string | null>(null);
  const [delivery, setDelivery] = useState<Delivery>("despacho");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (data.items) setItems(data.items);
        if (branches.includes(data.branch)) setBranch(data.branch);
        if (data.delivery) setDelivery(data.delivery);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, branch, delivery }));
    } catch {}
  }, [items, branch, delivery, loaded]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(qty, 99);
      return next;
    });
  }, []);

  const add = useCallback((id: string, qty = 1) => {
    setItems((prev) => ({ ...prev, [id]: Math.min((prev[id] ?? 0) + qty, 99) }));
    const p = getProduct(id);
    if (p) setToast(`${p.name} agregado al carro`);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const lines = Object.entries(items)
      .map(([id, qty]) => ({ product: getProduct(id)!, qty }))
      .filter((l) => l.product);
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal: lines.reduce((s, l) => s + l.qty * linePrice(l.product, l.qty), 0),
      savings: lines.reduce((s, l) => s + l.qty * ((l.product.oldPrice ?? l.product.price) - linePrice(l.product, l.qty)), 0),
      qtyOf: (id) => items[id] ?? 0,
      setQty,
      add,
      clear: () => setItems({}),
      open,
      setOpen,
      branch,
      setBranch,
      toast,
      notify: setToast,
      delivery,
      setDelivery,
    };
  }, [items, open, branch, toast, delivery, setQty, add]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}

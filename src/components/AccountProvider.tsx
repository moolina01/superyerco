"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SEED_ORDERS, type PastOrder } from "@/lib/orders";

/**
 * Sesión de cliente de la maqueta. En Shopify esto es la cuenta de cliente:
 * el tema lee `customer` y `customer.orders` en Liquid cuando hay sesión.
 */
type Customer = { name: string; email: string };

type AccountContextValue = {
  /** null sin sesión (o mientras carga) */
  customer: Customer | null;
  /** Pedidos del cliente, el más reciente primero */
  orders: PastOrder[];
  signIn: (email: string) => void;
  signOut: () => void;
  /** Guarda un pedido recién hecho en el checkout */
  saveOrder: (order: PastOrder) => void;
};

const AccountContext = createContext<AccountContextValue | null>(null);
const STORAGE_KEY = "superyerco-account";
const DEMO_NAME = "Camila";

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [placed, setPlaced] = useState<PastOrder[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (data?.customer) setCustomer(data.customer);
      if (Array.isArray(data?.placed)) setPlaced(data.placed);
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ customer, placed }));
    } catch {}
  }, [customer, placed, loaded]);

  const signIn = useCallback((email: string) => setCustomer({ name: DEMO_NAME, email }), []);
  const signOut = useCallback(() => setCustomer(null), []);
  const saveOrder = useCallback((order: PastOrder) => setPlaced((prev) => [order, ...prev]), []);

  const value = useMemo<AccountContextValue>(
    () => ({ customer, orders: customer ? [...placed, ...SEED_ORDERS] : [], signIn, signOut, saveOrder }),
    [customer, placed, signIn, signOut, saveOrder],
  );

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error("useAccount debe usarse dentro de AccountProvider");
  return ctx;
}

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  id: string;
  name: string;
  image?: string;
  inStock?: boolean;
  qty: number;
};

type AddToCartItem = Omit<CartItem, "qty"> & { qty?: number };

type CartContextValue = {
  items: CartItem[];
  itemsCount: number;
  addItem: (item: AddToCartItem) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  clear: () => void;
  buildWhatsAppMessage: (origin: string) => string;
};

const CART_STORAGE_KEY = "adenmoon_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

const clampQty = (qty: number) => {
  const n = Number.isFinite(qty) ? Math.floor(qty) : 1;
  return Math.max(1, n);
};

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as CartItem[];
      if (Array.isArray(parsed)) {
        setItems(
          parsed
            .filter((x) => x && typeof x.id === "string" && typeof x.name === "string")
            .map((x) => ({ ...x, qty: clampQty((x as any).qty ?? 1) }))
        );
      }
    } catch {
      // ignore
    }
  }, []);

  // Persist
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem: CartContextValue["addItem"] = (item) => {
    const qtyToAdd = clampQty(item.qty ?? 1);
    setItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (!existing) {
        return [...prev, { id: item.id, name: item.name, image: item.image, inStock: item.inStock, qty: qtyToAdd }];
      }
      return prev.map((p) => (p.id === item.id ? { ...p, qty: clampQty(p.qty + qtyToAdd) } : p));
    });
  };

  const removeItem: CartContextValue["removeItem"] = (id) =>
    setItems((prev) => prev.filter((p) => p.id !== id));

  const setQty: CartContextValue["setQty"] = (id, qty) =>
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: clampQty(qty) } : p)));

  const increment: CartContextValue["increment"] = (id) =>
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: clampQty(p.qty + 1) } : p)));

  const decrement: CartContextValue["decrement"] = (id) =>
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: clampQty(p.qty - 1) } : p)));

  const clear = () => setItems([]);

  const itemsCount = useMemo(() => items.reduce((sum, i) => sum + (i.qty || 0), 0), [items]);

  const buildWhatsAppMessage: CartContextValue["buildWhatsAppMessage"] = (origin) => {
    if (items.length === 0) return "مرحباً، أرغب في طلب المنتجات التالية:";
    const lines = items
      .map((i, idx) => {
        const link = `${origin}/products/${i.id}`;
        return `${idx + 1}) ${i.name} × ${i.qty}\n${link}`;
      })
      .join("\n\n");
    return `مرحباً، أرغب في طلب المنتجات التالية من السلة:\n\n${lines}`;
  };

  const value: CartContextValue = {
    items,
    itemsCount,
    addItem,
    removeItem,
    setQty,
    increment,
    decrement,
    clear,
    buildWhatsAppMessage,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

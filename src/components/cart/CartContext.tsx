"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/lib/products";

export type CartItem = {
  product: Product;
  qty: number;
};

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (product: Product, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  count: number;
  total: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Persist cart so it won't "look like it didn't add" after full reloads/navigation.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("lumine_cart_v1");
      if (!raw) return;
      const parsed = JSON.parse(raw) as CartItem[];
      if (Array.isArray(parsed)) setItems(parsed);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("lumine_cart_v1", JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((v) => !v);

  const add = (product: Product, qty = 1) => {
    const safeProduct: Product = {
      id: String(product.id),
      name: String(product.name),
      price: Number(product.price),
      description: String(product.description ?? ""),
      image: String(product.image ?? ""),
    };
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === safeProduct.id);
      if (!existing) return [...prev, { product: safeProduct, qty }];
      return prev.map((i) =>
        i.product.id === safeProduct.id ? { ...i, qty: i.qty + qty } : i,
      );
    });
  };

  const remove = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const setQty = (productId: string, qty: number) => {
    setItems((prev) => {
      const next = prev
        .map((i) =>
          i.product.id === productId ? { ...i, qty: Math.max(1, qty) } : i,
        )
        .filter((i) => i.qty > 0);
      return next;
    });
  };

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const total = items.reduce((sum, i) => sum + i.qty * i.product.price, 0);
    return {
      items,
      isOpen,
      open,
      close,
      toggle,
      add,
      remove,
      setQty,
      count,
      total,
    };
  }, [items, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}


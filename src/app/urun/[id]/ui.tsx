"use client";

import type { Product } from "@/lib/products";
import { useCart } from "@/components/cart/CartContext";

export function AddToCartButton({ product }: { product: Product }) {
  const { add, open } = useCart();

  return (
    <button
      type="button"
      onClick={() => {
        add(product, 1);
        open();
      }}
      className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-purple-200/60 transition hover:brightness-105"
    >
      Sepete Ekle
    </button>
  );
}


"use client";

import type { Product } from "@/lib/products";
import { useCart } from "@/components/cart/CartContext";

export function AddToCartInline({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const { add, open } = useCart();

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        add(product, 1);
        open();
      }}
      className={
        className ??
        "inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-purple-200/60 transition hover:brightness-105"
      }
    >
      Sepete Ekle
    </button>
  );
}


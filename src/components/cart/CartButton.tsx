"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

export function CartButton() {
  const { toggle, count } = useCart();

  return (
    <button
      type="button"
      onClick={toggle}
      className="relative inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-700 shadow-sm transition hover:border-purple-200 hover:bg-purple-50"
      aria-label="Sepeti Aç"
    >
      <ShoppingBag className="h-4 w-4" />
      Sepet
      {count > 0 && (
        <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-1 text-[10px] font-semibold text-white shadow">
          {count}
        </span>
      )}
    </button>
  );
}


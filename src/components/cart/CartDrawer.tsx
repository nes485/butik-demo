"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "./CartContext";
import { useState } from "react";

function formatTry(amount: number) {
  return `${amount.toLocaleString("tr-TR")}₺`;
}

export function CartDrawer() {
  const { isOpen, close, items, total, remove, setQty } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          total,
          items: items.map(({ product, qty }) => ({
            id: product.id,
            name: product.name,
            price: Number(product.price * qty),
          })),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Ödeme başlatılamadı.");
      }

      const data = await res.json();
      if (data.paymentPageUrl) {
        window.location.href = data.paymentPageUrl;
        return;
      }

      if (data.checkoutFormContent) {
        const blob = new Blob([data.checkoutFormContent], {
          type: "text/html",
        });
        const url = URL.createObjectURL(blob);
        window.location.href = url;
        return;
      }

      throw new Error("iyzico yönlendirme bilgisi alınamadı.");
    } catch (err: any) {
      setError(err?.message || "Bilinmeyen hata");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={[
        "fixed inset-0 z-50",
        isOpen ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={close}
        className={[
          "absolute inset-0 bg-stone-900/30 backdrop-blur-[2px] transition-opacity",
          isOpen ? "opacity-100" : "opacity-0",
        ].join(" ")}
        aria-label="Sepeti kapat"
      />

      {/* Panel */}
      <aside
        className={[
          "absolute right-0 top-0 h-full w-[92vw] max-w-md overflow-hidden",
          "border-l border-stone-200/80 bg-white shadow-2xl",
          "transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Sepet"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-stone-200/80 px-5 py-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
                Sepet
              </p>
              <p className="mt-1 text-sm font-semibold tracking-tight text-stone-900">
                Seçtiklerin
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 transition hover:border-purple-200 hover:bg-purple-50 hover:text-stone-900"
              aria-label="Kapat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-auto px-5 py-4">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-stone-200/80 bg-stone-50 p-5 text-center">
                <p className="text-sm font-medium text-stone-900">
                  Sepetin şu an boş
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  Yeni gelenlere göz atıp favorilerini ekleyebilirsin.
                </p>
                <Link
                  href="/#new"
                  onClick={close}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-purple-200/60 transition hover:brightness-105"
                >
                  Yeni Gelenler
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 rounded-2xl border border-stone-200/80 bg-white p-3 shadow-sm"
                  >
                    <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-stone-200 bg-gradient-to-br from-purple-50 via-amber-50 to-stone-50">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-stone-900">
                            {product.name}
                          </p>
                          <p className="mt-0.5 text-xs text-stone-500">
                            {formatTry(product.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(product.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-stone-900"
                          aria-label="Ürünü kaldır"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-stone-200 bg-white">
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty - 1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-stone-700 transition hover:bg-stone-50"
                            aria-label="Azalt"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="min-w-10 text-center text-sm font-medium text-stone-900">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(product.id, qty + 1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-stone-700 transition hover:bg-stone-50"
                            aria-label="Arttır"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-stone-900">
                          {formatTry(product.price * qty)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-stone-200/80 bg-white px-5 py-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-stone-500">
                Toplam
              </p>
              <p className="text-base font-semibold text-stone-900">
                {formatTry(total)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              disabled={items.length === 0 || loading}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-purple-200/60 transition enabled:hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Yönlendiriliyor..." : "Ödemeye Geç (iyzico)"}
            </button>
            {error ? (
              <p className="mt-2 text-center text-[11px] text-rose-600">
                {error}
              </p>
            ) : (
              <p className="mt-2 text-center text-[11px] text-stone-500">
                Test sandbox yönlendirmesi yapılır; ödeme sonucu iyzico sayfasında görülür.
              </p>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}


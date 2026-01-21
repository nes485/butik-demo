import Image from "next/image";
import Link from "next/link";
import { getProductById } from "@/lib/products";
import { AddToCartButton } from "./ui";

type RouteParams =
  | { params: { id: string } }
  | { params: Promise<{ id: string }> };

export default async function ProductPage(props: RouteParams) {
  const rawParams = (props as any).params;
  const resolvedParams: { id: string } =
    rawParams && typeof rawParams.then === "function"
      ? await rawParams
      : rawParams;

  const product = await getProductById(resolvedParams?.id);
  if (!product) {
    return (
      <div className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-gradient-to-b from-stone-50 via-amber-50/40 to-purple-50 px-4">
        <div className="w-full max-w-lg space-y-4 rounded-3xl border border-stone-200/80 bg-white/85 p-6 text-center shadow-lg shadow-purple-100/60">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
            Ürün Bulunamadı
          </p>
          <h1 className="text-2xl font-semibold text-stone-900">
            Aradığınız ürün güncellenmiş veya kaldırılmış.
          </h1>
          <p className="text-sm text-stone-600">
            Koleksiyona geri dönerek mevcut ürünlere göz atabilirsiniz.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/koleksiyon"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-purple-200/60 transition hover:brightness-105"
            >
              Koleksiyon
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-stone-700 shadow-sm transition hover:border-purple-200 hover:bg-purple-50"
            >
              Ana Sayfa
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-gradient-to-b from-stone-50 via-amber-50/40 to-purple-50">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/#new"
            className="text-xs font-medium uppercase tracking-[0.22em] text-stone-600 underline-offset-4 hover:text-stone-900 hover:underline"
          >
            ← Yeni Gelenlere Dön
          </Link>
        </div>

        <section className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white/70 shadow-sm ring-1 ring-white/70">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-purple-50 via-amber-50 to-stone-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover object-center"
                priority
              />
            </div>
            <div className="flex items-center justify-between px-5 py-4">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-stone-500">
                El yapımı · Nikel içermez
              </p>
              <span className="rounded-full bg-purple-50 px-3 py-1 text-[11px] font-medium text-purple-600 ring-1 ring-purple-100">
                Yeni
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                {product.name}
              </h1>
              <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                {product.description}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200/80 bg-white/75 p-5 shadow-sm ring-1 ring-white/70">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-stone-500">
                  Fiyat
                </p>
                <p className="text-xl font-semibold text-stone-900">
                  {product.price.toLocaleString("tr-TR")}₺
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <AddToCartButton product={product} />
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white/80 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-700 shadow-sm transition hover:border-purple-200 hover:bg-purple-50/60"
                >
                  Favorilere Ekle
                </button>
              </div>

              <p className="mt-3 text-[11px] text-stone-500">
                Sepete eklediğinde sağdan açılan panelde anında görünecek.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-4 text-xs text-stone-700 shadow-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700">
                  Paketleme
                </p>
                <p className="mt-2">Krem kutu + altın detay + kese.</p>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-4 text-xs text-stone-700 shadow-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-purple-700">
                  Teslimat
                </p>
                <p className="mt-2">24–48 saat içinde kargoya verilir.</p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white/70 p-4 text-xs text-stone-700 shadow-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-stone-700">
                  Garanti
                </p>
                <p className="mt-2">14 gün içinde iade/değişim.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}


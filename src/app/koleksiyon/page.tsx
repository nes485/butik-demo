import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/products";
import { AddToCartInline } from "@/components/cart/AddToCartInline";

export const dynamic = "force-dynamic";

export default async function CollectionPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-amber-50/40 to-purple-50">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
              Koleksiyon
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Tüm Ürünler
            </h1>
          </div>
          <Link
            href="/#new"
            className="text-xs font-medium uppercase tracking-[0.22em] text-stone-600 underline-offset-4 hover:text-stone-900 hover:underline"
          >
            Ana sayfaya dön
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/urun/${product.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white/80 shadow-sm shadow-purple-50/80 ring-1 ring-white/70 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-100/80"
            >
              <div className="relative h-52 overflow-hidden bg-gradient-to-br from-purple-50 via-amber-50 to-stone-50">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-medium tracking-tight text-stone-900">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-stone-500 line-clamp-2">
                    {product.description}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-stone-900">
                    {product.price.toLocaleString("tr-TR")}₺
                  </p>
                  <AddToCartInline product={product} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}


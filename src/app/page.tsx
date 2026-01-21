import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { getProducts } from "@/lib/products";
import { AddToCartInline } from "@/components/cart/AddToCartInline";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();
  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-amber-50/40 to-purple-50">
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div className="space-y-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50/60 px-4 py-1 text-xs font-medium uppercase tracking-[0.24em] text-purple-500">
              Yeni Koleksiyon · 2026
            </p>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
                Günlük şıklık için
                <span className="block bg-gradient-to-r from-purple-500 via-amber-500 to-rose-400 bg-clip-text text-transparent">
                  minimalist takılar
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                Lumine Atelier, lila, krem ve altın tonlarında seçilmiş parçalarla
                zarafeti gündelik hayatın bir parçası haline getirir. Her parça
                küçük ama etkileyici bir imza.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#new"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-purple-200/60 transition hover:shadow-lg hover:brightness-105"
              >
                Yeni Gelenleri Keşfet
              </Link>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white/80 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-stone-700 shadow-sm transition hover:border-purple-200 hover:bg-purple-50/60"
              >
                Özel Tasarım Randevusu
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-amber-100 bg-gradient-to-br from-stone-50 via-amber-50/60 to-purple-50 shadow-[0_18px_60px_rgba(15,23,42,0.16)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(250,249,246,0.8),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(219,180,255,0.9),_transparent_55%)]" />
              <div className="relative grid min-h-[320px] grid-cols-2 gap-3 p-5 sm:min-h-[380px] sm:p-7">
                <div className="flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-stone-500 shadow-sm ring-1 ring-white/80 backdrop-blur">
                      Yeni · Lila Seri
                    </p>
                    <h2 className="text-base font-medium tracking-tight text-stone-900 sm:text-lg">
                      Opaline Koleksiyon
                    </h2>
                    <p className="text-xs leading-relaxed text-stone-600">
                      Mat altın dokular, soluk lila taşlar ve ince çizgilerle
                      hazırlanan limitli seri.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500">
                      Ortalama fiyat
                    </p>
                    <p className="text-lg font-semibold text-stone-900">
                      890₺ <span className="text-xs font-normal text-stone-500">· parça</span>
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -left-4 top-4 h-16 w-16 rounded-full border border-amber-100/70 bg-gradient-to-br from-amber-200 via-amber-50 to-purple-100 shadow-lg shadow-amber-200/70" />
                  <div className="absolute -right-3 -top-3 h-9 w-9 rounded-full border border-purple-100/80 bg-white/90 shadow-md" />
                  <div className="absolute -bottom-4 right-6 h-16 w-16 rounded-full border border-stone-200/60 bg-white/90 shadow-md shadow-purple-100/70" />
                  <div className="relative mt-10 h-48 w-full overflow-hidden rounded-2xl border border-white/80 bg-white/80 shadow-lg shadow-purple-100/80 sm:h-56">
                    <Image
                      src="/images/hero-jewelry.svg"
                      alt="Minimalist takı vitrini"
                      fill
                      className="object-cover object-center"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Yeni Gelenler */}
        <section id="new" className="mt-16 space-y-6 sm:mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
                Yeni Gelenler
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
                Bu hafta atölyeden çıkanlar
              </h2>
            </div>
            <Link
              href="/koleksiyon"
              className="hidden text-xs font-medium uppercase tracking-[0.22em] text-stone-600 underline-offset-4 hover:text-stone-900 hover:underline sm:inline-flex"
            >
              Tüm koleksiyonu gör
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-stone-600 shadow-sm">
                    Yeni
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium tracking-tight text-stone-900">
                      {product.name}
                    </h3>
                    <p className="text-[13px] text-stone-500">
                      El yapımı, nikel içermeyen 14K altın kaplama.
                    </p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <p className="text-sm font-semibold text-stone-900">
                      {product.price.toLocaleString("tr-TR")}₺
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="hidden items-center gap-1 rounded-full bg-purple-50 px-3 py-1 text-[11px] font-medium text-purple-600 ring-1 ring-purple-100 group-hover:bg-purple-100 sm:inline-flex">
                        <ShoppingBag className="h-3.5 w-3.5" />
                        İncele
                      </span>
                      <AddToCartInline product={product} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Hikaye */}
        <section id="story" className="mt-20 grid gap-10 border-y border-stone-200/80 py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
              Hikayemiz
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
              Işığı yumuşak bir dokunuşa dönüştürüyoruz
            </h2>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
              Lumine Atelier, İstanbul’da küçük bir atölyede, her gün giyilebilen
              ama her bakıldığında yeniden keşfedilen takılar üretme hayaliyle
              doğdu. Lila, krem ve altın tonlarındaki paletimiz; gün doğumunun
              yumuşak ışığından ve şehirdeki zarif detaylardan ilham alıyor.
            </p>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
              Her parça sınırlı sayıda üretiliyor ve elden geçerek kontrol
              ediliyor. Böylece hem online hem de butik deneyimde lüks bir marka
              hissi korunuyor.
            </p>
          </div>
          <div className="grid gap-4 text-xs text-stone-600 sm:grid-cols-2">
            <div className="space-y-3 rounded-2xl border border-amber-100 bg-amber-50/60 p-4 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700">
                Malzeme
              </p>
              <p>14K altın kaplama, laboratuvar üretimi taşlar ve alerji dostu baz metaller.</p>
            </div>
            <div className="space-y-3 rounded-2xl border border-purple-100 bg-purple-50/60 p-4 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-purple-700">
                Üretim
              </p>
              <p>Her ürün küçük bir ekip tarafından elde tamamlanır, seri üretim kullanılmaz.</p>
            </div>
            <div className="space-y-3 rounded-2xl border border-stone-200 bg-white/70 p-4 shadow-sm sm:col-span-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-stone-700">
                Paketleme
              </p>
              <p>
                Krem tonlarında mat kutular, altın yaldızlı detaylar ve yeniden
                kullanılabilir kumaş keseler ile gönderim sağlıyoruz.
              </p>
            </div>
          </div>
        </section>

        {/* İletişim */}
        <section id="contact" className="mt-16 grid gap-10 pb-10 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
              İletişim
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
              Özel ölçü ve kurumsal talepler için
            </h2>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
              Kurumsal hediyeler, nişan ve düğün setleri ya da kişiselleştirilmiş
              tasarımlar için bizimle iletişime geçebilirsiniz.
            </p>
          </div>
          <div className="space-y-4 rounded-2xl border border-stone-200/80 bg-white/80 p-5 shadow-sm">
            <div className="grid gap-3 text-sm text-stone-700 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-stone-500">
                  E-posta
                </p>
                <p>hello@lumineatelier.com</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-stone-500">
                  Instagram
                </p>
                <p>@lumine.atelier</p>
              </div>
            </div>
            <button
              type="button"
              className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-stone-200 bg-stone-50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-stone-700 transition hover:border-purple-200 hover:bg-purple-50"
            >
              Mesaj Gönder
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

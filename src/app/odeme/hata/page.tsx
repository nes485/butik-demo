export default function PaymentFail() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-stone-50 via-amber-50/40 to-purple-50 px-4">
      <div className="w-full max-w-md space-y-4 rounded-3xl border border-rose-100 bg-white/80 p-6 text-center shadow-lg shadow-rose-100/60">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-rose-600">
          Ödeme Başarısız
        </p>
        <h1 className="text-2xl font-semibold text-stone-900">
          Ödeme tamamlanamadı
        </h1>
        <p className="text-sm text-stone-600">
          Kart doğrulaması veya bakiye sebebiyle ödeme gerçekleşmedi. Lütfen
          tekrar deneyin ya da farklı bir kart kullanın.
        </p>
      </div>
    </div>
  );
}


export default function PaymentSuccess() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-stone-50 via-amber-50/40 to-purple-50 px-4">
      <div className="w-full max-w-md space-y-4 rounded-3xl border border-emerald-100 bg-white/80 p-6 text-center shadow-lg shadow-emerald-100/50">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-600">
          Ödeme Başarılı
        </p>
        <h1 className="text-2xl font-semibold text-stone-900">
          Teşekkürler, siparişin alındı.
        </h1>
        <p className="text-sm text-stone-600">
          Ödeme iyzico güvenli sayfasında tamamlandı. Sipariş özetin e-posta
          ile iletilecek.
        </p>
      </div>
    </div>
  );
}


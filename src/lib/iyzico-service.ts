type BasketItemInput = {
  id: string;
  name: string;
  price: number;
  category1?: string;
};

function getBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.VERCEL_URL ||
    "http://localhost:3000"
  );
}

// Basitleştirilmiş sandbox stub:
// Gerçek anahtar ve imza eklemeden kullanıcıyı sandbox ödeme sayfasına yönlendirmek için
// sahte bir token üretip sandbox URL'sine yönlendiriyoruz.
export async function initCheckoutForm(opts: {
  price: number;
  basketItems: BasketItemInput[];
  buyer?: Record<string, any>;
}) {
  const baseUrl = getBaseUrl();
  const token = `sandbox-token-${Date.now()}`;

  return {
    status: "success",
    token,
    paymentPageUrl: `https://sandbox-iyzico-payment.example/checkout?token=${token}&success=${encodeURIComponent(
      `${baseUrl}/odeme/basarili`,
    )}&fail=${encodeURIComponent(`${baseUrl}/odeme/hata`)}`,
    checkoutFormContent: `<html><body><p>Redirecting to iyzico sandbox...</p><script>location.href="https://sandbox-iyzico-payment.example/checkout?token=${token}"</script></body></html>`,
  };
}



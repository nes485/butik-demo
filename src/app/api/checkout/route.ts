import { NextResponse } from "next/server";
import { initCheckoutForm } from "@/lib/iyzico-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const items = Array.isArray(body.items) ? body.items : [];
    const total = Number(body.total || 0);

    if (!items.length || total <= 0) {
      return NextResponse.json(
        { error: "Sepet boş veya tutar geçersiz." },
        { status: 400 },
      );
    }

    const result = await initCheckoutForm({
      price: total,
      basketItems: items.map((item: any) => ({
        id: item.id,
        name: item.name,
        price: item.price,
      })),
      buyer: body.buyer,
    });

    return NextResponse.json({
      status: result.status,
      token: result.token,
      paymentPageUrl: (result as any).paymentPageUrl,
      checkoutFormContent: result.checkoutFormContent,
    });
  } catch (error) {
    console.error("iyzico checkout error", error);
    return NextResponse.json(
      { error: "Ödeme başlatılırken bir hata oluştu." },
      { status: 500 },
    );
  }
}


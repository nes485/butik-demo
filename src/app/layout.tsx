import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Header } from "@/components/site/Header";
import { WhatsappButton } from "@/components/site/WhatsappButton";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Lumine Atelier | Minimalist Takı Butiği",
  description:
    "Lumine Atelier, zarif ve minimalist takılarıyla günlük şıklığı yeniden yorumlayan bir tasarım butiği.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body
        className={`${dmSans.variable} antialiased bg-stone-50 text-stone-900`}
      >
        <CartProvider>
          <Header />
          {children}
          <CartDrawer />
          <WhatsappButton />
        </CartProvider>
      </body>
    </html>
  );
}

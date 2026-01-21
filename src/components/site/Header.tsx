"use client";

import Link from "next/link";
import { CartButton } from "@/components/cart/CartButton";

export function Header() {
  return (
    <header className="border-b border-stone-200/70 bg-white/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-300 via-amber-200 to-rose-200 shadow-sm" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-medium tracking-[0.28em] text-stone-500">
              LUMINE
            </span>
            <span className="text-xs uppercase tracking-[0.25em] text-stone-400">
              Atelier
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-stone-500 md:flex">
          <a href="/#new" className="transition hover:text-stone-900">
            Yeni Gelenler
          </a>
          <a href="/#story" className="transition hover:text-stone-900">
            Hikayemiz
          </a>
          <a href="/#contact" className="transition hover:text-stone-900">
            İletişim
          </a>
        </nav>

        <CartButton />
      </div>
    </header>
  );
}


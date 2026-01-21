"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";
import { Lock, Plus, Save } from "lucide-react";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const saved = sessionStorage.getItem("lumine_admin_authed");
    if (saved === "1") setAuthed(true);
  }, []);

  const headers = useMemo(() => {
    return {
      "Content-Type": "application/json",
      "x-admin-password": password || "admin123",
    };
  }, [password]);

  const fetchProducts = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products", { headers });
      if (!res.ok) throw new Error("Giriş başarısız veya ürünler okunamadı.");
      const data = await res.json();
      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch (e: any) {
      setError(e?.message || "Hata");
    } finally {
      setLoading(false);
    }
  };

  const saveProducts = async () => {
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "PUT",
        headers,
        body: JSON.stringify({ products }),
      });
      if (!res.ok) throw new Error("Kaydetme başarısız.");
    } catch (e: any) {
      setError(e?.message || "Hata");
    } finally {
      setSaving(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthed(true);
    sessionStorage.setItem("lumine_admin_authed", "1");
    await fetchProducts();
  };

  useEffect(() => {
    if (authed && products.length === 0 && !loading) {
      // best effort initial load if user was authed earlier
      fetchProducts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed]);

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-stone-50 via-amber-50/40 to-purple-50 px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm space-y-5 rounded-3xl border border-stone-200/80 bg-white/80 p-6 shadow-xl shadow-purple-100/70"
        >
          <div className="space-y-2 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
              Admin
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
              Yönetim Paneli
            </h1>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.22em] text-stone-500">
              Şifre
            </label>
            <div className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 py-3">
              <Lock className="h-4 w-4 text-stone-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="admin123"
                className="w-full bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400"
              />
            </div>
            <p className="text-[11px] text-stone-500">
              Şimdilik demo şifre: <span className="font-semibold">admin123</span>
            </p>
          </div>

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-purple-200/60 transition hover:brightness-105"
          >
            Giriş Yap
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-amber-50/40 to-purple-50">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
              Admin
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Ürün Yönetimi
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setProducts((prev) => [
                  ...prev,
                  {
                    id: `yeni-urun-${Date.now()}`,
                    name: "Yeni Ürün",
                    price: 0,
                    description: "Kısa açıklama",
                    image: "/images/aurora-ring.svg",
                  },
                ]);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-700 shadow-sm transition hover:border-purple-200 hover:bg-purple-50"
            >
              <Plus className="h-4 w-4" />
              Yeni Ürün
            </button>
            <button
              type="button"
              onClick={saveProducts}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-amber-400 to-rose-400 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-purple-200/60 transition enabled:hover:brightness-105 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? "Kaydediliyor..." : "Kaydet"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </div>
        )}

        <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200/80 bg-white/80 shadow-sm ring-1 ring-white/70">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="border-b border-stone-200/80 bg-stone-50/70">
                <tr className="text-left text-xs font-medium uppercase tracking-[0.22em] text-stone-500">
                  <th className="px-5 py-4">Ürün</th>
                  <th className="px-5 py-4">ID (URL)</th>
                  <th className="px-5 py-4">Fiyat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200/70">
                {products.map((p, idx) => (
                  <tr key={p.id} className="align-top">
                    <td className="px-5 py-4">
                      <input
                        value={p.name}
                        onChange={(e) => {
                          const name = e.target.value;
                          setProducts((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, name } : x,
                            ),
                          );
                        }}
                        className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-purple-200"
                      />
                      <textarea
                        value={p.description}
                        onChange={(e) => {
                          const description = e.target.value;
                          setProducts((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, description } : x,
                            ),
                          );
                        }}
                        className="mt-2 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700 outline-none focus:border-purple-200"
                        rows={2}
                      />
                    </td>
                    <td className="px-5 py-4">
                      <input
                        value={p.id}
                        onChange={(e) => {
                          const id = e.target.value;
                          setProducts((prev) =>
                            prev.map((x, i) => (i === idx ? { ...x, id } : x)),
                          );
                        }}
                        className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-purple-200"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const id = slugify(p.name || "urun");
                          setProducts((prev) =>
                            prev.map((x, i) => (i === idx ? { ...x, id } : x)),
                          );
                        }}
                        className="mt-2 inline-flex rounded-full border border-stone-200 bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-700 transition hover:border-purple-200 hover:bg-purple-50"
                      >
                        İsimden üret
                      </button>
                      <div className="mt-2 text-[11px] text-stone-500">
                        Ürün URL: <span className="font-semibold">/urun/{p.id}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <input
                        type="number"
                        value={p.price}
                        onChange={(e) => {
                          const price = Number(e.target.value);
                          setProducts((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, price } : x,
                            ),
                          );
                        }}
                        className="w-40 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-purple-200"
                      />
                      <div className="mt-2 text-[11px] text-stone-500">
                        TL olarak gir.
                      </div>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td className="px-5 py-6 text-sm text-stone-600" colSpan={3}>
                      {loading ? "Yükleniyor..." : "Ürün bulunamadı."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}


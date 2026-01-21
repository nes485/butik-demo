import { NextResponse } from "next/server";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Product } from "@/lib/products";

const DATA_PATH = path.join(process.cwd(), "src", "lib", "products.data.json");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

async function requireAuth(request: Request) {
  const header = request.headers.get("x-admin-password");
  return header === ADMIN_PASSWORD;
}

async function readProducts(): Promise<Product[]> {
  const raw = await readFile(DATA_PATH, "utf8");
  const parsed = JSON.parse(raw) as Product[];
  return Array.isArray(parsed) ? parsed : [];
}

async function saveProducts(products: Product[]) {
  await writeFile(DATA_PATH, JSON.stringify(products, null, 2) + "\n", "utf8");
}

export async function GET(request: Request) {
  if (!(await requireAuth(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const products = await readProducts();
  return NextResponse.json({ products });
}

export async function PUT(request: Request) {
  if (!(await requireAuth(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const products = Array.isArray(body.products) ? (body.products as Product[]) : [];
  await saveProducts(products);
  return NextResponse.json({ ok: true, products });
}


import { readFile } from "node:fs/promises";
import path from "node:path";

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
};

const DATA_PATH = path.join(process.cwd(), "src", "lib", "products.data.json");

function normalizeId(value: string | null | undefined) {
  if (!value) return "";
  return value
    .toLowerCase()
    .trim()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function getProducts(): Promise<Product[]> {
  const raw = await readFile(DATA_PATH, "utf8");
  const parsed = JSON.parse(raw) as Product[];
  if (!Array.isArray(parsed)) return [];
  return parsed.map((p) => ({
    ...p,
    id: normalizeId(p.id),
  }));
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const list = await getProducts();
  const target = normalizeId(id);
  if (!target) return undefined;
  return list.find((p) => normalizeId(p.id) === target);
}


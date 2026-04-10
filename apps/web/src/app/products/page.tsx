"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Product = {
  id: number;
  documentId?: string;
  title?: string;
  publishedAt?: string | null;
};

type StrapiListResponse<T> = {
  data: T[];
  meta?: unknown;
  error?: unknown;
};

type V4Entity<T> = { id: number; attributes: T; documentId?: string };

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeProduct(entity: unknown): Product | null {
  if (!isObject(entity)) return null;
  const id = entity.id;
  if (typeof id !== "number") return null;

  if ("attributes" in entity && isObject(entity.attributes)) {
    const attrs = entity.attributes as Record<string, unknown>;
    const title = typeof attrs.title === "string" ? attrs.title : undefined;
    const publishedAt =
      typeof attrs.publishedAt === "string" || attrs.publishedAt === null
        ? (attrs.publishedAt as string | null)
        : undefined;
    const documentId =
      typeof (entity as V4Entity<unknown>).documentId === "string"
        ? (entity as V4Entity<unknown>).documentId
        : undefined;

    return { id, documentId, title, publishedAt };
  }

  const title = typeof entity.title === "string" ? entity.title : undefined;
  const publishedAt =
    typeof entity.publishedAt === "string" || entity.publishedAt === null
      ? (entity.publishedAt as string | null)
      : undefined;
  const documentId = typeof entity.documentId === "string" ? entity.documentId : undefined;

  return { id, documentId, title, publishedAt };
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/products?status=published&sort[0]=createdAt:desc&pagination[pageSize]=100")
      .then((res) => res.json() as Promise<StrapiListResponse<unknown>>)
      .then((json) => {
        if (cancelled) return;
        const normalized = (json.data ?? [])
          .map((x) => normalizeProduct(x))
          .filter((x): x is Product => x !== null);
        setProducts(normalized);
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : "请求失败");
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const emptyState = useMemo(() => {
    if (loading) return "加载中...";
    if (error) return `请求失败：${error}`;
    return "暂无产品数据（或接口 403）。请到 Strapi 后台：Settings → Users & Permissions → Roles → Public，给 product 勾选 find/findOne 权限后再刷新。";
  }, [loading, error]);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-emerald-700">HELZ</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Products
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">
              数据来自 Strapi：/api/products
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
          >
            返回首页
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-zinc-200/70 bg-zinc-50 p-6 text-sm text-zinc-700">
            {emptyState}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p.documentId ?? p.id}
                className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm"
              >
                <div className="text-xs text-zinc-500">ID: {p.id}</div>
                <div className="mt-2 text-base font-semibold text-zinc-900">
                  {p.title?.trim() || `Product #${p.id}`}
                </div>
                <div className="mt-3 text-xs text-zinc-500">
                  {p.publishedAt ? "Published" : "Draft"}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

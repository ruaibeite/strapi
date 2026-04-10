type StrapiMeta = {
  pagination?: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
};

type StrapiListResponse<T> = {
  data: T[];
  meta?: StrapiMeta;
  error?: unknown;
};

type StrapiSingleResponse<T> = {
  data: T | null;
  meta?: StrapiMeta;
  error?: unknown;
};

type StrapiV4Entity<T> = {
  id: number;
  attributes: T;
  documentId?: string;
};

type StrapiV5Entity<T> = T & {
  id: number;
  documentId?: string;
};

type ProductAttributes = {
  title?: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string | null;
};

export type Product = ProductAttributes & {
  id: number;
  documentId?: string;
};

function getStrapiBaseUrl() {
  const url =
    process.env.STRAPI_URL ??
    process.env.NEXT_PUBLIC_STRAPI_URL ??
    "http://localhost:1337";
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

function withQuery(url: URL, query?: Record<string, string | number | boolean>) {
  if (!query) return url;
  Object.entries(query).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });
  return url;
}

async function strapiFetch<T>(
  path: string,
  options?: {
    query?: Record<string, string | number | boolean>;
    init?: RequestInit;
  },
): Promise<T> {
  const baseUrl = getStrapiBaseUrl();
  const url = new URL(path.startsWith("/") ? path : `/${path}`, baseUrl);
  withQuery(url, options?.query);

  const headers = new Headers(options?.init?.headers);
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const token = process.env.STRAPI_TOKEN;
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(url.toString(), {
    ...options?.init,
    headers,
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(
      `Strapi request failed: ${res.status} ${res.statusText}${
        text ? ` - ${text}` : ""
      }`,
    );
  }

  return (await res.json()) as T;
}

function isV4Entity<T extends Record<string, unknown>>(
  entity: unknown,
): entity is StrapiV4Entity<T> {
  if (!entity || typeof entity !== "object") return false;
  return "id" in entity && "attributes" in entity;
}

function normalizeEntity<T extends Record<string, unknown>>(
  entity: StrapiV4Entity<T> | StrapiV5Entity<T>,
): StrapiV5Entity<T> {
  if (isV4Entity<T>(entity)) {
    const attributes = entity.attributes ?? ({} as T);
    return {
      id: entity.id,
      documentId: entity.documentId,
      ...attributes,
    };
  }
  return entity;
}

export async function getProducts(options?: {
  page?: number;
  pageSize?: number;
  status?: "published" | "draft";
}) {
  const page = options?.page ?? 1;
  const pageSize = options?.pageSize ?? 20;
  const status = options?.status ?? "published";

  const res = await strapiFetch<
    StrapiListResponse<StrapiV4Entity<ProductAttributes> | StrapiV5Entity<ProductAttributes>>
  >(
    "/api/products",
    {
      query: {
        status,
        "pagination[page]": page,
        "pagination[pageSize]": pageSize,
        "sort[0]": "createdAt:desc",
        "fields[0]": "title",
        "fields[1]": "createdAt",
        "fields[2]": "updatedAt",
        "fields[3]": "publishedAt",
      },
    },
  );

  return (res.data ?? []).map((x) => normalizeEntity(x));
}

export async function getProductById(id: number, options?: { status?: "published" | "draft" }) {
  const status = options?.status ?? "published";
  const res = await strapiFetch<
    StrapiSingleResponse<StrapiV4Entity<ProductAttributes> | StrapiV5Entity<ProductAttributes>>
  >(
    `/api/products/${id}`,
    {
      query: {
        status,
        "fields[0]": "title",
        "fields[1]": "createdAt",
        "fields[2]": "updatedAt",
        "fields[3]": "publishedAt",
      },
    },
  );

  return res.data ? normalizeEntity(res.data) : null;
}

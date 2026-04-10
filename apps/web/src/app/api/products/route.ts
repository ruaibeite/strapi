import { NextResponse } from "next/server";

export const revalidate = 30;

function getStrapiBaseUrl() {
  const url =
    process.env.STRAPI_URL ??
    process.env.NEXT_PUBLIC_STRAPI_URL ??
    "http://localhost:1337";
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export async function GET(request: Request) {
  const baseUrl = getStrapiBaseUrl();
  const reqUrl = new URL(request.url);
  const upstreamUrl = new URL("/api/products", baseUrl);

  reqUrl.searchParams.forEach((value, key) => {
    upstreamUrl.searchParams.set(key, value);
  });

  const headers = new Headers();
  headers.set("Accept", "application/json");

  const token = process.env.STRAPI_TOKEN;
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(upstreamUrl.toString(), {
    headers,
    next: { revalidate },
  });

  const body = await res.text();
  const contentType = res.headers.get("content-type") ?? "application/json";

  return new NextResponse(body, {
    status: res.status,
    headers: {
      "content-type": contentType,
    },
  });
}


import { NextResponse } from "next/server";

function getStrapiBaseUrl() {
  const url =
    process.env.STRAPI_URL ??
    process.env.NEXT_PUBLIC_STRAPI_URL ??
    "http://localhost:1337";
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export async function POST(request: Request) {
  const baseUrl = getStrapiBaseUrl();
  const upstreamUrl = new URL("/api/contact-inquiries", baseUrl);

  const body = await request.text();

  const headers = new Headers();
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");

  const token = process.env.STRAPI_TOKEN;
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(upstreamUrl.toString(), {
    method: "POST",
    headers,
    body,
  });

  const resBody = await res.text();
  const contentType = res.headers.get("content-type") ?? "application/json";

  return new NextResponse(resBody, {
    status: res.status,
    headers: { "content-type": contentType },
  });
}


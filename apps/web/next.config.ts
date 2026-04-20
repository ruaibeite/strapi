import type { NextConfig } from "next";

function getStrapiHostname() {
  const raw =
    process.env.STRAPI_URL ??
    process.env.NEXT_PUBLIC_STRAPI_URL ??
    "http://localhost:1337";

  const value = raw.trim();
  const protocol = value.startsWith("https://") ? "https" : "http";
  const withoutProtocol = value.replace(/^https?:\/\//, "");
  const hostPort = (withoutProtocol.split("/")[0] ?? "").trim();
  const [hostnamePart, portPart] = hostPort.split(":");
  const hostname = hostnamePart || "localhost";
  const port =
    portPart && portPart.length > 0
      ? portPart
      : hostname === "localhost"
        ? "1337"
        : undefined;

  return { hostname, protocol, port } as const;
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "1337", pathname: "/**" },
      { ...getStrapiHostname(), pathname: "/**" },
    ],
  },
};

export default nextConfig;

import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default async function Icon() {
  const logoPath = path.join(process.cwd(), "src", "app", "logo.png");
  const logoData = await readFile(logoPath);
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow:
            "0 10px 30px rgba(16, 185, 129, 0.15), 0 2px 8px rgba(24, 24, 27, 0.08)",
          border: "1px solid rgba(228, 228, 231, 0.8)",
        }}
      >
        <img
          src={logoSrc}
          alt=""
          style={{
            width: 52,
            height: 52,
            objectFit: "contain",
          }}
        />
      </div>
    </div>,
    size,
  );
}

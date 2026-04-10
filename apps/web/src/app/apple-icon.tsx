import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default async function AppleIcon() {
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
          width: 160,
          height: 160,
          borderRadius: 40,
          background: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow:
            "0 18px 46px rgba(16, 185, 129, 0.16), 0 3px 10px rgba(24, 24, 27, 0.10)",
          border: "1px solid rgba(228, 228, 231, 0.9)",
        }}
      >
        <img
          src={logoSrc}
          alt=""
          style={{
            width: 140,
            height: 140,
            objectFit: "contain",
          }}
        />
      </div>
    </div>,
    size,
  );
}

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Open Student — xorijda öqişga mustaqil ariza topşiriş uçun özbekça qöllanmalar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const passport = await readFile(join(process.cwd(), "app/icon.svg"), "base64");
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        color: "#111111",
        padding: "52px 60px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "-1.5px",
          }}
        >
          <img alt="" src={`data:image/svg+xml;base64,${passport}`} width={56} height={56} />
          Open Student
        </div>
        <div style={{ fontSize: 24, color: "#555555" }}>
          Özbekça qöllanmalar
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 86,
          lineHeight: 1.08,
          fontWeight: 700,
          letterSpacing: "-4px",
        }}
      >
        <div>Xorijda öqimoqçimisiz?</div>
        <div>Arizani özingiz topşiring.</div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ fontSize: 30 }}>Latviya, Polşa va Malayziya</div>
        <div
          style={{
            display: "flex",
            background: "#224fc4",
            color: "white",
            padding: "16px 24px",
            fontSize: 24,
          }}
        >
          Qöllanmani tanlang
        </div>
      </div>
    </div>,
    size,
  );
}

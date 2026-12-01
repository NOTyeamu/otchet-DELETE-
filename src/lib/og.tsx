import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

interface Options {
  title: string;
  subtitle: string;
  badge?: string;
  accent?: [string, string];
}

async function loadFonts() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [latin, cyrillic] = await Promise.all([
    readFile(join(dir, "onest-latin-600-normal.woff")),
    readFile(join(dir, "onest-cyrillic-600-normal.woff")),
  ]);
  return [latin, cyrillic].map((data) => ({ name: "Onest", data, weight: 600 as const, style: "normal" as const }));
}

/** Shared Open Graph card: used by the site-wide image and by every program page. */
export async function renderOgImage({ title, subtitle, badge, accent = ["#c6f432", "#22c55e"] }: Options) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0b0f",
          color: "#f5f5f0",
          fontFamily: "Onest",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -160,
            width: 720,
            height: 720,
            borderRadius: 720,
            background: `radial-gradient(circle, ${accent[0]}55, transparent 65%)`,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30 }}>
          <div style={{ width: 52, height: 52, borderRadius: 15, background: "#c6f432" }} />
          {site.shortName}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <div style={{ fontSize: 104, letterSpacing: -4, lineHeight: 1 }}>{title}</div>
            {badge && (
              <div
                style={{
                  fontSize: 34,
                  padding: "8px 22px",
                  borderRadius: 100,
                  color: "#12180a",
                  background: `linear-gradient(135deg, ${accent[0]}, ${accent[1]})`,
                }}
              >
                {badge}
              </div>
            )}
          </div>
          <div style={{ fontSize: 40, color: "#a3a3ad", maxWidth: 940, lineHeight: 1.25 }}>{subtitle}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await loadFonts() },
  );
}

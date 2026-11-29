import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Satori cannot read CSS variables, so the palette is restated from globals.css.
const color = {
  bg: "#14120f",
  ink: "#f2ede3",
  faint: "#857c6c",
  accent: "#c9a882",
};

// Static instances, not the variable TTF — Satori cannot parse variable fonts.
// Read from disk rather than fetched at build time: no network, no flaky deploys.
const asset = (file: string) => fs.readFileSync(path.join(process.cwd(), "assets", file));

type Card = {
  /** Small caps line at the top, e.g. "SENIOR PRODUCT ENGINEER · GUADALAJARA". */
  eyebrow: string;
  /** The headline. The accent part, if any, renders italic in the accent color. */
  title: string;
  accent?: string;
  /** Bottom-left signature. */
  signature: string;
  /** Bottom-right measured quantities, rendered in the accent color. */
  metrics: readonly string[];
};

/**
 * The site has no images, so its social cards are typography rendered to one.
 * Same palette, same restraint, same rule: accent means a measured quantity
 * or the thesis.
 */
export function renderOgCard({ eyebrow, title, accent, signature, metrics }: Card) {
  const titleSize = title.length + (accent?.length ?? 0) > 70 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: color.bg,
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, color: color.faint, letterSpacing: "0.16em" }}>
            {eyebrow.toUpperCase()}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 40,
              fontSize: titleSize,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              fontFamily: "Fraunces",
            }}
          >
            <div style={{ color: color.ink }}>{title}</div>
            {accent && <div style={{ color: color.accent, fontStyle: "italic" }}>{accent}</div>}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 30, color: color.ink }}>{signature}</div>
          {/* "→" is not in the Fraunces file, so Satori draws it from a fallback font with
              different metrics. A fixed line box per item keeps the row on one line visually. */}
          <div style={{ display: "flex", alignItems: "center", gap: 30, fontSize: 24, color: color.accent }}>
            {metrics.flatMap((m, i) => [
              ...(i > 0 ? [<div key={`dot-${m}`} style={{ display: "flex", height: 30, alignItems: "center", color: color.faint }}>·</div>] : []),
              <div key={m} style={{ display: "flex", height: 30, alignItems: "center" }}>{m}</div>,
            ])}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Fraunces", data: asset("Fraunces-Light.ttf"), style: "normal", weight: 300 },
        { name: "Fraunces", data: asset("Fraunces-LightItalic.ttf"), style: "italic", weight: 300 },
      ],
    },
  );
}

import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/site.config";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static instances, not the variable TTF — Satori cannot parse variable fonts.
// Read from disk rather than fetched at build time: no network, no flaky deploys.
const asset = (file: string) => fs.readFileSync(path.join(process.cwd(), "assets", file));
const fraunces = asset("Fraunces-Light.ttf");
const frauncesItalic = asset("Fraunces-LightItalic.ttf");

/**
 * The site has no images, so its social card is typography rendered to one.
 * Same palette, same restraint.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#14120f",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, color: "#6d6558", letterSpacing: "0.16em" }}>
            {`${site.role.toUpperCase()} · ${site.location.toUpperCase()}`}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 40,
              fontSize: 82,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              fontFamily: "Fraunces",
            }}
          >
            <div style={{ color: "#f2ede3" }}>Ten years making software</div>
            <div style={{ color: "#c9a882", fontStyle: "italic" }}>that holds up.</div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 30, color: "#f2ede3" }}>{site.name}</div>
          <div style={{ display: "flex", gap: 30, fontSize: 24, color: "#c9a882" }}>
            <div>8s → 500ms</div>
            <div style={{ color: "#857c6c" }}>·</div>
            <div>$10M CAD/mo</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, style: "normal", weight: 300 },
        { name: "Fraunces", data: frauncesItalic, style: "italic", weight: 300 },
      ],
    },
  );
}

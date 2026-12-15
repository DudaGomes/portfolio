import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { SITE } from "@/content/site";
import type { Locale } from "@/i18n/config";

const NAVY = "#1c2544";
const CREAM = "#efe7da";
const CORAL = "#ff7a59";

/** Same shape as src/app/icon.svg, cropped to the asterisk. */
const ASTERISK =
  "M13.40 5.50L18.60 5.50L17.80 12.88L23.79 8.50L26.39 13.00L19.60 16.00L26.39 19.00L23.79 23.50L17.80 19.12L18.60 26.50L13.40 26.50L14.20 19.12L8.21 23.50L5.61 19.00L12.40 16.00L5.61 13.00L8.21 8.50L14.20 12.88Z";

/** Each headline fills the frame: the PT lines are longer, so they are set smaller. */
const HEADLINE_SIZE: Record<Locale, number> = { en: 160, pt: 148 };

/** Link preview image: the hero headline on the site's flat navy. */
export function renderOgImage(locale: Locale): ImageResponse {
  const { lead, words, tail } = getDictionary(locale).hero;
  const headlineSize = HEADLINE_SIZE[locale];
  const asteriskSize = headlineSize * 0.75;

  // the default font has a single weight: a stroke of the same color makes it bold
  const line = (text: string, color: string) => (
    <div style={{ color, WebkitTextStroke: `6px ${color}` }}>{text.toUpperCase()}</div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px 52px",
          background: NAVY,
        }}
      >
        <div style={{ color: CREAM, fontSize: 32, lineHeight: 1, letterSpacing: 8 }}>
          {SITE.name.toUpperCase()}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: headlineSize,
            lineHeight: 0.92,
            letterSpacing: 1,
          }}
        >
          {line(lead, CREAM)}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {line(words[0], CORAL)}
            <svg width={asteriskSize} height={asteriskSize} viewBox="5.5 5.5 21 21">
              <path fill={CORAL} d={ASTERISK} />
            </svg>
          </div>
          {line(tail, CREAM)}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

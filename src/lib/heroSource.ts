/**
 * Transparent video needs a different file per engine: WebKit only supports alpha in HEVC,
 * the others only in VP9 WebM. Every iPhone and iPad browser is WebKit, whatever its name.
 */
export function pickHeroSource(ua: string, maxTouchPoints: number): "hevc" | "webm" {
  if (/iPhone|iPad|iPod/.test(ua)) return "hevc";
  // iPadOS sends a Mac user agent, but no Mac has a touch screen.
  if (ua.includes("Macintosh") && maxTouchPoints > 1) return "hevc";
  if (ua.includes("Safari") && !/Chrome|Chromium|Edg|Firefox|OPR|Android/.test(ua)) return "hevc";
  return "webm";
}

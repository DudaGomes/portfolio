import { describe, expect, it } from "vitest";
import { pickHeroSource } from "@/lib/heroSource";

const WEBKIT = "AppleWebKit/605.1.15 (KHTML, like Gecko)";
const BLINK = "AppleWebKit/537.36 (KHTML, like Gecko)";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X)";
const MAC_UA_WITH_EDGIOS = `${MAC} ${WEBKIT} Version/17.0 EdgiOS/131.0 Safari/605.1.15`;

describe("pickHeroSource", () => {
  it.each([
    ["macOS Safari 18", `${MAC} ${WEBKIT} Version/18.1 Safari/605.1.15`, 0, "hevc"],
    ["macOS Chrome", `${MAC} ${BLINK} Chrome/131.0.0.0 Safari/537.36`, 0, "webm"],
    ["macOS Edge", `${MAC} ${BLINK} Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0`, 0, "webm"],
    [
      "macOS Firefox",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:133.0) Gecko/20100101 Firefox/133.0",
      0,
      "webm",
    ],
    ["iPhone Safari", `${IPHONE} ${WEBKIT} Version/18.1 Mobile/15E148 Safari/604.1`, 5, "hevc"],
    ["iPhone Chrome", `${IPHONE} ${WEBKIT} CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1`, 5, "hevc"],
    [
      "iPhone Edge",
      `${IPHONE} ${WEBKIT} Version/18.0 EdgiOS/131.0.2903.68 Mobile/15E148 Safari/604.1`,
      5,
      "hevc",
    ],
    ["iPhone Firefox", `${IPHONE} ${WEBKIT} FxiOS/133.0 Mobile/15E148 Safari/605.1.15`, 5, "hevc"],
    ["iPad with a Mac Safari UA", `${MAC} ${WEBKIT} Version/18.1 Safari/605.1.15`, 5, "hevc"],
    [
      "Android Chrome",
      `Mozilla/5.0 (Linux; Android 10; K) ${BLINK} Chrome/131.0.0.0 Mobile Safari/537.36`,
      5,
      "webm",
    ],
    [
      "Windows Chrome",
      `Mozilla/5.0 (Windows NT 10.0; Win64; x64) ${BLINK} Chrome/131.0.0.0 Safari/537.36`,
      0,
      "webm",
    ],
    ["empty string", "", 0, "webm"],
    ["iPad Edge with a Mac UA", MAC_UA_WITH_EDGIOS, 5, "hevc"],
    ["the same Edge UA without touch", MAC_UA_WITH_EDGIOS, 0, "webm"],
  ] as const)("%s", (_name, ua, maxTouchPoints, expected) => {
    expect(pickHeroSource(ua, maxTouchPoints)).toBe(expected);
  });
});

import { expect, test } from "@playwright/test";

const MAX_SCRIPT_BYTES = 150_000;

test.skip(
  ({ browserName, isMobile }) => browserName !== "chromium" || isMobile,
  "the download is the same in every browser",
);

test("the home page downloads little JavaScript", async ({ page }) => {
  // a script from the cache would count as zero bytes
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  await page.goto("/", { waitUntil: "networkidle" });

  const scripts = await page.evaluate(() =>
    (performance.getEntriesByType("resource") as PerformanceResourceTiming[])
      .filter(({ name }) => new URL(name).pathname.endsWith(".js"))
      .map(({ name, transferSize }) => ({ name, transferSize })),
  );
  expect(scripts.length).toBeGreaterThan(0);
  expect(scripts.filter(({ transferSize }) => transferSize === 0)).toEqual([]);

  const total = scripts.reduce((sum, { transferSize }) => sum + transferSize, 0);
  test.info().annotations.push({ type: "JavaScript", description: `${total} bytes` });
  expect(total).toBeLessThan(MAX_SCRIPT_BYTES);
});

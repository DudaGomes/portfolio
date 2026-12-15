import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { en } from "../../src/content/en";
import { pt } from "../../src/content/pt";

const PAGES = ["/", "/pt", "/creative", "/pt/creative", "/does-not-exist"];

/** What axe found, with the elements it found it in, so a failure says where to look. */
async function violations(page: Page, axe: AxeBuilder) {
  await page.evaluate(() => document.fonts.ready);
  const { violations } = await axe.analyze();
  return violations.map(({ id, impact, nodes }) => ({
    id,
    impact,
    nodes: nodes.map(({ target, any }) => `${target.join(" ")}: ${any[0]?.message ?? ""}`),
  }));
}

for (const path of PAGES) {
  test(`${path} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(path);
    const found = await violations(
      page,
      new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]),
    );
    expect(found.filter(({ impact }) => impact === "serious" || impact === "critical")).toEqual([]);
  });

  test(`${path} has all its content inside landmarks`, async ({ page }) => {
    await page.goto(path);
    expect(await violations(page, new AxeBuilder({ page }).withRules(["region"]))).toEqual([]);
  });
}

test("the floating nav stays readable over a white screenshot", async ({ page }) => {
  await page.goto("/");
  // axe can't judge text over an image, so put plain white there
  await page.addStyleTag({
    content: "main { visibility: hidden } html, body { background: white !important }",
  });
  const axe = new AxeBuilder({ page }).include("nav").withRules(["color-contrast"]);
  expect(await violations(page, axe)).toEqual([]);
});

for (const { path, name } of [
  { path: "/creative", name: en.creative.back },
  { path: "/pt/creative", name: pt.creative.back },
  { path: "/does-not-exist", name: en.notFound.back },
]) {
  test(`the back link on ${path} is easy to tap`, async ({ page }) => {
    await page.goto(path);
    const box = await page.getByRole("link", { name }).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(24);
  });
}

test("the link on the 404 page looks like a link", async ({ page }) => {
  await page.goto("/does-not-exist");
  const link = page.getByRole("link", { name: en.notFound.back });
  await expect(link).toHaveCSS("color", "rgb(239, 231, 218)");
  await expect(link).toHaveCSS("border-bottom", "1px solid rgb(255, 122, 89)");
});

test.describe("keyboard", () => {
  test.skip(
    ({ browserName, isMobile }) => browserName !== "chromium" || isMobile,
    "Safari only tabs to links if told to, and phones have no Tab key",
  );

  /**
   * The focused element, its position among the links and buttons on display, and whether it can be
   * seen: on screen, uncovered and outlined.
   */
  function focused(page: Page) {
    return page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const { left, right, top, bottom } = el.getBoundingClientRect();
      const middle = (left + right) / 2;
      const { outlineStyle, outlineWidth } = getComputedStyle(el);
      const stops = [...document.querySelectorAll("a, button")].filter(
        (stop) => stop.getClientRects().length > 0,
      );
      return {
        index: stops.indexOf(el),
        href: el.getAttribute("href"),
        visible: [top + 2, (top + bottom) / 2, bottom - 2].every((y) =>
          el.contains(document.elementFromPoint(middle, y)),
        ),
        outlined: outlineStyle === "solid" && parseFloat(outlineWidth) >= 2,
      };
    });
  }

  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    test(`focus moves one visible element at a time at ${width}x${height}`, async ({ page }) => {
      test.slow();
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const stops = await page
        .locator("a, button")
        .evaluateAll((all) => all.filter((el) => el.getClientRects().length > 0).length);

      for (const key of ["Tab", "Shift+Tab"]) {
        for (let stop = 0; stop < stops; stop++) {
          // going back starts from the last element
          if (key === "Tab" || stop > 0) await page.keyboard.press(key);
          const index = key === "Tab" ? stop : stops - 1 - stop;
          // the page may still be scrolling to it
          await expect
            .poll(() => focused(page), { message: `${key} ${stop}`, timeout: 15_000 })
            .toMatchObject({ index, visible: true, outlined: true });
        }
      }
    });
  }

  test("going back to an element behind the nav brings it into view", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 400 });
    await page.goto("/");
    const socials = page.locator("#contact ul a");
    await page.locator("#contact a").last().focus();
    await socials.last().evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - 10, behavior: "instant" });
    });
    await page.keyboard.press("Shift+Tab");
    await expect(socials.last()).toBeFocused();
    await expect.poll(() => focused(page)).toMatchObject({ visible: true });
  });

  test("focusing the nav does not scroll the page", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo({ top: 2000, behavior: "instant" }));
    await page.locator("nav a").last().focus();
    await page.keyboard.press("Shift+Tab");
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => window.scrollY)).toBe(2000);
  });
});

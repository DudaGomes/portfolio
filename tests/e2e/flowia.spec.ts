import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { en } from "../../src/content/en";
import { pt } from "../../src/content/pt";

const demo = (page: Page) => page.locator("#flowia [data-play], #flowia > div:last-child").first();

for (const [path, dict] of [
  ["/", en],
  ["/pt", pt],
] as const) {
  test(`the example conversation plays when it scrolls into view on ${path}`, async ({ page }) => {
    await page.goto(path);
    const { turns, card } = dict.work.flowia.demo;
    const last = page.getByText(turns.at(-1)!.text).locator("xpath=ancestor::li[1]");
    await expect(demo(page)).toHaveAttribute("data-play", "waiting");
    await expect(last).toHaveCSS("opacity", "0");

    await demo(page).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(demo(page)).toHaveAttribute("data-play", "running");
    await expect(last).toHaveCSS("opacity", "1", { timeout: 10_000 });
    await expect(page.locator("#flowia").getByText(card)).toHaveCSS("transform", "none");
  });
}

test("the example conversation is complete from the start with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(demo(page)).toHaveAttribute("data-play", "waiting");
  for (const turn of await page.locator("#flowia [data-from]").all()) {
    await expect(turn).toHaveCSS("opacity", "1");
  }
  await expect(page.getByText(en.work.flowia.demo.card)).toHaveCSS("transform", "none");

  // only here: anywhere else the messages may still be invisible, and axe skips those
  const { violations } = await new AxeBuilder({ page })
    .include("#flowia")
    .withRules(["color-contrast"])
    .analyze();
  expect(violations).toEqual([]);
});

test("the example conversation also plays at 400% zoom", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 256 });
  await page.goto("/");
  await expect(demo(page)).toHaveAttribute("data-play", "waiting");
  await demo(page).evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(demo(page)).toHaveAttribute("data-play", "running");
});

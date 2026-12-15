import { expect, test } from "@playwright/test";
import { en } from "../../src/content/en";
import { pt } from "../../src/content/pt";

for (const { path, dict } of [
  { path: "/", dict: en.contact },
  { path: "/pt", dict: pt.contact },
]) {
  test(`a refused copy does not push down the email it points to on ${path}`, async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: () => Promise.reject(new Error("refused")) },
      });
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const emailTop = () =>
      page.locator("#contact-email").evaluate((el) => {
        const contact = document.getElementById("contact")!;
        return el.getBoundingClientRect().top - contact.getBoundingClientRect().top;
      });

    const before = await emailTop();
    await page.getByRole("button", { name: dict.copy }).click();
    await expect(page.getByRole("button", { name: dict.copyFailed })).toBeVisible();
    expect(await emailTop()).toBeLessThan(before + 1);
  });
}

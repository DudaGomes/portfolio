import { expect, test } from "@playwright/test";
import { en } from "../../src/content/en";
import { pt } from "../../src/content/pt";
import { homeHref, SECTION_IDS } from "../../src/i18n/config";

for (const { locale, path, dict } of [
  { locale: "en", path: "/creative", dict: en },
  { locale: "pt", path: "/pt/creative", dict: pt },
] as const) {
  test(`${path} says it is coming soon and leads back home`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(dict.creative.title[1]);
    await expect(page.getByRole("link", { name: dict.creative.email })).toHaveAttribute(
      "href",
      "mailto:eduardafariasgo@gmail.com",
    );
    await expect(page.getByRole("link", { name: dict.creative.back })).toHaveAttribute(
      "href",
      homeHref(locale),
    );
  });

  test(`the nav on ${path} links to the sections of the home page`, async ({ page }) => {
    await page.goto(path);
    const nav = page.getByRole("navigation", { name: dict.nav.sections });
    for (const id of SECTION_IDS) {
      await expect(nav.locator(`[data-section="${id}"]`)).toHaveAttribute(
        "href",
        homeHref(locale, id),
      );
    }
  });
}

test("the contact section leads to the creative page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "see my creative work" }).click();
  await expect(page).toHaveURL(/\/creative$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Coming soon");
});

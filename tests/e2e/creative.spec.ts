import { expect, test } from "@playwright/test";
import { en } from "../../src/content/en";
import { pt } from "../../src/content/pt";
import { homeHref, SECTION_IDS } from "../../src/i18n/config";
import { settledTop } from "./helpers/scroll";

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

// a section link leaves a history entry that the router knows nothing about
for (const { path, dict } of [
  { path: "/", dict: en },
  { path: "/pt", dict: pt },
]) {
  for (const from of ["nav", "hero"] as const) {
    test(`Back from the creative page returns to the contact section of ${path} after using the ${from} link`, async ({
      page,
    }) => {
      await page.goto(path);
      const link =
        from === "nav"
          ? page
              .getByRole("navigation", { name: dict.nav.sections })
              .getByRole("link", { name: dict.nav.contact })
          : page.getByRole("link", { name: dict.hero.ctaContact });
      await link.click();
      await settledTop(page, "contact");

      await page.getByRole("link", { name: dict.contact.creativeLink }).click();
      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toContainText(dict.creative.title[1]);

      await page.goBack();
      await expect(page).toHaveURL(new RegExp(`${path}#contact$`));
      await expect(page).toHaveTitle(dict.meta.title);
      await expect(heading).toHaveAccessibleName(dict.hero.ariaLabel);
      await settledTop(page, "contact");
      await expect(page.locator("#contact")).toBeInViewport();
    });
  }
}

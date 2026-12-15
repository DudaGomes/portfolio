import { expect, test, type Page } from "@playwright/test";
import { en } from "../../src/content/en";
import { SECTION_IDS } from "../../src/i18n/config";

test.skip(({ isMobile }) => isMobile, "desktop nav only");

function sectionsNav(page: Page) {
  return page.getByRole("navigation", { name: en.nav.sections });
}

function activeLink(page: Page) {
  return sectionsNav(page).locator('[aria-current="location"]');
}

/** How far the thumb's edges are from the active link's, in px. */
function thumbOffset(page: Page) {
  return sectionsNav(page).evaluate((nav) => {
    const thumb = nav.querySelector("[data-thumb]")?.getBoundingClientRect();
    const link = nav.querySelector('[aria-current="location"]')?.getBoundingClientRect();
    if (!thumb || !link || thumb.width === 0) return Infinity;
    return Math.max(Math.abs(thumb.left - link.left), Math.abs(thumb.right - link.right));
  });
}

function sectionTop(page: Page, id: string) {
  return page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
}

/** Waits until the page has scrolled to the section and stopped, then returns its top. */
async function settledTop(page: Page, id: string) {
  const limit = await page.evaluate(() => window.innerHeight * 0.35);
  let previous = Infinity;
  await expect
    .poll(async () => {
      const top = await sectionTop(page, id);
      const settled = top < limit && top === previous;
      previous = top;
      return settled;
    })
    .toBe(true);
  return previous;
}

test("highlights the section being viewed", async ({ page }) => {
  await page.goto("/");
  for (const id of SECTION_IDS) {
    await page
      .locator(`#${id}`)
      .evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await expect(activeLink(page)).toHaveText(en.nav[id]);
    await expect.poll(() => thumbOffset(page)).toBeLessThan(1);
  }
});

test("clicking a section link goes to that section", async ({ page }) => {
  await page.goto("/");
  await sectionsNav(page).getByRole("link", { name: en.nav.journey }).click();
  await expect(page).toHaveURL(/\/#journey$/);
  await expect(page.locator("#journey").getByRole("heading").first()).toBeInViewport();
  await expect(activeLink(page)).toHaveText(en.nav.journey);
});

test("deep link lands below nav", async ({ page }) => {
  await page.goto("/#journey");
  const top = await settledTop(page, "journey");
  const navBottom = await sectionsNav(page).evaluate((el) => el.getBoundingClientRect().bottom);
  expect(top).toBeGreaterThanOrEqual(navBottom - 1);
  expect(top).toBeLessThanOrEqual(navBottom + 60);
  await expect(activeLink(page)).toHaveText(en.nav.journey);
});

test("thumb follows the active link through font loading and resize", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => thumbOffset(page)).toBeLessThan(1);

  // below 900px the links get smaller
  await page.setViewportSize({ width: 800, height: 900 });
  await expect.poll(() => thumbOffset(page)).toBeLessThan(1);
});

test("language switch keeps section", async ({ page }) => {
  await page.goto("/");
  await page
    .locator("#contact")
    .evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(activeLink(page)).toHaveText(en.nav.contact);
  await page.getByRole("link", { name: "PT", exact: true }).click();
  await expect(page).toHaveURL(/\/pt#contact$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("#contact")).toBeInViewport();
});

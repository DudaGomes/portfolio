import { expect, type Page } from "@playwright/test";

function sectionTop(page: Page, id: string) {
  return page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
}

/** Waits until the page has scrolled to the section and stopped, then returns its top. */
export async function settledTop(page: Page, id: string) {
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

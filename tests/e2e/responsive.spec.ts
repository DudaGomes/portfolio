import { expect, test, type Page } from "@playwright/test";

const WIDTHS = [320, 375, 768, 1024, 1440];

async function open(page: Page, path: string, width: number) {
  await page.setViewportSize({ width, height: 800 });
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

/**
 * Elements and texts that stick out of the sides of the screen. `overflow-x: clip` cuts them off
 * without a scrollbar, so nothing else would show it.
 */
function cutOff(page: Page, width: number) {
  return page.evaluate((width) => {
    // the hero art bleeds on purpose, and the other two clip their own content
    const heroArt = document.querySelector('img[src*="poster"]')?.parentElement;
    const rotatingWord = document.querySelector("[data-rot-sizer]")?.parentElement;
    const screens = [...document.querySelectorAll("#work article img")].map((i) => i.parentElement);
    const excluded = [heroArt, rotatingWord, ...screens];
    const included = (node: Node) => !excluded.some((box) => box?.contains(node));

    const found: string[] = [];
    let checked = 0;
    const check = ({ left, right, width: ownWidth }: DOMRect, name: string) => {
      if (ownWidth === 0) return; // not displayed
      checked += 1;
      if (left < -1 || right > width + 1) found.push(`${name}: ${left} to ${right}`);
    };

    const selector = "h1, h2, h3, h4, p, a, button, li, img, #contact-email";
    for (const el of document.querySelectorAll(selector)) {
      if (included(el)) check(el.getBoundingClientRect(), `<${el.localName}> ${el.textContent}`);
    }
    // a box can fit while a long word inside it doesn't
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const text = texts.currentNode;
      if (!included(text) || !text.textContent?.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(text);
      check(range.getBoundingClientRect(), `"${text.textContent}"`);
    }
    return { checked, found };
  }, width);
}

for (const path of ["/", "/pt", "/creative", "/pt/creative", "/does-not-exist"]) {
  for (const width of WIDTHS) {
    test(`nothing is cut off on ${path} at ${width}px`, async ({ page }) => {
      await open(page, path, width);
      const { checked, found } = await cutOff(page, width);
      expect(checked).toBeGreaterThan(0);
      expect(found).toEqual([]);
    });
  }
}

for (const path of ["/", "/pt", "/creative", "/pt/creative"]) {
  for (const width of WIDTHS) {
    test(`the nav fits and leaves the logo clickable on ${path} at ${width}px`, async ({ page }) => {
      await open(page, path, width);

      const pills = page.locator("nav");
      await expect(pills).toHaveCount(2);
      const boxes = await pills.evaluateAll((navs) =>
        navs.map((nav) => {
          const { left, right } = nav.getBoundingClientRect();
          return { left, right };
        }),
      );
      expect(Math.min(...boxes.map(({ left }) => left))).toBeGreaterThanOrEqual(0);
      expect(Math.max(...boxes.map(({ right }) => right))).toBeLessThanOrEqual(width);

      const logoOnTop = await page.locator("header a").first().evaluate((logo) => {
        const { left, top, width, height } = logo.getBoundingClientRect();
        return logo.contains(document.elementFromPoint(left + width / 2, top + height / 2));
      });
      expect(logoOnTop).toBe(true);
    });
  }
}

for (const path of ["/", "/pt"]) {
  for (const width of [...WIDTHS, 1536]) {
    test(`the longest rotating word fits the headline on ${path} at ${width}px`, async ({ page }) => {
      await open(page, path, width);
      const { word, title, content, columns, columnGap } = await page.evaluate(() => {
        const h1 = document.querySelector("h1")!;
        const hero = document.querySelector("#home")!;
        // the sizer is a block: the word inside it can be wider
        const range = document.createRange();
        range.selectNodeContents(h1.querySelector("[data-rot-sizer]")!);
        const sides = ({ left, right }: DOMRect) => ({ left, right });
        const box = hero.getBoundingClientRect();
        const style = getComputedStyle(hero);
        return {
          word: sides(range.getBoundingClientRect()),
          title: sides(h1.getBoundingClientRect()),
          content: {
            left: box.left + parseFloat(style.paddingLeft),
            right: box.right - parseFloat(style.paddingRight),
          },
          columns: style.gridTemplateColumns.split(" ").map(parseFloat),
          columnGap: parseFloat(style.columnGap),
        };
      });
      expect(word.right).toBeGreaterThan(word.left);
      expect(word.left).toBeGreaterThanOrEqual(title.left - 1);
      expect(word.right).toBeLessThanOrEqual(title.right + 1);
      // a word that is too long widens the headline instead of sticking out of it
      expect(title.right).toBeLessThanOrEqual(content.right + 1);

      expect(columns).toHaveLength(width > 860 ? 2 : 1);
      if (columns.length === 2) {
        expect(title.right).toBeLessThanOrEqual(content.left + columns[0] + columnGap);
        // or pushes the art aside: the columns are 1fr and 1.1fr
        expect(columns[1] / columns[0]).toBeCloseTo(1.1, 2);
      }
    });
  }
}

for (const path of ["/", "/pt"]) {
  test(`a phone in landscape opens on the headline of ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const title = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
    expect(title.y).toBeGreaterThanOrEqual(0);
    expect(title.y + title.height).toBeLessThanOrEqual(390);
  });
}

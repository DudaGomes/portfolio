// Re-captures the client sites into assets/projetos/, then rebuilds the site images.
// Run with: npm run capture. The existing captures are not in git, so each one is only
// replaced by a new capture that passed the checks below.
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const projects = path.join(root, "assets", "projetos");
const viewport = { width: 1440, height: 900 };

// Same URLs as PROJECT_LINKS in src/content/site.ts. Keep both in sync.
const SITES = {
  lojaviana: "https://lojaviana.com/",
  danielleosorio: "https://www.danielleosorio.com.br/",
  bonamama: "https://www.bonamama.com.br/",
};

if (!existsSync(projects)) {
  console.error(`Missing ${projects}. Create it before capturing.`);
  process.exit(1);
}

async function capture(browser, slug, url, file) {
  const page = await browser.newPage({ viewport });
  try {
    const response = await page.goto(url, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? "no response"}`);
    // Some sites never finish loading (analytics, chat widgets): carry on after 15s.
    await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});

    // Walk down the page so lazy images and scroll animations load.
    for (let y = 0; y < (await page.evaluate(() => document.documentElement.scrollHeight)); y += 600) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
      await page.waitForTimeout(300);
    }
    // Slow servers are still sending the lazy images at this point: give them up to a minute.
    // Images outside the page width (the far end of a carousel) don't count: the browser may
    // never request them, and the capture doesn't show them.
    await page
      .waitForFunction(
        () =>
          [...document.images].every((img) => {
            const { left, right } = img.getBoundingClientRect();
            const captured = img.getClientRects().length > 0 && right >= 0 && left <= window.innerWidth;
            return img.complete || !captured;
          }),
        null,
        { timeout: 60_000 },
      )
      .catch(() => {
        throw new Error("images still loading after 60s");
      });
    const broken = await page.evaluate(() =>
      [...document.images].filter((img) => img.currentSrc && img.naturalWidth === 0).map((img) => img.currentSrc),
    );
    if (broken.length > 0) console.warn(`${slug}: warning, images failed to load: ${broken.join(", ")}`);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(1000);

    await page.screenshot({ path: file, fullPage: true, type: "jpeg", quality: 85 });
    const { width, height } = await sharp(file).metadata();
    if (width !== viewport.width || height <= viewport.height) {
      throw new Error(`unexpected capture size ${width}x${height}`);
    }
    return `${width}x${height}`;
  } finally {
    await page.close();
  }
}

const tmp = mkdtempSync(path.join(tmpdir(), "capture-sites-"));
const browser = await chromium.launch();
const failed = [];
try {
  for (const [slug, url] of Object.entries(SITES)) {
    const file = path.join(tmp, `${slug}.jpg`);
    try {
      const size = await capture(browser, slug, url, file);
      copyFileSync(file, path.join(projects, `${slug}.jpg`));
      console.log(`${slug}: captured ${size}`);
    } catch (error) {
      failed.push(slug);
      console.error(`${slug}: failed, kept the old capture (${error.message})`);
    }
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}

if (failed.length > 0) {
  console.error(`Images not rebuilt. Failed: ${failed.join(", ")}`);
  process.exit(1);
}

const build = spawnSync(process.execPath, [path.join(root, "scripts", "build-images.mjs")], { stdio: "inherit" });
process.exit(build.status ?? 1);

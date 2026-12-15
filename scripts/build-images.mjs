// Turns the raw material in assets/ (local only, not in git) into the files the site serves,
// and records their sizes in src/content/shots.json. Run with: npm run images
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const assets = path.join(root, "assets");
const publicDir = path.join(root, "public");

if (!existsSync(assets)) {
  console.error(`Missing ${assets}. The raw images and videos are kept out of git: copy them there first.`);
  process.exit(1);
}

/** Writes a webp to public/<target> and returns the metadata the site needs to render it. */
async function toWebp(input, target, { width, quality }) {
  const output = path.join(publicDir, target);
  mkdirSync(path.dirname(output), { recursive: true });
  const info = await sharp(input).resize({ width }).webp({ quality }).toFile(output);
  console.log(`${target}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);
  return { src: `/${target}`, width: info.width, height: info.height };
}

function copyVideo(source, target) {
  const output = path.join(publicDir, target);
  mkdirSync(path.dirname(output), { recursive: true });
  copyFileSync(path.join(assets, source), output);
  console.log(`${target}: copied`);
}

/** First frame of the hero video, with its transparency, at the video's own size. */
async function buildPoster() {
  const tmp = mkdtempSync(path.join(tmpdir(), "hero-poster-"));
  const frame = path.join(tmp, "frame.png");
  try {
    // The explicit libvpx decoder keeps the alpha channel; ffmpeg's default VP9 decoder drops it.
    execFileSync(
      "ffmpeg",
      ["-y", "-v", "error", "-c:v", "libvpx-vp9", "-i", path.join(assets, "hero-alpha.webm"), "-frames:v", "1", frame],
      { stdio: "inherit" },
    );
    return await toWebp(frame, "hero/poster.webp", { quality: 85 });
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

const shots = {};
for (const slug of ["lojaviana", "danielleosorio", "bonamama"]) {
  shots[slug] = await toWebp(path.join(assets, "projetos", `${slug}.jpg`), `work/${slug}.webp`, {
    width: 1200,
    quality: 72,
  });
}
shots.about = await toWebp(path.join(assets, "fotos", "sobre-mim.jpg"), "about/duda.webp", {
  width: 720,
  quality: 80,
});
copyVideo("hero-alpha.webm", "hero/hero.webm");
copyVideo("hero-alpha-safari.mov", "hero/hero.mov");
shots.poster = await buildPoster();

writeFileSync(path.join(root, "src/content/shots.json"), `${JSON.stringify(shots, null, 2)}\n`);
console.log("src/content/shots.json: written");

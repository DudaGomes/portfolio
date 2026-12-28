# Duda Gomes | Portfolio

Personal portfolio of **Duda Gomes**, software engineer with a product and marketing background.
Sites, apps and AI agents for real businesses.

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- Bilingual content: English at `/`, Portuguese at `/pt` (behind a publish flag)
- Deployed on [Vercel](https://vercel.com/)

## Run locally

Needs Node 22.22.2 or newer in the 22 line, or Node 24.15 or newer.

```bash
npm i
npm run dev
```

If port 3000 is busy, use `npm run dev -- -p 3200`.

Portuguese is hidden unless it is switched on. To review it on screen:

```bash
NEXT_PUBLIC_PT_PUBLISHED=true npm run dev
```

## Tests

```bash
npm test          # unit tests (Vitest)
npm run test:e2e  # end-to-end tests (Playwright)
```

The e2e tests build the site and serve it on port 3100. They need the browsers once: `npx playwright install chromium webkit`.

## Content

All copy lives in `src/content/en.ts` and `src/content/pt.ts`.

To replace the hero animation, overwrite these two files in the local `assets/` folder, then run `npm run images`:

- `hero-alpha.webm`: VP9 with transparency, for Chrome and Firefox
- `hero-alpha-safari.mov`: HEVC with transparency, for Safari and every browser on iPhone and iPad

`npm run images` needs [ffmpeg](https://ffmpeg.org/) built with libvpx.

Project screenshots are regenerated locally with `npm run capture`.

## Deploy

Vercel's default settings for Next.js work as they are. The site needs to know its own address for link previews and the sitemap, so do one of these:

- keep "Automatically expose System Environment Variables" on in the project settings, or
- set `NEXT_PUBLIC_SITE_URL` to the full address, including `https://`, and redeploy.

After the first deploy, check that the canonical link and `og:image` in the page source, and the links in `/sitemap.xml`, show the real address and not `localhost`.

## Publishing Portuguese

Portuguese is served at `/pt` when `NEXT_PUBLIC_PT_PUBLISHED=true` is set in Vercel. The value is read at build time, so redeploy after changing it. Without it the site is English only.

## Contact

- Email: eduardafariasgo@gmail.com
- LinkedIn: [in/mariaeduardafg](https://www.linkedin.com/in/mariaeduardafg/)
- GitHub: [@DudaGomes](https://github.com/DudaGomes)

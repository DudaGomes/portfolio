# Duda Gomes — Portfolio

Personal portfolio of **Duda Gomes**, software engineer with a product and marketing background.
Sites, apps and AI agents for real businesses.

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- Bilingual: English (`/`) and Portuguese (`/pt`)
- Deployed on [Vercel](https://vercel.com/)

## Run locally

Needs Node 22.12 or newer.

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

To replace the hero animation, overwrite the two hero files in the local assets folder and run `npm run images`.
Project screenshots are regenerated locally with `npm run capture`.

## Publishing Portuguese

The site ships English only. After reviewing `src/content/pt.ts`, set `NEXT_PUBLIC_PT_PUBLISHED=true` in Vercel and redeploy.

## Contact

- Email: eduardafariasgo@gmail.com
- LinkedIn: [in/mariaeduardafg](https://www.linkedin.com/in/mariaeduardafg/)
- GitHub: [@DudaGomes](https://github.com/DudaGomes)

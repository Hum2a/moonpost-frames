# Moonpost Frames

Official showcase website for **Moonpost Frames** (`https://moonpost.humza.website`), a faceless short-form animation studio featuring original gold-vs-violet duels, unofficial fan fights, and process breakdowns.

> **Disclosure:** AI-assisted animation, directed by hand. Fan matchups are unofficial fan animations; all franchise characters and rights belong to their respective owners. Not affiliated with or endorsed by any rights holder.

## Stack & Justified Dependencies

- **React 19 + TypeScript + Vite 8** — fast SPA/SSG showcase built for dense interactive motion.
- **Tailwind CSS v4** — zero-runtime utility styling.
- **`@hum2a/playground`** — studio UI kit & accessible primitives (`PlaygroundRoot`, `Card`, `Badge`, `Chip`, `Dialogue`, `Meter`, `Stat`, `Notice`, `Dialog`, `Button`).
- **GSAP + `@gsap/react`** — ScrollTrigger hero parallax & staggered process timeline reveals.
- **Framer Motion (`framer-motion`)** — filter grid layout choreography & accessible reduced-motion coordination.
- **Lenis** — smooth wheel scrolling (automatically disabled under `prefers-reduced-motion` / Calm Mode).
- **Lucide React** — accessible UI icons.
- **Vitest + Testing Library + Playwright** — unit data integrity & end-to-end smoke checks.

## Adding a Video (< 2 minutes)

1. Drop a 9:16 cover image into `public/covers/` (or add a generator entry in `scripts/generate-assets.mjs` and run `npm run generate:assets`).
2. Append a typed `VideoEntry` object to `src/data/videos.ts`:
   - Set `youtubeId` once published (or `null` while queued — the UI automatically falls back to Instagram).
   - Set `instagramReelId` to enable the lazy official Instagram iframe embed in the lightbox (or `null` to show the safe profile link card).
3. Run `npm run test:unit && npm run build`.

The UI consumes videos via `src/lib/videoSource.ts` (`VideoSourceAdapter`), so `src/data/videos.ts` can later be swapped for a Projects Content Library API fetch without UI changes.

## Commands

```bash
npm install
npm run dev              # Local dev server
npm run typecheck        # TypeScript check
npm run lint             # oxlint
npm run test:unit        # Vitest unit tests
npm run test:e2e         # Playwright smoke tests
npm run build            # Production build to dist/
npm run generate:assets  # Regenerate SVG covers, og-image.svg, feed.json
```

## Deployment (Cloudflare Pages Free Tier)

1. Push to `Hum2a/moonpost-frames` (CI runs typecheck, lint, unit tests, build via `.github/workflows/ci-deploy.yml`).
2. Configure repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
3. Add DNS record in Cloudflare for `humza.website`:
   - Type: `CNAME`
   - Name: `moonpost`
   - Target: `<project>.pages.dev` (Cloudflare Pages target)

## Licence Notices

See [LICENSE-NOTICES.md](./LICENSE-NOTICES.md) for React Bits (MIT + Commons Clause), `@hum2a/playground`, GSAP, Framer Motion, Lenis, and Lucide notices.

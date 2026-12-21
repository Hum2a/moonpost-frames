<div align="center">

<img src="./public/og-image.svg" alt="Moonpost Frames — Short-Form Animation Studio" width="100%" />

# ☾ Moonpost Frames

**Faceless, no-name short-form animation studio showcase.**<br/>
Original **gold** vs **violet** duels · Unofficial fan fights · Frame-by-frame process

<p>
  <a href="https://moonpost.humza.website"><img src="https://img.shields.io/badge/LIVE-moonpost.humza.website-F5B82E?style=for-the-badge&labelColor=0B0A10" alt="Live Site" /></a>
  <a href="https://www.youtube.com/@Squarebracketslol"><img src="https://img.shields.io/badge/YouTube-%40Squarebracketslol-E11D48?style=for-the-badge&logo=youtube&logoColor=white&labelColor=0B0A10" alt="YouTube" /></a>
  <a href="https://www.instagram.com/moonpostframes/"><img src="https://img.shields.io/badge/Instagram-%40moonpostframes-7C3AED?style=for-the-badge&logo=instagram&logoColor=white&labelColor=0B0A10" alt="Instagram" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=14121D" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white&labelColor=14121D" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white&labelColor=14121D" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=14121D" alt="Tailwind v4" />
  <img src="https://img.shields.io/badge/Cloudflare_Pages-Free_Tier-F38020?style=flat-square&logo=cloudflarepages&logoColor=white&labelColor=14121D" alt="Cloudflare Pages" />
  <img src="https://img.shields.io/badge/Vitest-7%2F7_passing-22C55E?style=flat-square&logo=vitest&logoColor=white&labelColor=14121D" alt="Vitest" />
  <img src="https://img.shields.io/badge/Playwright-6%2F6_passing-2EAD33?style=flat-square&logo=playwright&logoColor=white&labelColor=14121D" alt="Playwright" />
</p>

<p>
  <a href="#-highlights">Highlights</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-tech-stack">Stack</a> •
  <a href="#-add-a-video-in-under-2-minutes">Add a Video</a> •
  <a href="#-commands">Commands</a> •
  <a href="#-deployment">Deployment</a> •
  <a href="#-disclosures--licences">Disclosures</a>
</p>

</div>

---

> [!IMPORTANT]
> **Disclosure:** AI-assisted animation, directed by hand. Fan matchups are unofficial fan animations — all franchise characters, names, and trademarks belong to their respective owners. Not affiliated with or endorsed by any rights holder. **Zero personal creator names** appear anywhere in public copy, metadata, or alt text.

---

## ✨ Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎬 Showcase, Not a Video Host</h3>
      <p>Houses all <strong>15 scheduled YouTube Shorts</strong> (daily at 19:00 Europe/London from Tue 22 Dec 2026) plus <strong>2 Instagram-only archive cuts</strong>. Uses a lite-YouTube facade and lazy Instagram embeds with safe profile fallback cards.</p>
    </td>
    <td width="50%" valign="top">
      <h3>⚡ Over-the-Top Motion, Zero Idle Burn</h3>
      <p>Diagonal Persona-style slashes, halftone grain, rotating moon postmark stamp, canvas starfield, magnetic CTAs, tilt/shine spotlight cards, and demand-driven desktop cursor — all paused when off-screen or in hidden tabs.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔗 Deep Links & Film-Reel Lightbox</h3>
      <p>Every matchup supports shareable <code>?v=&lt;slug&gt;</code> URLs, <strong>Copy Link</strong>, <code>Prev</code>/<code>Next</code> navigation with arrow keys, <code>Escape</code> to close, and focus restoration.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🧘 Full Calm Mode & Accessibility</h3>
      <p>Respects <code>prefers-reduced-motion: reduce</code> plus a manual <strong>HYPE / CALM</strong> toggle. Optional synthesized Web Audio API UI sound effects are <strong>muted by default</strong> with zero external audio assets.</p>
    </td>
  </tr>
</table>

### Keyboard Controls

| Key | Action |
| :--- | :--- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Navigate all interactive cards, chips, toggles, and links |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Open focused matchup lightbox or toggle filter chip |
| <kbd>←</kbd> / <kbd>→</kbd> | Step to previous / next video inside the lightbox |
| <kbd>Escape</kbd> | Close the lightbox and restore focus |

---

## 🏗 Architecture

The UI never imports raw video data directly into components — it reads through a swappable `VideoSourceAdapter` (`src/lib/videoSource.ts`) so `src/data/videos.ts` can later be replaced with a Projects Content Library API fetch with zero UI changes.

```mermaid
flowchart LR
  Data["src/data/videos.ts\n(17 Typed Entries)"] --> Adapter["VideoSourceAdapter\n(src/lib/videoSource.ts)"]
  API["Future Projects API\n(drop-in swap)"] -.-> Adapter
  Adapter --> App["App.tsx\n(?v=slug deep links + Lenis)"]
  App --> Hero["Hero + MoonCanvas\n+ DropCountdown"]
  App --> Featured["Featured Reel\n(auto-synced)"]
  App --> Grid["VersusGrid\n(Franchise + Status Filters)"]
  App --> Lightbox["VideoLightbox\n(Lite YT + Safe IG Fallback)"]
  App --> Process["Process Timeline\n+ @hum2a/playground Specimens"]
```

### Performance & Memory Safeguards

- **`@hum2a/playground` subpath imports:** loads only 2 standalone Persona specimens (`all-out-completion-burst`, `arcana-card-draw`) → **21.26 kB** chunk instead of **9.7 MB** full catalogue (**99.8% reduction**).
- **`MoonCanvas`:** pauses `requestAnimationFrame` via `IntersectionObserver` when scrolled off-screen and on `visibilitychange`; clamps DPR to `2`.
- **`CustomCursor`:** demand-driven `rAF` sleeps automatically when idle/settled or hidden.
- **`SpotlightTiltCard` & `MagnetButton`:** cache bounding rects on `mouseenter` and batch transform writes inside `rAF` (zero forced layout reflows).
- **`PersonaSpecimenEmbed`:** lazy-mounts sandboxed iframes (`sandbox="allow-scripts"` only) within `260px` of the viewport and unmounts when scrolled away.
- **Web Audio (`sound.ts`):** disconnects oscillator & gain nodes in `osc.onended`.
- **CSS & Media:** isolated GPU grain layer (`contain: strict`), `content-visibility: auto` on below-the-fold sections, `decoding="async"` on cover images.

---

## 🧰 Tech Stack

| Package | Role | Licence |
| :--- | :--- | :--- |
| `react` / `react-dom` 19 | UI runtime | MIT |
| `vite` 8 + `typescript` | Build toolchain & strict typing | MIT / Apache-2.0 |
| `tailwindcss` v4 | Utility styling system | MIT |
| `@hum2a/playground` | Portable Persona-inspired specimen embeds | MIT |
| `gsap` + `@gsap/react` | ScrollTrigger hero parallax & process timeline | GreenSock Standard |
| `framer-motion` | Filter grid layout choreography & calm-mode config | MIT |
| `lenis` | Smooth wheel scrolling (auto-disabled in calm mode) | MIT |
| `lucide-react` | Accessible UI icons | ISC |
| `vitest` + `@playwright/test` | Unit data integrity & E2E smoke tests | MIT / Apache-2.0 |

> [!TIP]
> Adapted spotlight/tilt/magnet patterns in `src/components/fx/` follow React Bits under **MIT + Commons Clause** — used strictly as part of this application, never redistributed as a component library. See [LICENSE-NOTICES.md](./LICENSE-NOTICES.md).

---

## ➕ Add a Video in Under 2 Minutes

1. **Add cover art:** drop a 9:16 image into `public/covers/`, or append an entry to `scripts/generate-assets.mjs` and run `npm run generate:assets`.
2. **Append entry in `src/data/videos.ts`:**

<details>
<summary><strong>Click to expand example <code>VideoEntry</code> snippet</strong></summary>

```ts
{
  slug: 'example-vs-matchup',
  title: 'Character A vs Character B',
  series: 'versus',
  seriesNumber: '13',
  seriesLabel: 'Moonpost Versus 13',
  franchises: ['Series A', 'Series B'],
  filterTags: ['Versus'],
  youtubeId: null, // Fill once published on YouTube Shorts
  instagramReelUrl: STUDIO_SOCIALS.instagramProfileUrl,
  instagramReelId: null, // Optional shortcode for official iframe embed
  coverImage: '/covers/example.svg',
  coverAlt: 'Stylized split frame depicting the matchup without personal names',
  duration: '0:36',
  publishDate: '2027-01-06T19:00:00+00:00',
  scheduleLabel: 'Wed 6 Jan 2027 · 19:00 London',
  description: 'Short, punchy matchup description.',
  hashtags: ['#MoonpostFrames', '#FanAnimation', '#Shorts'],
  isFanWork: true,
  matchupLabel: 'Series A vs Series B',
  palette: { primary: '#F5B82E', secondary: '#7C3AED', accent: '#F7F2E7' },
}
```

</details>

3. **Verify locally:**

```bash
npm run test:unit && npm run build
```

> [!NOTE]
> Automated YouTube Shorts ID syncing from Buffer is tracked on **`PRJ-1845`** (`slopbot`).

---

## 🛠 Commands

```bash
npm install               # Install dependencies
npm run dev               # Start local Vite dev server
npm run typecheck         # TypeScript check (tsc --noEmit)
npm run lint              # Lint with oxlint
npm run test:unit         # Run Vitest unit suite (7 tests)
npm run test:e2e          # Run Playwright Chromium smoke suite (6 tests)
npm run build             # Production build → dist/
npm run preview           # Preview production build locally
npm run generate:assets   # Regenerate 17 SVG covers, og-image.svg, feed.json & feed.xml
```

---

## 🚀 Deployment

| Surface | Target | Status |
| :--- | :--- | :--- |
| **Custom Domain** | [`https://moonpost.humza.website`](https://moonpost.humza.website) | ✅ Live (Cloudflare SSL) |
| **Pages Target** | [`https://moonpost-frames.pages.dev`](https://moonpost-frames.pages.dev) | ✅ Live |
| **DNS** | `CNAME moonpost → moonpost-frames.pages.dev` | ✅ Proxied |
| **JSON / RSS Feeds** | `/feed.json` · `/feed.xml` | ✅ Published |
| **CI Pipeline** | `.github/workflows/ci-deploy.yml` | Typecheck, lint, test, build & deploy |

<details>
<summary><strong>GitHub Actions auto-deploy setup</strong></summary>

Add these repository secrets under **Settings → Secrets and variables → Actions**:
- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with **Cloudflare Pages: Edit** permission
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID

Never commit secrets to the repository.

</details>

---

## 📜 Disclosures & Licences

- **AI Disclosure:** *AI-assisted animation, directed by hand.*
- **Fan Works Notice:** Unofficial fan animations. Rights belong to respective franchise owners. Not affiliated or endorsed.
- **No Personal Names Policy:** Original characters use unnamed descriptors (*the gold fighter* / *the violet fighter*).
- **Third-Party Notices:** See [LICENSE-NOTICES.md](./LICENSE-NOTICES.md), [CONTRIBUTING.md](./CONTRIBUTING.md), and [SECURITY.md](./SECURITY.md).

<div align="center">
  <sub>Built for speed, contrast, and clean frames · <a href="https://moonpost.humza.website">moonpost.humza.website</a></sub>
</div>

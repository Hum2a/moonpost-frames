# Contributing to Moonpost Frames

Thanks for helping keep the Moonpost Frames showcase crisp, fast, and clean.

## Ground Rules

- **No personal creator names** in public copy, titles, alt text, metadata, or character cards. Original characters are described as *"the gold fighter"* / *"the violet fighter"*.
- **Preserve disclosures:** keep the AI disclosure (*"AI-assisted animation, directed by hand."*) and unofficial fan animation notices intact.
- **Zero secrets:** never commit tokens, credentials, or private URLs.
- **Free tier only:** keep embeds facade-first (no eager third-party iframe spam or scraping).

## Adding or Updating a Video

1. Create a feature branch off `main`.
2. Update `src/data/videos.ts` (and `public/covers/` if adding a new cover).
3. Run the verification suite before opening a PR:

```bash
npm run typecheck
npm run lint
npm run test:unit
npm run build
npm run test:e2e
```

4. Open a Pull Request using the repository template. Link the relevant Projects ticket (e.g. `PRJ-1845` for Buffer/YouTube Shorts ID syncs).

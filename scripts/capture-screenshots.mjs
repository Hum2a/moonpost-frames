import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { preview } from 'vite';

const root = process.cwd();
const outDir = join(root, 'artifacts');
mkdirSync(outDir, { recursive: true });

const server = await preview({
  root,
  preview: { port: 4174, host: '127.0.0.1', strictPort: true },
});

const browser = await chromium.launch();
try {
  // Desktop 1440x900
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktop.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('http://127.0.0.1:4174', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(outDir, 'desktop-hero.png') });
  await page.screenshot({ path: join(outDir, 'desktop-full.png'), fullPage: true });

  // Capture OG image (1200x630 PNG from og-image.svg)
  const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await ogPage.goto('http://127.0.0.1:4174/og-image.svg', { waitUntil: 'networkidle' });
  await ogPage.screenshot({ path: join(root, 'public', 'og-image.png') });

  // Mobile 390x844
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mPage = await mobile.newPage();
  await mPage.emulateMedia({ reducedMotion: 'reduce' });
  await mPage.goto('http://127.0.0.1:4174', { waitUntil: 'networkidle' });
  await mPage.waitForTimeout(400);
  await mPage.screenshot({ path: join(outDir, 'mobile-hero.png') });
  await mPage.screenshot({ path: join(outDir, 'mobile-full.png'), fullPage: true });

  console.log('Captured desktop-hero.png, desktop-full.png, mobile-hero.png, mobile-full.png, and public/og-image.png');
} finally {
  await browser.close();
  server.httpServer.close();
}

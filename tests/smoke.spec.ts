import { expect, test } from '@playwright/test';

test.describe('Moonpost Frames smoke tests', () => {
  test('home loads with all core sections, AI disclosure, and zero personal names', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: /MOONPOST\s*FRAMES/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Featured Reel/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Versus Series/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /First to Blink Loses/i })).toBeVisible();
    await expect(page.getByText(/AI-assisted animation, directed by hand/i).first()).toBeVisible();

    const bodyText = (await page.locator('body').innerText()).toLowerCase();
    expect(bodyText).not.toContain('humza butt');
    expect(bodyText).not.toContain('baseer');
  });

  test('filter chips narrow the video catalogue accurately', async ({ page }) => {
    await page.goto('/');
    const versusSection = page.locator('#versus');
    await versusSection.getByRole('button', { name: /^Originals\s*\(5\)/i }).click();
    await expect(versusSection.getByText('Originals 03')).toBeVisible();
    await expect(versusSection.getByText('Moonpost Versus 01')).toBeHidden();
  });

  test('clicking a video card opens the lightbox modal and Escape closes it', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Open Moonpost Versus 01: Ren Amamiya vs Makoto Yuki/i }).click();
    const modal = page.getByRole('dialog', { name: 'Ren Amamiya vs Makoto Yuki' });
    await expect(modal).toBeVisible();
    await expect(modal.getByText(/Unofficial fan animation/i)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  });

  test('respects prefers-reduced-motion calm mode', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const attr = await page.locator('html').getAttribute('data-reduced-motion');
    expect(attr).toBe('true');
  });

  test('supports ?v=<slug> deep links and Prev/Next lightbox navigation', async ({ page }) => {
    await page.goto('/?v=ren-amamiya-vs-makoto-yuki');
    await expect(page.getByRole('dialog', { name: 'Ren Amamiya vs Makoto Yuki' })).toBeVisible();
    await page.getByRole('button', { name: 'Next video' }).click();
    await expect(page.getByRole('dialog', { name: 'Endeavour vs Utakata' })).toBeVisible();
    expect(page.url()).toContain('v=endeavour-vs-utakata');
  });

  test('filters by Live Now vs Upcoming Queue status', async ({ page }) => {
    await page.goto('/');
    const versusSection = page.locator('#versus');
    await versusSection.getByRole('button', { name: /Live Now \(4\)/i }).click();
    await expect(versusSection.getByText('Moonpost Versus 11')).toBeVisible();
    await expect(versusSection.getByText('Moonpost Versus 01')).toBeHidden();
  });
});

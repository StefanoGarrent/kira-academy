import { test, expect, type Page } from '@playwright/test';

const allSectionsOpaque = (page: Page) =>
  page.locator('main > section').evaluateAll((els) =>
    els.every((s) => getComputedStyle(s).opacity === '1' && [...s.querySelectorAll('[data-reveal]')].every((r) => getComputedStyle(r).opacity === '1')),
  );

test('tanpa scroll horizontal', async ({ page }) => {
  await page.goto('/');
  const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  expect(sw).toBeLessThanOrEqual(iw);
});

test('reduced motion: semua section & angka langsung tampil', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(300);
  expect(await allSectionsOpaque(page)).toBe(true);
  await expect(page.locator('[data-count]')).toHaveText(['17', '4', '3']);
});

test.describe('tanpa JS', () => {
  test.use({ javaScriptEnabled: false });
  test('semua section terlihat', async ({ page }) => {
    await page.goto('/');
    expect(await allSectionsOpaque(page)).toBe(true);
  });
});

test('animasi aktif saat JS & motion normal', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/js-anim/);
});

test('count-up mencapai nilai akhir', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-count]').first().scrollIntoViewIfNeeded();
  await expect(page.locator('[data-count]')).toHaveText(['17', '4', '3'], { timeout: 5000 });
});

test('semua section terlihat setelah di-scroll sampai bawah', async ({ page }) => {
  await page.goto('/');
  for (let y = 0; y < 30; y++) {
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(1200);
  expect(await allSectionsOpaque(page)).toBe(true);
});

test('chat melayang tidak menutupi CTA', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'khusus HP');
  await page.goto('/');
  for (const sel of ['[data-cta="hero-instagram"]', '[data-cta="hero-sekolah"]', '[data-cta="kontak-arah"]', '[data-cta="kontak-instagram"]']) {
    const target = page.locator(sel);
    await target.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450); // tunggu transisi sembunyi/tampil (300ms)
    const float = page.locator('[data-cta="float-chat"]');
    if (!(await float.isVisible())) continue; // tombol disembunyikan = tidak menutupi
    const a = (await target.boundingBox())!;
    const b = (await float.boundingBox())!;
    const overlap = a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    expect(overlap, `float-chat menutupi ${sel}`).toBe(false);
  }
});

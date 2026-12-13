import { test, expect } from '@playwright/test';

const DAFTAR = 'https://lms.academykira.com/daftar';

test('hero: judul, CTA daftar & sekolah, lokasi', async ({ page }) => {
  await page.goto('/');
  const h1 = page.locator('h1');
  for (const w of ['Robotics', 'Drone', 'AI']) await expect(h1).toContainText(w);
  const daftar = page.locator('[data-cta="hero-daftar"]');
  await expect(daftar).toHaveAttribute('href', DAFTAR);
  await expect(daftar).toContainText('Daftar Sekarang');
  await expect(page.locator('[data-cta="nav-daftar"]')).toHaveAttribute('href', DAFTAR);
  await expect(page.locator('[data-cta="menu-daftar"]')).toHaveAttribute('href', DAFTAR);
  await expect(page.locator('[data-cta="hero-sekolah"]')).toHaveAttribute('href', '#sekolah');
  await expect(page.locator('#hero')).toContainText('Jakarta Barat');
});

test('kenapa KIRA: 4 keunggulan', async ({ page }) => {
  await page.goto('/');
  const why = page.locator('#kenapa');
  for (const t of [/praktik & proyek/i, /instruktur berpengalaman/i, /SD, SMP.*SMA/i, /reguler, workshop.*event/i]) {
    await expect(why).toContainText(t);
  }
});

test('program unggulan: 3 kartu, drone & AI segera hadir', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#program [data-program]')).toHaveCount(3);
  await expect(page.locator('[data-program="drone"]')).toContainText('Segera hadir');
  await expect(page.locator('[data-program="ai"]')).toContainText('Segera hadir');
  await expect(page.locator('[data-program="robotics"]')).not.toContainText('Segera hadir');
});

test('kartu program bisa dibuka dengan tap/klik tanpa hover', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('[data-program="robotics"] [data-flip]');
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute('aria-expanded', 'false');
  await card.click();
  await expect(card).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-program="robotics"] [data-points]')).toBeVisible();
  await expect(page.locator('[data-program="robotics"] [data-points]')).toContainText('Belajar logika dan pemrograman');
});

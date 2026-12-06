import { test, expect } from '@playwright/test';

const IG = 'https://www.instagram.com/kira_academy/';

test('nav memuat logo & link anchor', async ({ page }, info) => {
  await page.goto('/');
  const nav = page.locator('header nav');
  await expect(page.locator('header img[alt="KIRA Academy"]')).toBeVisible();
  if (info.project.name === 'mobile') await page.locator('[aria-controls="mobile-menu"]').click();
  const scope = info.project.name === 'mobile' ? page.locator('#mobile-menu') : nav;
  for (const [text, href] of [
    ['Program', '#program'],
    ['Jenjang', '#jenjang'],
    ['Untuk Sekolah', '#sekolah'],
    ['Kontak', '#kontak'],
  ]) {
    await expect(scope.getByRole('link', { name: text, exact: true })).toHaveAttribute('href', href);
  }
});

test('chat melayang ke Instagram', async ({ page }) => {
  await page.goto('/');
  await page.locator('#jenjang').scrollIntoViewIfNeeded(); // di hero, tombol sengaja disembunyikan
  const chat = page.locator('[data-cta="float-chat"]');
  await expect(chat).toBeVisible();
  await expect(chat).toHaveAttribute('href', IG);
  await expect(chat).toHaveAttribute('target', '_blank');
  await expect(chat).toHaveAttribute('rel', /noopener/);
  await expect(chat).toContainText('Chat Admin');
  await expect(chat.locator('[data-icon="instagram"]')).toHaveCount(1);
});

test('menu HP bisa dipakai keyboard', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'khusus HP');
  await page.goto('/');
  const btn = page.locator('[aria-controls="mobile-menu"]');
  await btn.focus();
  await page.keyboard.press('Enter');
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(btn).toBeFocused();
});

test('footer pakai logo negatif & alamat', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('Kalideres');
  await expect(footer.locator('img[alt="KIRA Academy"]')).toHaveCount(1);
});

import { test, expect } from '@playwright/test';

test('halaman memuat dengan judul & font brand', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/KIRA Academy/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
  const font = await page.locator('body').evaluate((e) => getComputedStyle(e).fontFamily);
  expect(font).toContain('Poppins');
});

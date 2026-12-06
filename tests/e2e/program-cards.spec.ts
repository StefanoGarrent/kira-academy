import { test, expect, type Page } from '@playwright/test';

const ids = ['robotics', 'drone', 'ai'];

async function titleNotCovered(page: Page, id: string) {
  const h3 = page.locator(`[data-program="${id}"] h3`);
  await h3.scrollIntoViewIfNeeded();
  return h3.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!hit && el.contains(hit);
  });
}

test.describe('tanpa JS', () => {
  test.use({ javaScriptEnabled: false });
  test('judul kartu program tidak tertutup & poin tetap terbaca', async ({ page }) => {
    await page.goto('/');
    for (const id of ids) {
      expect(await titleNotCovered(page, id), `judul ${id} tertutup`).toBe(true);
      await expect(page.locator(`[data-program="${id}"] [data-points]`)).toBeVisible();
      await expect(page.locator(`[data-program="${id}"] [data-flip]`)).toBeHidden();
    }
    await expect(page.locator('[data-program="drone"]').getByText('Segera hadir', { exact: true })).toBeVisible();
  });
});

test('dengan JS: judul terlihat sebelum kartu dibuka', async ({ page }) => {
  await page.goto('/');
  for (const id of ids) expect(await titleNotCovered(page, id), `judul ${id} tertutup`).toBe(true);
});

test('poin terakhir tidak tertutup tombol saat kartu dibuka', async ({ page }) => {
  await page.goto('/');
  for (const id of ids) {
    const btn = page.locator(`[data-program="${id}"] [data-flip]`);
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await page.waitForTimeout(350);
    const last = page.locator(`[data-program="${id}"] [data-points] li`).last();
    const lb = (await last.boundingBox())!;
    const bb = (await btn.boundingBox())!;
    expect(lb.y + lb.height, `poin terakhir ${id} tertutup tombol`).toBeLessThanOrEqual(bb.y);
  }
});

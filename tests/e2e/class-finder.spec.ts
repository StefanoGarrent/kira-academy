import { test, expect } from '@playwright/test';

const panel = (page: import('@playwright/test').Page) => page.locator('#jenjang [data-class-panel]:visible');

test('default SD 1–3 menampilkan AI Fantasy Zoo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-level="sd-1-3"]')).toHaveAttribute('aria-selected', 'true');
  await expect(panel(page)).toHaveCount(1);
  await expect(panel(page)).toContainText('AI Fantasy Zoo');
});

test('klik SD 4–6 menampilkan AI Smart Life', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-level="sd-4-6"]').click();
  await expect(page.locator('[data-level="sd-4-6"]')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-level="sd-1-3"]')).toHaveAttribute('aria-selected', 'false');
  await expect(panel(page)).toContainText('AI Smart Life');
});

test('panah kanan berpindah tab', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-level="sd-1-3"]').focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-level="smp"]')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-level="smp"]')).toBeFocused();
  await expect(panel(page)).toContainText('AI Magic World');
});

test('panel SMA memuat perangkat & CTA', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-level="sma"]').click();
  for (const t of ['Arduino IDE + TinkerCad', 'C++', 'ESP32']) await expect(panel(page)).toContainText(t);
  const cta = page.locator('[data-cta="class-super-builder-instagram"]');
  await expect(cta).toBeVisible();
  await expect(cta).toContainText('Tanya kelas ini via Instagram');
  await expect(cta).toHaveAttribute('href', 'https://www.instagram.com/kira_academy/');
});

test('jalur belajar 5 tahap berurutan & daftar 17 modul', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('#jalur [data-stage]').evaluateAll((els) => els.map((e) => e.getAttribute('data-stage')));
  expect(ids).toEqual(['blockly', 'ucode', 'arduino', 'iot', 'python-ai']);
  const details = page.locator('#jalur details');
  await details.locator('summary').click();
  await expect(details.locator('li')).toHaveCount(17);
  await expect(details).toContainText('Deep Learning 2');
});

test.describe('tanpa JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('keempat kelas tetap terbaca', async ({ page }) => {
    await page.goto('/');
    for (const n of ['AI Fantasy Zoo', 'AI Smart Life', 'AI Magic World', 'AI Super Builder']) {
      await expect(page.locator('#jenjang').getByText(n, { exact: true })).toBeVisible();
    }
  });
});

test('indikator tab meluncur halus ke jenjang yang dipilih', async ({ page }) => {
  await page.goto('/');
  const ind = page.locator('#jenjang [data-tab-indicator]');
  await ind.scrollIntoViewIfNeeded();
  await expect(ind).toBeVisible();
  const box = async (sel: string) => (await page.locator(sel).boundingBox())!;
  const near = (a: { x: number; y: number; width: number }, b: { x: number; y: number; width: number }) =>
    Math.abs(a.x - b.x) < 2 && Math.abs(a.y - b.y) < 2 && Math.abs(a.width - b.width) < 2;
  await expect.poll(async () => near(await box('#jenjang [data-tab-indicator]'), await box('[data-level="sd-1-3"]'))).toBe(true);
  const start = await box('#jenjang [data-tab-indicator]');
  await page.locator('[data-level="sma"]').click();
  await page.waitForTimeout(90);
  const mid = await box('#jenjang [data-tab-indicator]');
  const target = await box('[data-level="sma"]');
  expect(near(mid, start), 'indikator belum bergerak').toBe(false);
  expect(near(mid, target), 'indikator langsung melompat').toBe(false);
  await expect.poll(async () => near(await box('#jenjang [data-tab-indicator]'), await box('[data-level="sma"]'))).toBe(true);
});

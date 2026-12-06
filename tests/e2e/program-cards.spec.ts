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

const pointsState = (page: Page, id: string) =>
  page.locator(`[data-program="${id}"] [data-points]`).evaluate((el) => {
    const cs = getComputedStyle(el);
    return { visible: cs.visibility === 'visible', opacity: Number(cs.opacity) };
  });

test('desktop: muncul saat hover, klik tidak mengunci, label berubah saat hover', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'khusus desktop');
  await page.goto('/');
  const card = page.locator('[data-program="robotics"]');
  const label = card.locator('[data-flip-label]');
  await card.scrollIntoViewIfNeeded();
  await expect(label).toHaveText('Lihat yang dipelajari');
  await card.hover();
  await expect.poll(async () => (await pointsState(page, 'robotics')).opacity).toBe(1);
  await expect(label).not.toHaveText('Lihat yang dipelajari');
  await card.locator('[data-flip]').click();
  await page.mouse.move(5, 5);
  await expect.poll(async () => (await pointsState(page, 'robotics')).visible).toBe(false);
  await expect(card).not.toHaveAttribute('data-open', '');
  await expect(label).toHaveText('Lihat yang dipelajari');
});

test('HP: ketuk tombol membuka & menutup', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'khusus HP');
  await page.goto('/');
  const card = page.locator('[data-program="robotics"]');
  const btn = card.locator('[data-flip]');
  await btn.scrollIntoViewIfNeeded();
  await btn.tap();
  await expect(card).toHaveAttribute('data-open', '');
  await expect(btn).toHaveText('Tutup');
  await btn.tap();
  await expect(card).not.toHaveAttribute('data-open', '');
});

test('panel menutup perlahan, tidak hilang seketika', async ({ page }, info) => {
  await page.goto('/');
  const card = page.locator('[data-program="robotics"]');
  const btn = card.locator('[data-flip]');
  await btn.scrollIntoViewIfNeeded();
  if (info.project.name === 'desktop') await card.hover();
  else await btn.tap();
  await expect.poll(async () => (await pointsState(page, 'robotics')).opacity).toBe(1);
  if (info.project.name === 'desktop') await page.mouse.move(5, 5);
  else await btn.tap();
  await page.waitForTimeout(80);
  const mid = await pointsState(page, 'robotics');
  expect(mid.visible, 'panel langsung hilang').toBe(true);
  expect(mid.opacity).toBeGreaterThan(0.2);
  await expect.poll(async () => (await pointsState(page, 'robotics')).visible).toBe(false);
});

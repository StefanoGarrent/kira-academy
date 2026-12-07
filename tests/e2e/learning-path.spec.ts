import { test, expect } from '@playwright/test';
import { recordAnimations, heightAnimations } from './helpers/anim-log';

const centers = (page: import('@playwright/test').Page) =>
  page.locator('#jalur [data-stage-dot]').evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }),
  );

test('garis berhenti tepat di nomor 5 (tidak meluber)', async ({ page }, info) => {
  await page.goto('/');
  await page.locator('#jalur ol:has([data-stage])').scrollIntoViewIfNeeded();
  const c = await centers(page);
  expect(c).toHaveLength(5);
  const segs = await page.locator('#jalur [data-path-track]').evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect();
      return { right: r.right, bottom: r.bottom, left: r.left, top: r.top };
    }),
  );
  expect(segs.length).toBe(4);
  const last = c[4];
  for (const s of segs) {
    if (info.project.name === 'mobile') expect(s.bottom).toBeLessThanOrEqual(last.y + 1);
    else expect(s.right).toBeLessThanOrEqual(last.x + 1);
  }
  // tidak ada garis lama yang memanjang
  await expect(page.locator('#jalur svg [data-anim="path-line"]')).toHaveCount(0);
});

test('warna garis mengalir berurutan dari 1 ke 5', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => document.documentElement.classList.contains('js-anim'));
  await page.evaluate(() => {
    const w = window as unknown as { __done: number[] };
    w.__done = [];
    const fills = Array.from(document.querySelectorAll<HTMLElement>('#jalur [data-path-fill]'));
    const t0 = performance.now();
    const tick = () => {
      fills.forEach((f, i) => {
        if (w.__done[i] === undefined && f.getBoundingClientRect()[f.offsetWidth > f.offsetHeight ? 'width' : 'height'] >= (f.offsetWidth > f.offsetHeight ? f.offsetWidth : f.offsetHeight) - 0.5)
          w.__done[i] = performance.now() - t0;
      });
      if (w.__done.filter((x) => x !== undefined).length < fills.length) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await page.locator('#jalur ol:has([data-stage])').scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __done: number[] }).__done.filter((x) => x !== undefined).length), { timeout: 10000 }).toBe(4);
  const done = await page.evaluate(() => (window as unknown as { __done: number[] }).__done);
  for (let i = 1; i < done.length; i++) expect(done[i] - done[i - 1], `segmen ${i + 1} terisi bersamaan`).toBeGreaterThan(150);
});

test('daftar 17 modul terbuka & tertutup dengan animasi', async ({ page }) => {
  await recordAnimations(page);
  await page.goto('/');
  const details = page.locator('#jalur details');
  const body = details.locator('[data-collapse]');
  await details.locator('summary').scrollIntoViewIfNeeded();
  await details.locator('summary').click();
  await expect.poll(() => heightAnimations(page, 'collapse')).toHaveLength(1);
  expect((await heightAnimations(page, 'collapse'))[0]).toBeGreaterThanOrEqual(300);
  await expect.poll(() => body.evaluate((e) => e.getAnimations({ subtree: true }).length)).toBe(0);
  const settled = await body.evaluate((e) => ({ h: e.getBoundingClientRect().height, sh: e.scrollHeight }));
  expect(Math.abs(settled.h - settled.sh)).toBeLessThanOrEqual(1);
  await details.locator('summary').click();
  await expect.poll(() => heightAnimations(page, 'collapse')).toHaveLength(2);
  expect((await heightAnimations(page, 'collapse'))[1]).toBeGreaterThanOrEqual(300);
  await expect.poll(() => details.evaluate((e) => (e as HTMLDetailsElement).open)).toBe(false);
});

test('kartu jalur belajar 1–5 berukuran sama', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#jalur [data-stage-card]');
  await expect(cards).toHaveCount(5);
  const boxes = await cards.evaluateAll((els) => (els as HTMLElement[]).map((e) => ({ w: e.offsetWidth, h: e.offsetHeight })));
  for (const b of boxes) {
    expect(Math.abs(b.w - boxes[0].w), `lebar beda: ${JSON.stringify(boxes)}`).toBeLessThanOrEqual(1);
    expect(Math.abs(b.h - boxes[0].h), `tinggi beda: ${JSON.stringify(boxes)}`).toBeLessThanOrEqual(1);
  }
});

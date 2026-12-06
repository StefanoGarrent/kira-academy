import { test, expect } from '@playwright/test';

const IG = 'https://www.instagram.com/kira_academy/';
const ADDRESS =
  'Ruko Daan Mogot Baru, Jl. Bedugul, Kalideres, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840';

test('perangkat: 4 kartu, 3 segera hadir', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#perangkat [data-device]');
  await expect(cards).toHaveCount(4);
  for (const n of ['uKit', 'UGOT', 'LiteBee', 'Agentic AI']) await expect(page.locator('#perangkat')).toContainText(n);
  await expect(page.locator('#perangkat [data-device]').filter({ hasText: 'Segera hadir' })).toHaveCount(3);
});

test('untuk sekolah: layanan & CTA chat', async ({ page }) => {
  await page.goto('/');
  const s = page.locator('#sekolah');
  for (const t of ['Ekstrakurikuler', 'Kunjungan Sekolah', 'Workshop']) await expect(s).toContainText(t);
  await expect(page.locator('[data-cta="sekolah-chat"]')).toHaveAttribute('href', 'https://wa.me/6281295031000');
});

test('galeri: 5 feed, link instagram, tombol geser', async ({ page }) => {
  await page.goto('/');
  const g = page.locator('#galeri');
  await expect(g.locator('img')).toHaveCount(5);
  for (const alt of await g.locator('img').evaluateAll((els) => els.map((e) => e.getAttribute('alt') ?? '')))
    expect(alt.length).toBeGreaterThan(10);
  await expect(page.locator('[data-cta="galeri-instagram"]')).toHaveAttribute('href', IG);
  const track = g.locator('[data-track]');
  await track.scrollIntoViewIfNeeded();
  const before = await track.evaluate((e) => e.scrollLeft);
  await g.locator('[data-next]').click();
  await expect.poll(() => track.evaluate((e) => e.scrollLeft)).toBeGreaterThan(before);
});

test('FAQ: 6 pertanyaan, buka-tutup dengan keyboard', async ({ page }) => {
  await page.goto('/');
  const qs = page.locator('#faq [aria-controls]');
  await expect(qs).toHaveCount(6);
  const first = qs.first();
  await first.focus();
  await page.keyboard.press('Enter');
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#' + (await first.getAttribute('aria-controls')))).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(first).toHaveAttribute('aria-expanded', 'false');
});

test('kontak: alamat, peta lazy, petunjuk arah, WhatsApp, tanpa email kosong', async ({ page }) => {
  await page.goto('/');
  const k = page.locator('#kontak');
  await expect(k).toContainText(ADDRESS);
  const map = k.locator('iframe[src*="google.com/maps"]');
  await expect(map).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('[data-cta="kontak-arah"]')).toHaveAttribute(
    'href',
    'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(ADDRESS),
  );
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  const wa = k.locator('a[href="https://wa.me/6281295031000"]');
  await expect(wa).toHaveCount(1);
  await expect(wa).toContainText('+6281295031000');
  await expect(page.locator('[data-cta="sekolah-chat"]')).toHaveAttribute('href', 'https://wa.me/6281295031000');
});

test('FAQ: jawaban membuka & menutup dengan animasi, bukan seketika', async ({ page }) => {
  await page.goto('/');
  const btn = page.locator('#faq [aria-controls]').nth(1);
  const panel = page.locator('#' + (await btn.getAttribute('aria-controls')));
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  const opening = await panel.evaluate((e) => ({ anims: e.getAnimations().length, h: e.getBoundingClientRect().height, full: e.scrollHeight }));
  expect(opening.anims, 'tidak ada animasi buka').toBeGreaterThan(0);
  expect(opening.h, 'langsung terbuka penuh').toBeLessThan(opening.full);
  await expect.poll(() => panel.evaluate((e) => e.getAnimations({ subtree: true }).length)).toBe(0);
  const settled = await panel.evaluate((e) => ({ h: e.getBoundingClientRect().height, sh: e.scrollHeight }));
  expect(Math.abs(settled.h - settled.sh)).toBeLessThanOrEqual(1);
  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  const closing = await panel.evaluate((e) => ({ anims: e.getAnimations().length, hidden: e.hidden }));
  expect(closing.hidden, 'langsung tertutup').toBe(false);
  expect(closing.anims, 'tidak ada animasi tutup').toBeGreaterThan(0);
  await expect(panel).toBeHidden();
});

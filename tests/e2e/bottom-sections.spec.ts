import { test, expect } from '@playwright/test';
import { recordAnimations, heightAnimations } from './helpers/anim-log';

const IG = 'https://www.instagram.com/kira_academy/';
const ADDRESS =
  'Ruko Daan Mogot Baru, Jl. Bedugul No.15a Blok 5B, RT.8/RW.12, Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840';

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
  // Instagram tetap untuk galeri; tombol daftar di Kontak menuju formulir LMS.
  await expect(page.locator('[data-cta="kontak-daftar"]')).toHaveAttribute('href', 'https://lms.academykira.com/daftar');
  await expect(page.locator('[data-cta="kontak-daftar"]')).toContainText('Daftar Sekarang');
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

test('kontak: alamat, peta lazy, petunjuk arah, WhatsApp & email', async ({ page }) => {
  await page.goto('/');
  const k = page.locator('#kontak');
  await expect(k).toContainText(ADDRESS);
  const map = k.locator('iframe[src*="google.com/maps"]');
  await expect(map).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('[data-cta="kontak-arah"]')).toHaveAttribute('href', 'https://maps.app.goo.gl/isP6mHfPRoXkJAxd9');
  await expect(page.locator('#faq')).toContainText('Jl. Bedugul No.15a Blok 5B');
  const mail = k.locator('a[href="mailto:admisikira@gmail.com"]');
  await expect(mail).toHaveCount(1);
  await expect(mail).toContainText('admisikira@gmail.com');
  await expect(mail, 'mailto tidak boleh membuka tab kosong').not.toHaveAttribute('target', '_blank');
  await expect(k).not.toContainText('segera tersedia');
  const wa = k.locator('a[href="https://wa.me/6281295031000"]');
  await expect(wa).toHaveCount(1);
  await expect(wa).toContainText('+6281295031000');
  await expect(page.locator('[data-cta="sekolah-chat"]')).toHaveAttribute('href', 'https://wa.me/6281295031000');
});

test('FAQ: jawaban membuka & menutup dengan animasi, bukan seketika', async ({ page }) => {
  await recordAnimations(page);
  await page.goto('/');
  const btn = page.locator('#faq [aria-controls]').nth(1);
  const id = (await btn.getAttribute('aria-controls'))!;
  const panel = page.locator('#' + id);
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await expect(panel).toBeVisible();
  await expect.poll(() => heightAnimations(page, id)).toHaveLength(1);
  expect((await heightAnimations(page, id))[0], 'animasi buka terlalu singkat').toBeGreaterThanOrEqual(300);
  await expect.poll(() => panel.evaluate((e) => e.getAnimations({ subtree: true }).length)).toBe(0);
  const settled = await panel.evaluate((e) => ({ h: e.getBoundingClientRect().height, sh: e.scrollHeight }));
  expect(Math.abs(settled.h - settled.sh)).toBeLessThanOrEqual(1);
  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await expect.poll(() => heightAnimations(page, id)).toHaveLength(2);
  expect((await heightAnimations(page, id))[1], 'animasi tutup terlalu singkat').toBeGreaterThanOrEqual(300);
  await expect(panel).toBeHidden();
});

test('peta lokasi menunjuk koordinat ruko', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#kontak iframe')).toHaveAttribute('src', 'https://www.google.com/maps?q=-6.148316,106.708004&z=17&output=embed');
});

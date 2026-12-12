import { test, expect } from '@playwright/test';

const DOMAIN = 'https://academykira.com';

test('canonical & og:url memakai domain academykira.com', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${DOMAIN}/`);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${DOMAIN}/`);
});

test('robots.txt mengizinkan crawl & menunjuk sitemap', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toMatch(/User-agent: \*/);
  expect(body).toContain(`Sitemap: ${DOMAIN}/sitemap-index.xml`);
});

test('sitemap berisi halaman utama di domain academykira.com', async ({ request }) => {
  const index = await request.get('/sitemap-index.xml');
  expect(index.status()).toBe(200);
  expect(await index.text()).toContain(`${DOMAIN}/sitemap-0.xml`);
  const map = await request.get('/sitemap-0.xml');
  expect(map.status()).toBe(200);
  expect(await map.text()).toContain(`<loc>${DOMAIN}/</loc>`);
});

test('judul & deskripsi memakai istilah yang dicari orang tua', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Kursus Robotik, Coding & AI Anak di Jakarta Barat | KIRA Academy');
  const desc = await page.locator('meta[name="description"]').getAttribute('content');
  expect(desc).toMatch(/kursus robotik/i);
  expect(desc).toMatch(/coding anak/i);
  expect(desc).toContain('Kalideres, Jakarta Barat');
  expect(desc!.length).toBeLessThanOrEqual(170);
});

test('data terstruktur lembaga kursus terbaca di halaman', async ({ page }) => {
  await page.goto('/');
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  const ld = JSON.parse(raw!);
  expect(ld['@type']).toEqual(['EducationalOrganization', 'LocalBusiness']);
  expect(ld.url).toBe(`${DOMAIN}/`);
  expect(ld.address.postalCode).toBe('11840');
  expect(ld.logo).toMatch(/^https:\/\/academykira\.com\//);
});

test('teks halaman menyebut kursus robotik & ekstrakurikuler secara wajar', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero h1 + p')).toContainText('Kursus robotik dan coding');
  await expect(page.locator('#sekolah h2')).toContainText('Ekstrakurikuler robotik & coding');
});

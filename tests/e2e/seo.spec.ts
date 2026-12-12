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

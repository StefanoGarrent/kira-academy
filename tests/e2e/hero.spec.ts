import { test, expect, type Page } from '@playwright/test';

const bubbles = ['drone', 'mascot', 'ai'];
const box = async (page: Page, sel: string) => (await page.locator(sel).boundingBox())!;
const overlap = (a: { x: number; y: number; width: number; height: number }, b: typeof a) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

test('ikon melayang tidak menutupi gambar utama hero', async ({ page }) => {
  await page.goto('/');
  const card = await box(page, '#hero [data-hero-card]');
  for (let sample = 0; sample < 3; sample++) {
    for (const b of bubbles) {
      const bb = await box(page, `#hero [data-bubble="${b}"]`);
      expect(overlap(bb, card), `${b} menutupi gambar (sampel ${sample})`).toBe(false);
    }
    await page.waitForTimeout(700);
  }
});

test('ikon bisa di-drag dan kembali halus ke posisinya', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __settled: number[] };
    w.__settled = [];
    document.addEventListener('bubble:settled', (e) => w.__settled.push((e as CustomEvent<{ duration: number }>).detail.duration));
  });
  await page.goto('/');
  const el = page.locator('#hero [data-bubble="drone"]');
  const start = await el.boundingBox();
  const cx = start!.x + start!.width / 2;
  const cy = start!.y + start!.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 60, cy + 40, { steps: 4 });
  await page.mouse.move(cx + 120, cy + 80, { steps: 4 });
  const moved = await el.evaluate((e) => getComputedStyle(e).translate);
  expect(moved).toBe('120px 80px');
  await page.mouse.up();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __settled: number[] }).__settled.length)).toBe(1);
  const duration = await page.evaluate(() => (window as unknown as { __settled: number[] }).__settled[0]);
  expect(duration, 'kembali seketika, tidak halus').toBeGreaterThanOrEqual(250);
  expect(await el.evaluate((e) => getComputedStyle(e).translate)).toMatch(/^(none|0px( 0px)?)$/);
});

test('gelombang hero jadi pita: bawahnya menyambung mulus ke section berikutnya', async ({ page }) => {
  await page.goto('/');
  const res = await page.evaluate(() => {
    const hero = document.getElementById('hero')!;
    const next = document.getElementById('kenapa')!;
    window.scrollTo({ top: hero.offsetHeight - window.innerHeight / 2, behavior: 'instant' });
    hero.querySelector<SVGElement>('[data-anim="hero-wave"]')!.style.pointerEvents = 'auto'; // hanya untuk pengukuran
    document.querySelector<HTMLElement>('[data-float-chat]')!.style.display = 'none';
    const r = hero.getBoundingClientRect();
    const nextBg = getComputedStyle(next).backgroundColor;
    const xs = [0.03, 0.25, 0.5, 0.75, 0.97].map((f) => f * window.innerWidth);
    return {
      nextBg,
      edge: xs.map((x) => {
        const el = document.elementFromPoint(x, r.bottom - 2) as Element;
        return el instanceof SVGElement ? getComputedStyle(el).fill : getComputedStyle(el).backgroundColor;
      }),
      // pita (oranye) terlihat di atas tepi bawah
      ribbon: xs.some((x) => {
        for (let y = r.bottom - 4; y > r.bottom - 160; y -= 2) {
          const el = document.elementFromPoint(x, y);
          if (el instanceof SVGElement && getComputedStyle(el).fill === 'rgb(255, 138, 0)') return true;
        }
        return false;
      }),
    };
  });
  for (const c of res.edge) expect(c, 'tepi bawah hero terpotong (warna beda dengan section berikutnya)').toBe(res.nextBg);
  expect(res.ribbon).toBe(true);
});

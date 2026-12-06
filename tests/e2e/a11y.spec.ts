import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('tidak ada pelanggaran aksesibilitas (axe, WCAG A/AA)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).exclude('iframe').analyze();
  const summary = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 6).join(' | ')}`);
  expect(summary).toEqual([]);
});

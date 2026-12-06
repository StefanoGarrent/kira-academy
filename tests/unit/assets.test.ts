import { test, expect } from 'vitest';
import sharp from 'sharp';
import { existsSync } from 'node:fs';

const expected: Array<[string, number]> = [
  ['src/assets/brand/logo-horizontal.png', 1200],
  ['src/assets/brand/logo-negative.png', 1200],
  ['src/assets/brand/symbol.png', 512],
  ['src/assets/feed/feed-01.png', 1080],
  ['src/assets/feed/feed-02.png', 1080],
  ['src/assets/feed/feed-03.png', 1080],
  ['src/assets/feed/feed-04.png', 1080],
  ['src/assets/feed/feed-05.png', 1080],
  ['public/favicon.png', 512],
];

test.each(expected)('%s ada dengan lebar %i', async (file, width) => {
  expect(existsSync(file)).toBe(true);
  expect((await sharp(file).metadata()).width).toBe(width);
});

test('ilustrasi sementara tersedia', () => {
  expect(existsSync('src/assets/illustrations/characters.png')).toBe(true);
  expect(existsSync('src/assets/illustrations/mascot.png')).toBe(true);
});

test('logo horizontal transparan', async () => {
  expect((await sharp('src/assets/brand/logo-horizontal.png').metadata()).hasAlpha).toBe(true);
});

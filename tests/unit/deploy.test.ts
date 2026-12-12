import { test, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';

const read = (p: string) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');

test('.htaccess mengalihkan www ke academykira.com (301)', () => {
  const ht = read('public/.htaccess');
  expect(ht).toMatch(/RewriteEngine On/);
  expect(ht).toMatch(/RewriteCond %\{HTTP_HOST\} \^www\\\.academykira\\\.com\$ \[NC\]/);
  expect(ht).toContain('https://academykira.com/$1 [R=301,L]');
});

test('workflow deploy: tes dulu, lalu upload dist ke Rumahweb via FTPS', () => {
  const p = '.github/workflows/deploy.yml';
  expect(existsSync(new URL(`../../${p}`, import.meta.url))).toBe(true);
  const wf = read(p);
  expect(wf).toMatch(/branches:\s*\[\s*main\s*\]/);
  expect(wf).toContain('npm test');
  expect(wf).toContain('npx playwright test');
  expect(wf).toContain('SamKirkland/FTP-Deploy-Action');
  expect(wf).toContain('protocol: ftps');
  expect(wf).toContain('local-dir: ./dist/');
  for (const s of ['FTP_SERVER', 'FTP_USERNAME', 'FTP_PASSWORD']) expect(wf).toContain(`secrets.${s}`);
  expect(wf).toMatch(/needs:\s*test/);
});

test('di PR: login FTP dites dalam mode dry-run (tanpa upload)', () => {
  const wf = read('.github/workflows/deploy.yml');
  expect(wf).not.toContain("if: github.event_name != 'pull_request'");
  expect(wf).toContain("dry-run: ${{ github.event_name == 'pull_request' }}");
});

test('vercel.json: domain Vercel lama dialihkan permanen ke academykira.com (preview tetap jalan)', () => {
  const p = 'vercel.json';
  expect(existsSync(new URL(`../../${p}`, import.meta.url))).toBe(true);
  const cfg = JSON.parse(read(p));
  expect(cfg.redirects).toEqual([
    {
      source: '/:path(.*)',
      has: [{ type: 'host', value: 'kira-academy-eight.vercel.app' }],
      destination: 'https://academykira.com/:path',
      permanent: true,
    },
  ]);
});

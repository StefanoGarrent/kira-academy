import { defineConfig, devices } from '@playwright/test';

const externalBase = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: externalBase ?? 'http://localhost:4399' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 375, height: 667 } } },
  ],
  webServer: externalBase
    ? undefined
    : { command: 'npx astro preview --port 4399', port: 4399, reuseExistingServer: false },
});

import { defineConfig, devices } from '@playwright/test';

const externalBase = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: externalBase ?? 'http://localhost:4321' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: externalBase
    ? undefined
    : { command: 'npm run preview', port: 4321, reuseExistingServer: !process.env.CI },
});

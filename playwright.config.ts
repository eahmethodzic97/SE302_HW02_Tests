import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  use: {
    baseURL: 'https://sweetshop.netlify.app',
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10000
  },
  reporter: [['list']],
  projects: [
    {
    name: 'Chromium',
    use: { ...devices['Desktop Chrome'] }
  },
  {
    name: 'Firefox',
    use: { ...devices['Desktop Firefox'] }
  },
  {
    name: 'WebKit',
    use: { ...devices['Desktop Safari'] }
  },
  {
    name: 'Edge',
    use: { ...devices['Desktop Edge'] }
  }
  ],
});

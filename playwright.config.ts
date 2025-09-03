import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    headless: true,
    navigationTimeout: 12000000,
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    // { name: 'firefox', use: { browserName: 'firefox' } },
    // { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  timeout: 1200000, // 20 minutes for each action
});

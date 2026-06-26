import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './test',

  reporter: [
    ['./reporters/custom-reporter.js'],
    ['html', {
      open: 'on-failure'
    }]
  ],

  use: {
    headless: false,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    viewport: null,

    actionTimeout: 30000,

    navigationTimeout: 30000
  },

  expect: {
    timeout: 30000
  },

  projects: [
    {
      name: 'chrome',

      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome'
      }
    }
  ]

});
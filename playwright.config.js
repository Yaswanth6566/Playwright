// @ts-check

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  // Test folder
  testDir: './tests',

  // Maximum time for one test
  timeout: 50 * 1000,

  // Maximum time for assertions
  expect: {
    timeout: 5000,
  },

  // Run tests in parallel
  fullyParallel: true,

  // Don't allow test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests
  retries: process.env.CI ? 2 : 0,

  // Number of workers
  workers: process.env.CI ? 1 : undefined,

  // HTML Report
  reporter: 'html',

  // Shared settings
  use: {
    // Base URL (optional)
    // baseURL: 'https://example.com',

    // Run browser in headless mode
    headless: false,

    // Screenshot only on failure
    screenshot: 'only-on-failure',

    // Record video only on failure
    video: 'retain-on-failure',

    // Collect trace on first retry
    trace: 'on-first-retry',

    // Ignore HTTPS certificate errors
    ignoreHTTPSErrors: true,

    // Browser window size
    viewport: {
      width: 1366,
      height: 768,
    },

    // Maximum action timeout
    actionTimeout: 9000,
  },

  // Browser projects
  projects: [

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'Google Chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
    },

    {
      name: 'Microsoft Edge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },

  ],

});
import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Read environment
const env = process.env.TEST_ENV || 'qa';
dotenv.config({ path: `.env.${env}` });

export default defineConfig({

  testDir: './tests',

  timeout: 60000,

  expect: {
    timeout: 10000
  },

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
    ['junit', { outputFile: 'reports/results.xml' }]
  ],

  use: {

    baseURL: process.env.BASE_URL,

    headless: process.env.HEADLESS === 'true',

    viewport: {
      width: 1920,
      height: 1080
    },

    ignoreHTTPSErrors: true,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'on-first-retry',

    actionTimeout: 10000,

    navigationTimeout: 30000
  },

  projects: [

    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/
    },

    {
      name: 'chromium',
      use: {
        storageState: 'playwright/.auth/user.json',
        ...devices['Desktop Chrome']
      },
      dependencies: ['setup']
    },

    {
      name: 'firefox',
      use: {
        storageState: 'playwright/.auth/user.json',
        ...devices['Desktop Firefox']
      },
      dependencies: ['setup']
    },

    {
      name: 'webkit',
      use: {
        storageState: 'playwright/.auth/user.json',
        ...devices['Desktop Safari']
      },
      dependencies: ['setup']
    }

  ]

});
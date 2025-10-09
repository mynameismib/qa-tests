// playwright.config.js
const os = require('os');
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 300000,

  reporter: [
    ['list'],
    ['allure-playwright']
  ],

  projects: [
    // BACKEND TESTS (API)
    {
      name: 'backend',
      testDir: './backEndTests',
      use: {
        // fără browser — doar API testing
        baseURL: process.env.BASE_URL,
      },
    },

    // FRONTEND TESTS (UI)
    {
      name: 'frontend-chromium',
      testDir: './frontTests',
      use: {
        browserName: 'chromium',
        headless: false,
        ignoreHTTPSErrors: true,
        viewport: { width: 1280, height: 720 },
        launchOptions: {
          args: ['--ignore-certificate-errors'],
        },
      },
    },
    {
      name: 'frontend-firefox',
      testDir: './frontTests',
      use: {
        browserName: 'firefox',
        headless: false,
        ignoreHTTPSErrors: true,
        viewport: { width: 1280, height: 720 },
        launchOptions: {
          args: ['--ignore-certificate-errors'],
        },
      },
    },
    ...(os.platform() === 'darwin'
      ? [
          {
            name: 'frontend-webkit',
            testDir: './frontTests',
            use: {
              browserName: 'webkit',
              headless: false,
              ignoreHTTPSErrors: true,
              viewport: { width: 1280, height: 720 },
              launchOptions: {
                args: ['--ignore-certificate-errors'],
              },
            },
          },
        ]
      : []),
  ],
});

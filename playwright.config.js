// playwright.config.js
const os = require('os');
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './frontTests',          // folderul cu testele
  timeout: 300000,
  use: {
    headless: false,            // vezi browserul când rulează testul
    ignoreHTTPSErrors: true,    // ignoră problemele cu certificatele
    viewport: { width: 1280, height: 720 },
    launchOptions: {
    args: ['--ignore-certificate-errors']
    }
  },

  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
    ...(os.platform() === 'darwin' ? [{
      name: 'webkit',
      use: { browserName: 'webkit' },
     }] : [])
  ]
});
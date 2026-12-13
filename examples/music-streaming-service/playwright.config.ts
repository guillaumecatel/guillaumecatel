import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:47821',
    browserName: 'chromium',
  },
  webServer: {
    command: 'node --import ./e2e/mock-deezer.mjs server.mjs',
    url: 'http://127.0.0.1:47821/offline',
    env: { HOST: '127.0.0.1', PORT: '47821' },
    reuseExistingServer: false,
    timeout: 30_000,
  },
})

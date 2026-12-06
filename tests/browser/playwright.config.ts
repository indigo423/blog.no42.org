// Copyright 2026 Ronny Trommer <ronny@no42.org>
// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  workers: 4,
  retries: 0,
  forbidOnly: true,
  reporter: 'list',
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});

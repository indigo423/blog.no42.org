// Copyright 2026 Ronny Trommer <ronny@no42.org>
// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { Page } from '@playwright/test';

// The built pages link to PRODUCTION. The container under test answers on LOCAL.
// The test shares the container's network, so LOCAL is nginx's own port.
// The host port that "make run" publishes does not matter here.
const PRODUCTION = 'https://blog.no42.org/';
export const LOCAL = 'http://localhost:8080/';

const isBlog = (url: string) => url.startsWith(PRODUCTION) || url.startsWith(LOCAL);

/**
 * Starts watching a page for failures. Call it before the page loads anything.
 *
 * While watched, the page gets every production URL of the blog from the
 * local container, and requests to any other site are blocked. The page
 * never touches the network outside the container.
 *
 * Returns a function that lists the failures seen so far, one line each:
 * uncaught exceptions, console errors, and blog resources that failed to
 * load or came back with status 400 or higher. Blocked third-party
 * requests are not failures.
 */
export async function watchPage(page: Page): Promise<() => string[]> {
  const failures: string[] = [];

  await page.route(/^https?:/, async (route) => {
    const url = route.request().url();
    if (url.startsWith(LOCAL)) return route.continue();
    if (!url.startsWith(PRODUCTION)) return route.abort();
    try {
      // continue() cannot switch from https to http, so fetch and fulfill.
      const response = await route.fetch({ url: LOCAL + url.slice(PRODUCTION.length) });
      await route.fulfill({ response });
    } catch {
      await route.abort();
    }
  });

  page.on('pageerror', (error) => failures.push(`uncaught exception: ${error.message}`));
  page.on('console', (message) => {
    // Chromium logs every failed load, including the ones blocked above.
    // The two network listeners below report the loads that matter.
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) {
      failures.push(`console error: ${message.text()}`);
    }
  });
  page.on('requestfailed', (request) => {
    if (isBlog(request.url())) {
      failures.push(`request failed: ${request.url()} (${request.failure()?.errorText})`);
    }
  });
  page.on('response', (response) => {
    if (isBlog(response.url()) && response.status() >= 400) {
      failures.push(`status ${response.status()}: ${response.url()}`);
    }
  });

  return () => [...failures];
}

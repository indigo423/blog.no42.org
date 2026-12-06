// Copyright 2026 Ronny Trommer <ronny@no42.org>
// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import { test, expect, type Page } from '@playwright/test';
import { watchPage, LOCAL } from './watch-page';

// Loads the HTML with watchPage active and returns the failures it saw.
async function failuresOf(page: Page, html: string): Promise<string[]> {
  const failures = await watchPage(page);
  await page.setContent(html, { waitUntil: 'networkidle' });
  return failures();
}

test('reports an uncaught exception', async ({ page }) => {
  const failures = await failuresOf(page, `<script>throw new Error('boom')</script>`);
  expect(failures).toHaveLength(1);
  expect(failures[0]).toContain('boom');
});

test('reports console.error', async ({ page }) => {
  const failures = await failuresOf(page, `<script>console.error('bad thing')</script>`);
  expect(failures).toHaveLength(1);
  expect(failures[0]).toContain('bad thing');
});

test('reports a missing blog resource', async ({ page }) => {
  const failures = await failuresOf(page, `<img src="https://blog.no42.org/no-such.png">`);
  expect(failures).toHaveLength(1);
  expect(failures[0]).toContain('/no-such.png');
  expect(failures[0]).toContain('404');
});

test('loads blog resources locally', async ({ page }) => {
  const failures = await failuresOf(page, `<img src="https://blog.no42.org/favicon-32x32.png">`);
  expect(failures).toEqual([]);
  expect(await page.evaluate(() => document.images[0].naturalWidth)).toBeGreaterThan(0);
});

test('ignores third-party resources', async ({ page }) => {
  const failures = await failuresOf(
    page,
    `<img src="https://example.com/x.png"><iframe src="https://www.youtube.com/embed/x"></iframe>`,
  );
  expect(failures).toEqual([]);
});

test('blocks third-party requests', async ({ page }) => {
  // The container under another host name: reachable, but not the blog's origin.
  await failuresOf(page, `<img src="http://127.0.0.1:8080/favicon-32x32.png">`);
  expect(await page.evaluate(() => document.images[0].naturalWidth)).toBe(0);
});

test('passes a clean page', async ({ page }) => {
  expect(await failuresOf(page, `<p>hello</p>`)).toEqual([]);
});

test('reports a page that does not exist', async ({ page }) => {
  const failures = await watchPage(page);
  await page.goto(LOCAL + 'does-not-exist/', { waitUntil: 'load' });
  expect(failures()).toContain(`status 404: ${LOCAL}does-not-exist/`);
});

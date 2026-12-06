// Copyright 2026 Ronny Trommer <ronny@no42.org>
// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import { test, expect, type APIRequestContext } from '@playwright/test';
import { watchPage, LOCAL } from './watch-page';

const locs = (xml: string) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
const local = (url: string) => LOCAL + new URL(url).pathname.slice(1);

// Every page the sitemap of the local container lists, as local URLs, sorted.
async function sitemapPages(request: APIRequestContext): Promise<string[]> {
  const index = await (await request.get(LOCAL + 'sitemap.xml')).text();
  const pages: string[] = [];
  for (const sitemap of locs(index)) {
    pages.push(...locs(await (await request.get(local(sitemap))).text()).map(local));
  }
  return pages.sort();
}

test('every page of the sitemap loads without failures', async ({ context, request }) => {
  test.setTimeout(5 * 60_000);
  const pages = await sitemapPages(request);
  // An empty sitemap must fail the run. The site has 288 pages in December 2026.
  expect(pages.length).toBeGreaterThan(200);

  for (const url of pages) {
    const page = await context.newPage();
    const failures = await watchPage(page);
    // "load" is enough: the site's scripts have run by then, and images
    // that load later are covered by make test-links.
    const crashed = await page.goto(url, { waitUntil: 'load' }).then(
      () => [],
      (error) => [`navigation failed: ${error.message}`],
    );
    // Soft, so one run lists every broken page.
    expect.soft([...failures(), ...crashed], url).toEqual([]);
    await page.close();
  }
});

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const sources = await Promise.all(['index.html', 'live-events-v1305.js', 'item-find-locations.js'].map(read));
const fonts = [...new Set(sources[0].replaceAll('&amp;', '&').match(/https:\/\/fonts\.googleapis\.com\/css2?\?[^"']+/g))];
const events = sources[1].match(/const REMOTE_DATA='(https:\/\/[^']+)'/)?.[1];
const ref = sources[2].match(/const REF='([a-f0-9]{40})'/)?.[1];
assert.ok(fonts.length && events && ref, 'Find the app’s external font, event and bot sources');
export const urls = {
  fonts,
  events,
  bots: `https://raw.githubusercontent.com/RaidTheory/arcraiders-data/${ref}/bots.json`,
};
const catalogFallbacks = [
  'https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/catalog-data/items-full-snapshot.json',
  'https://api.github.com/repos/RaidTheory/arcraiders-data/contents/items?ref=main',
];

export async function installCommunityMediaRoutes(context) {
  const events = JSON.parse(await read('live-events.json'));
  const { bots } = JSON.parse(await read('tests/fixtures/item-find-locations.json'));
  // Exercise the app's fallback typography; local story/radio fonts and media remain real.
  for (const url of urls.fonts) {
    await context.route(requestUrl => requestUrl.href === url, route => route.fulfill({
      contentType: 'text/css',
      body: '/* External webfont isolated from community media tests. */',
    }));
  }
  await context.route(urls.events, route => route.fulfill({ json: events }));
  await context.route(urls.bots, route => route.fulfill({ json: bots }));
  for (const url of catalogFallbacks) {
    await context.route(requestUrl => requestUrl.href === url, route => route.fulfill({
      status: 503,
      json: {},
    }));
  }
}

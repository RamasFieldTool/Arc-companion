// Optional real-network probe. A remote outage is not an app UI regression.
import assert from 'node:assert/strict';
import { urls } from './helpers/community-media-externals.mjs';

const checks = [
  ...urls.fonts.map(url => [url, async response => {
    assert.match(response.headers.get('content-type') || '', /text\/css/i);
    assert.match(await response.text(), /@font-face/);
  }]),
  [urls.events, async response => {
    const json = await response.json();
    assert.ok(Array.isArray(json.conditions), 'expected an event conditions array');
  }],
  [urls.bots, async response => {
    const json = await response.json();
    assert.ok(Array.isArray(json) && json.length, 'expected a nonempty bot list');
  }],
];

const results = await Promise.allSettled(checks.map(async ([url, validate]) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(12_000) });
  assert.ok(response.ok, `HTTP ${response.status}`);
  await validate(response);
  console.log(`PASS external HTTP ${response.status} ${url}`);
}));
for (const [index, result] of results.entries()) {
  if (result.status === 'rejected') {
    const error = result.reason;
    console.error(`FAIL external ${checks[index][0]}: ${error.message}`, error.cause?.code || '');
    process.exitCode = 1;
  }
}

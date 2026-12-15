import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf("const CATALOG_CACHE_KEY='rftItemCatalogCacheV1';");
const end = app.indexOf('\nasync function boot(){', start);
assert.notEqual(start, -1, 'catalog cache constants exist');
assert.notEqual(end, -1, 'catalog cache helper boundary exists');
const helpers = app.slice(start, end);
const store = new Map();
const context = {
  localStorage: {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, String(value))
  },
  console: { warn() {} }
};
vm.createContext(context);
vm.runInContext(`${helpers}; globalThis.readCatalogCache=readCatalogCache; globalThis.saveCatalogCache=saveCatalogCache; globalThis.catalogCheckIsDue=catalogCheckIsDue;`, context);

const items = Array.from({ length: 520 }, (_, index) => ({ id: `cache-item-${index}`, name: { en: `Item ${index}` } }));
const checkedAt = new Date().toISOString();
assert.equal(context.catalogCheckIsDue(null), true, 'first visit checks upstream');
assert.equal(context.saveCatalogCache(items, 'mahcks', checkedAt), true, 'validated catalog saves');
const cached = context.readCatalogCache();
assert.equal(cached.items.length, 520, 'complete cached catalog restores');
assert.equal(cached.source, 'mahcks', 'catalog source provenance survives caching');
assert.equal(context.catalogCheckIsDue(cached), false, 'recent successful check suppresses another API request');
const localBase = items.slice(0, 51);
assert.equal(context.saveCatalogCache(localBase, 'local-fallback', checkedAt), true, 'small local fallback saves');
assert.equal(context.readCatalogCache().items.length, 51, 'small local fallback remains reusable');
assert.equal(context.catalogCheckIsDue(context.readCatalogCache()), true, 'legacy base cache automatically retries once after update');
store.set('rftItemCatalogRecoveryCheckV1', checkedAt);
assert.equal(context.catalogCheckIsDue(context.readCatalogCache()), false, 'a recent degraded check is throttled');
store.set('rftItemCatalogRecoveryCheckV1', new Date(Date.now()-16*60*1000).toISOString());
assert.equal(context.catalogCheckIsDue(context.readCatalogCache()), true, 'base data is rechecked after 15 minutes rather than 30 days');
context.saveCatalogCache(items, 'snapshot', checkedAt, '2026-10-31T13:39:14.485Z');
assert.equal(context.readCatalogCache().generatedAt, '2026-10-31T13:39:14.485Z', 'snapshot publication date remains separate from last successful check');

const oldDate = new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString();
context.saveCatalogCache(items, 'mahcks', oldDate);
store.set('rftItemCatalogLastCheckV1', oldDate);
assert.equal(context.catalogCheckIsDue(context.readCatalogCache()), true, 'cache refresh becomes due after 6 hours');

context.saveCatalogCache(items.slice(0,499),'mahcks',checkedAt);
assert.equal(context.readCatalogCache(),null,'undersized regular catalog rejected');
context.saveCatalogCache(items,'mahcks',new Date(Date.now()+3600000).toISOString());
assert.equal(context.readCatalogCache(),null,'future timestamp rejected');
store.set('rftItemCatalogCacheV1', JSON.stringify({ version: 1, source: 'mahcks', checkedAt, items: [...items.slice(0,519),items[0]] }));
assert.equal(context.readCatalogCache(), null, 'duplicate item IDs invalidate the stored cache');
console.log('monthly catalog cache validation, provenance and 6-hour refresh interval passed');

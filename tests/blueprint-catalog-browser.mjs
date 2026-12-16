import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const browser = await chromium.launch({ headless: true });
const errors = [];
try {
  for (const viewport of [{ width: 360, height: 800, mobile: true }, { width: 1280, height: 900, mobile: false }]) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.mobile,
      hasTouch: viewport.mobile
    });
    await context.addInitScript(() => {
      localStorage.setItem('arcLang', 'en');
      localStorage.setItem('arcUiLanguage', 'en');
      localStorage.setItem('arcLanguageOnboardingPending', '0');
    });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.locator('#appLauncher [data-app-target="blueprintDrawer"]').click();
    await page.locator('#blueprintDrawer[open]').waitFor({ state: 'visible' });
    await page.waitForFunction(() => /91/.test(document.querySelector('#blueprintSummary')?.textContent || ''));
    assert.match(await page.locator('#blueprintSummary').innerText(), /91/);
    await page.locator('#blueprintQ').fill('Emperor Gateway Conduit');
    const row = page.locator('.blueprint-row[data-id="emperor-gateway-conduit"]');
    await row.waitFor({ state: 'visible' });
    const info = page.locator('.blueprint-entry').filter({ has: row }).locator('details.blueprint-info');
    await info.locator('summary').click();
    const details = await info.locator('.blueprint-info-grid').innerText();
    assert.match(details, /Acquisition \/ source/i);
    assert.match(details, /Redirection/);
    assert.match(details, /Harvester Payload/);
    const box = await info.boundingBox();
    assert(box && box.x >= 0 && box.x + box.width <= viewport.width + 1, 'blueprint detail must fit viewport');
    await page.locator('#blueprintQ').fill('Equalizer');
    const equalizer = page.locator('.blueprint-entry').filter({ has: page.locator('.blueprint-row[data-id="equalizer"]') }).locator('details.blueprint-info');
    await equalizer.locator('summary').click();
    await equalizer.locator('.blueprint-info-grid').waitFor({ state: 'visible' });
    const condition = equalizer.locator('.blueprint-info-grid > div').filter({hasText:'Any major map condition'});
    assert.match(await condition.innerText(), /confirmed/i);
    const container = equalizer.locator('.blueprint-info-grid > div').filter({hasText:'Harvester'});
    assert.match(await container.innerText(), /community data/i);
    await page.locator('#blueprintQ').fill('Advanced Camera');
    const camera=page.locator('[data-id="advanced-camera"].blueprint-row');
    await camera.click();
    const learned=await page.evaluate(()=>localStorage.getItem('arc_blueprints_learned_v1'));
    assert.deepEqual(JSON.parse(learned),['advanced-camera']);
    for(const [lang,label] of Object.entries({de:'Erweiterte Kamera',en:'Advanced Camera',fr:'Appareil photo avancé',es:'Cámara avanzada',it:'Fotocamera avanzata'})){
      await page.evaluate(lang=>{localStorage.setItem('arcUiLanguage',lang);window.dispatchEvent(new Event('arc-language-change'))},lang);
      await page.locator('#blueprintQ').fill(label);
      assert.match(await camera.innerText(),new RegExp(label,'i'));
      assert.equal(await page.evaluate(()=>localStorage.getItem('arc_blueprints_learned_v1')),learned);
    }
    await context.close();
  }
  assert.deepEqual(errors, [], 'blueprint page should not throw browser errors');
  console.log('Blueprint browser check OK at 360px and 1280px: 91 entries, search and acquisition details.');
} finally {
  await browser.close();
}

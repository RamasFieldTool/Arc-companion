import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { installCommunityMediaRoutes } from './helpers/community-media-externals.mjs';

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const browser = await chromium.launch({ headless: true });
try {
  for (const scenario of ['normal', 'skip', 'reduced-motion']) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 900 },
      reducedMotion: scenario === 'reduced-motion' ? 'reduce' : 'no-preference',
    });
    context.setDefaultTimeout(20_000);
    await installCommunityMediaRoutes(context);
    // Save completion even if it fires before DOMContentLoaded in reduced-motion mode.
    await context.addInitScript(() => {
      document.addEventListener('rft:intro-finished', event => {
        window.__testIntroReason = event.detail.reason;
      }, true);
    });
    const page = await context.newPage();
    await page.goto(baseUrl, { waitUntil: 'commit' });
    if (scenario !== 'reduced-motion') {
      const intro = page.locator('[data-rft-intro]');
      await intro.waitFor({ state: 'visible' });
      assert.equal(await intro.locator('.rft-intro__ring').count(), 3);
      if (scenario === 'skip') {
        // Dispatch only after it is mounted and its button has an actual click handler.
        await page.locator('[data-rft-intro-mounted="true"] [data-rft-intro-skip]').click();
      } else {
        await page.waitForFunction(() => {
          const ring = document.querySelector('.rft-intro__ring');
          return ring?.getAnimations().some(animation => animation.playState === 'running');
        });
      }
    }
    await page.waitForFunction(reason => window.__testIntroReason === reason, ({
      normal: 'complete', skip: 'skip', 'reduced-motion': 'reduced-motion',
    })[scenario]);
    await page.locator('[data-rft-intro]').waitFor({ state: 'hidden' });
    console.log(`PASS startup intro: ${scenario}`);
    await context.close();
  }
} finally {
  await browser.close();
}

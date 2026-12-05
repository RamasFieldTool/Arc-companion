# Community media browser checks

With Playwright 1.56.1 and its Chromium installed, serve the checkout on
`127.0.0.1:4173` (or set `BASE_URL`). Run:

```sh
node tests/startup-animation-browser.mjs
node tests/raider-radio.mjs
STORY_TEST_WIDTH=360 node tests/raider-stories.mjs
STORY_TEST_WIDTH=390 node tests/raider-stories.mjs
STORY_TEST_WIDTH=430 node tests/raider-stories.mjs
```

Without `STORY_TEST_WIDTH`, the story script runs every width. The three slices
together preserve all 48 story cases, including the repeated Italian reloads.
The radio script still runs all 30 combinations and loads, plays and pauses the
actual local MP3. Suno popup destinations and YouTube URLs are checked without
depending on external providers to serve the music.

The content tests use the app's reduced-motion setting and replace unrelated
Google Fonts, live events and ARC bot responses with controlled responses.
They check fallback typography and the real local story/radio assets. Runtime
errors still fail; the radio suite still checks console errors too. A separate
browser check keeps ordinary intro animation, Skip and reduced motion covered.

Run `node tests/community-media-network.mjs` to probe the four live URLs
separately, including response shape. If needed, use the network/proxy setup
for your environment. In GitHub Actions, opt in to the diagnostic with
`check_external_media_dependencies` when manually dispatching Quality Gate.
A failure in this diagnostic is an external dependency result, not a failed
story or radio interaction.

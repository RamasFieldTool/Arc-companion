# V16 Quality Update – Audit tracker

Scope: security, data integrity, stability, maintainability. No new features.
Baseline audit: 1680c02 (2026-12-15). Development starts from main; recheck findings against current branch before changing code.
No production merge until independent review, regression tests and owner approval.

## Original tracking snapshot (pre-verification)

The current evidence and residual status are below.

| ID | Finding | Phase | Status |
|---|---|---|---|
| C-1 | Preview origin isolation | 1 | Implemented in code – tests pending |
| C-2 | Unsafe HTML and URL rendering | 1 | Partial implementation – tests pending |
| C-3 | Analytics/privacy mismatch | 1 | Implemented in code – tests pending |
| C-4 | Corrupt local storage handling | 1 | Partial implementation – tests pending |
| C-5 | Backup completeness and migration | 1 | Implemented in code – tests pending |
| I-1 | Catalog completeness | 2 | Open – revalidate |
| I-2 | API reliability | 3 | Partial implementation – tests pending |
| I-3 | Stale recipe overrides | 2 | Partial implementation – tests pending |
| I-4 | Canonical IDs and migration | 2 | Partial implementation – tests pending |
| I-5 | Cache freshness and validation | 3 | Partial implementation – tests pending |
| I-6 | Incomplete overlays | 2 | Open – revalidate |
| I-7 | Missing field semantics | 2 | Open – revalidate |
| I-8 | Fallback catalog | 3 | Open – revalidate |
| I-9 | Legacy IDs | 2 | Open – revalidate |
| D-1 | Quest data | 2 | Open – revalidate |
| D-2 | Blueprint acquisition | 2 | Open – revalidate |
| D-3 | Stash and goals | 2 | Open – revalidate |
| D-4 | Map evidence | 2 | Open – revalidate |
| D-5 | Live event freshness | 2 | Partial implementation – tests pending |
| D-6 | Outpost and amplified data | 2 | Open – revalidate |
| D-7 | Community media and permissions | 4 | Open – revalidate |
| D-8 | Data hygiene | 3 | Open – revalidate |
| C-6 | Global architecture | 4 | Open – revalidate |
| C-7 | Deployment allowlist | 3 | Partial implementation – tests pending |
| C-8 | Performance | 4 | Partial implementation – tests pending |
| C-9 | Image optimization | 4 | Open – revalidate |
| C-10 | Localization | 4 | Open – revalidate |
| C-11 | Accessibility | 4 | Open – revalidate |
| C-12 | CI reliability | 3 | Partial implementation – tests pending |
| C-13 | Documentation and licensing | 4 | Open – revalidate |
 
For every finding record evidence, affected files, fix commit, regression test results, remaining uncertainty and independent review. Unknown game values must remain unknown. Preserve existing user data. Phase 5: independent audit and release approval.

## Interim changes

Catalog cache: six-hour refresh, minimum 500 for regular catalogs, future timestamp guard; updated cache tests (not yet run). Recipe conflicts retain evidence without overriding data. Map and search escaping, local storage recovery, Outpost backup, analytics removal and preview disabling implemented in part. Pages exclusions require runtime dependency verification. Live-event staleness additionally checks sync age. Quality gate triggers on v16-quality pushes. No finding is release-approved yet.

## V16 review evidence and release decision

This inspection continues the existing branch; production base `1680c02` is untouched. The evidence below distinguishes a code fix, test evidence, external data, and the independent sign-off. Regression results belong to the tested commit only.

| ID | Evidence and change | Remaining verification / limitation |
|---|---|---|
| C-1 | `4172e77` removed same-origin PR preview deployment; Pages workflow now checks out `main` only on a push to `main`. | No V16 deployment; verify production workflow configuration at independent review. |
| C-2 | Existing changes use escaped display values and URL policy in the search, blueprint, map and weapon-case modules. Runtime suite exercises normal inputs and source outages. | No blanket security certification; a project-wide CSP is deferred until the inline-script migration is independently reviewed. |
| C-3 | `ccf5423` removes the app's automatic Cloudflare beacon; privacy policy still lists external data/font services. | Host-level injection on production not asserted; inspect fresh deployed build before publication. |
| C-4 | `app.js` guarded progress parsing preserves raw invalid data and a recovery copy when available. Safety regression covers malformed stock without losing the raw value. | This is not a rewrite of all historical storage modules. Restricted/private-browser storage remains a device-level check. |
| C-5 | Backup format 2 explicitly includes Outpost, imports format 1, preserves Outpost when omitted, and accepts explicit null as a clear operation. Browser round trip, fresh profile, legacy migration, rejection and quota rollback are covered by `tests/user-data-safety.mjs`. | Retain V15 export before updating: V15 cannot restore format 2. Real Android file-picker flow is not covered by emulation. |
| C-6 | Catalog now calls `RFTCatalogFetch` instead of replacing global fetch. Direct pagination/backup tests and runtime scenarios cover source isolation; other modules retain the existing loader order. | Whole-app module migration and observer consolidation would be a separate refactor, not declared complete. |
| C-7 | `scripts/pages-runtime-files.txt` is an explicit allowlist; `tests/pages-artifact.mjs` checks exclusions and runtime assets. | Test deployment intentionally not performed; run independent packaged browser smoke. |
| C-8 | Existing ID index and lazy map initialization retained. One Google Fonts stylesheet request; Radio cover payload down from 6,559,221 to 657,456 bytes for four covers. | No unmeasured startup or frame-rate claim. Search debounce and lazy initialization of legacy content modules are not claimed. |
| C-9 | Four Radio covers are local WebP; removed five split parts. Asset test checks WebP and size; Radio browser test checks decoding, image loads and unchanged playback/navigation. | Map geometry and original story assets left unchanged; reducing them without a rendered comparison could degrade maps/art. |
| C-10 | Existing five-locale regressions run on unchanged language IDs; map chrome has one five-language label owner and tested localized zoom/control text. | Whole-app dictionary unification is not claimed. |
| C-11 | Pendola regression now checks 44px primary controls, visible focus, keyboard pan, Tab wrap and Escape focus return. | Map/list equivalence and full-device accessibility audit remain out of scope of the targeted fix. |
| C-12 | Previous failing run 49660952977 stopped at the Android Pendola action hint. `b86eeaf` fixes image loading without changing expectations; run 49668216498 passed that step. Candidate static suite adds source and artifact checks; token is scoped to GitHub API; scheduled write runs are serialized. | Review final whole-workflow outcome; external jobs may still flag actual outages. |
| C-13 | Added change, contribution, provenance and security guidance; version and document metadata updated. | No invented blanket license; PWA and telemetry are not part of this update. |
| I-1 | Baseline provider-relative completeness is tested; 7 of 13 exact live page requests did not return usable responses in the audit environment. Added eleven separately corroborated keys, codes and trinkets. See [item-by-item comparison](v16-i1-coverage.md). | No independently established current global item total, no unverified imports or completeness claim. |
| I-2 | Guarded per-page validation, retries and complete-source substitution; multi-fallback browser scenarios including HTTP 200 short pages. | Mahcks availability is outside the app. No claim of consistently live data. |
| I-3 | Preserve explicit null, zero or live recipe conflicts; only backfill absent values with evidence, without overwriting the selected provider's data. | No unverified current recipe overrides shipped. |
| I-4 | Guard matches actual `crash_mat` in 588-row source snapshot and preserves the ID, with 24 m wording in five locales. Legacy pins do not steal conflicting identities or break loads. | In-game label/inventory and actual Android are not asserted. |
| I-5 | Six-hour normal refresh, 15-minute degraded retry, 500-record normal cache minimum, unique IDs, future-time guard. Cache suite verifies policy. | A locally valid cache is not proof of game completeness. |
| I-6 | Supplemental rows keep explicit authoritative nulls, merge partial locales, and do not reattach stale image evidence. Test covers supplement with live and offline routes. | Unsupported fields stay unknown; no inferred image/recipe. |
| I-7 | Distinguish explicitly nonrecyclable, missing and pending recycle data; keep overlay provenance. | Mixed external schemas still lack some original metadata. |
| I-8 | Validated full remote snapshot precedes RaidTheory and explicit restricted emergency base. Browser gate verifies all-fail labels and cache recovery. | Emergency base is deliberately partial; not a full offline catalog. |
| I-9 | Identity pin conflicts and unavailable persistence are handled without rewriting owned/planning records. | Names and aliases not backed by sources are not changed. |
| D-1 | Published quest snapshot + supplement has same 123 normalized English story titles as ARC Tracker excluding research. Added documented Flickering Flames objectives (community-sourced) and retained Vaulto. | Title agreement does not verify every objective, XP or game-current state. |
| D-2 | 91 unique blueprint entries checked. Six acquisition changes sourced to Embark 2.3.0; desktop and mobile browser cases passed on data package. | Unknown acquisition or recipes remain unknown. |
| D-3 | Stash 10–12 now use 300k / 750k / 1.5m coins. Embark confirms +2 tiers and 328 maximum before bonuses; costs and intermediate slots cite dated community data. Existing goal keys and historical completion remain unchanged. | No unsourced project/Envoy/Expedition bonuses added to calculations. |
| D-4 | Pendola load and map-hint race fixed; desktop/Android-emulated regression covers both. Evidence label clarifies maps are approximate and not verified in-game. | No unverified coordinates, Storm Huts, extractions, or reconciled spawn totals asserted. |
| D-5 | Stale/expired timed feeds cannot present offers as current; the data health diagnostic rejects a feed with no unexpired European windows, existing five-language UI regression retained. | Old packaged feed is historical emergency data, not proof of a current rotation. |
| D-6 | Existing checks cover 101 displayed Outpost records and 15 Amplified families; research graph distinguishes archived evidence from UI coverage. | Individual unverified in-game requirements not filled in. |
| D-7 | Original titles, credits, and tracks retained; local WebP, permission guidance, contest manifest and community test. | Existing per-work rights lacking records remain for the owner; no authorization inferred from copyright notices or attribution. |
| D-8 | Provider/date/verification status carried in catalog metadata and new Stash sources; data validators guard schema, ID uniqueness and shape. | Do not bulk-delete unidentified files or normalize persisted IDs blindly. |

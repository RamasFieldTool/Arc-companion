# V16 Quality Update – Audit tracker

Scope: security, data integrity, stability, maintainability. No new features.
Baseline audit: 1680c02 (2026-12-15). Development starts from main; recheck findings against current branch before changing code.
No production merge until independent review, regression tests and owner approval.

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

# Ramas Field Tool V16: handoff for independent Muse review

**Release status: not approved, no production merge.** Review the exact `v16-quality` commit selected by the owner, not a moving branch or an old green run. The production comparison base is `1680c02cde39e596f69d45e21621cafb1137c340`.

## Scope and evidence

- [All 30 findings, affected files, evidence and residual uncertainty](v16-quality-audit.md)
- [Item coverage baseline and follow-up qualification](v16-i1-coverage.md)
- [Change record](../CHANGELOG.md)
- [Branch comparison](https://github.com/RamasFieldTool/Arc-companion/compare/main...v16-quality)
- [GitHub Actions runs on the development branch](https://github.com/RamasFieldTool/Arc-companion/actions?query=branch%3Av16-quality)

## Independent release checks

1. Record the commit ID and check both mandatory Quality Gate jobs at that ID. A skipped optional network diagnostic or a previously cancelled run is not a green browser result. Confirm no regression was bypassed. On Pendola, verify desktop and Android touch emulator, switching maps, map image/hint after load, zoom and markers, five locale controls, keyboard pan, Escape and focus return.
2. Use a disposable profile **on a different origin from production**. Export legacy format 1 before upgrading; test V1 into V16 without resetting omitted Outpost, Weapon, Amplified or personal-planning data; V2 into a fresh V16 profile, explicit null, invalid file rejection, injected quota failure and persistence after reload. V15 does not import V2; that fact must be shown in release communication. Verify actual download/import once on physical Android rather than inferring it from emulation.
3. Compare runtime packaging with the manifest and grep the published candidate for unexpected development assets. Exercise maps, Quests, Outpost, Radio, Stories and representative media in all five UI languages. Measure actual UX separately from asset-byte reductions.
4. Recheck sourced rows against current game evidence and maintain the limits in the audit. In particular, a partial Mahcks response, mismatched provider taxonomy and a missing original 64-row list do not establish total coverage. Preserve unknown values, original saved IDs and source date labels. Confirm no unpublished contributor data or unsupported rights claims.
5. Review security and storage changes defensively. A targeted fix is not certification of all legacy scripts. Confirm no production preview deploy, no first-party app beacon and no regression in ordinary storage. Check that unreadable progress raises a localized warning and normal saves leave it untouched until a valid backup is imported.
6. Return a disposition per finding: accepted with evidence, needs work, or residual risk accepted by owner. Do not merge while CI is incomplete or failed, a critical issue remains unresolved, or independent approval is absent.

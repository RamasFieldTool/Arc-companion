# V16 localisation: five selectable languages
This changes display text only. It does not change game mechanics, sources, stable IDs, backup format, quantities or player progress. New text is a tool translation unless independently verified in the game. Proper names such as Anvil and Rattler, as well as creator-chosen titles and credits, retain their identity.

## Fixed here
- Weapon tiers, current and saved plan labels and material totals use the selected UI language. Four Frozen Trail materials with copied English values use a shared presentation dictionary in the planner, item search and Amplification views.
- Amplification option and research titles use the same dictionary in the planner, Outpost and item uses. The two known copied English research objectives have translations without changing the numeric requirements or omitting the caveat.
- The eight built-in workshop/Stash goal names are present in all five languages.

- All 91 blueprint names have bundled DE/EN/FR/ES/IT labels, independent of catalog availability. References use the repository's 588-record item snapshot for 82 matches and descriptive labels for the other nine; only the Aphelion lookup alias is changed, not its learned-state ID. The compound condition helper now translates Locked Gate without changing stable event fields.

- All 58 names in the bundled emergency item list now have all five locales. The existing in-project item snapshot covers 51 of these FR/ES/IT names; seven use descriptive tool translations. Numeric item data are unchanged. The 26 distinct legacy usage notes now have presentation translations; raw source text is retained.

- The ten distinct bundled blueprint acquisition notes and eleven existing supplemental quest objectives now display in all five languages. Objective IDs still hash the original unmodified data. No objectives were added where the source has none.

## Still to audit
The screenshots and regressions cover only the named flows, not all runtime content. Coverage of missing upstream quest objectives is a separate data issue. Map labels, community catalog rows and timed feeds need separate audits. A missing localised field or identical spelling is a review flag, not proof of an error (for example, proper names can match across languages). Do not replace missing gameplay facts or claim a descriptive translation is the official game term.

### Live map conditions

The local schedule and the 16 December 2026 live schedule had 18 distinct condition names between them. All have localized display names; these are editorial translations, not claims about strings in the game client. New names not in the glossary get a localized missing-translation label in non-English views rather than silently displaying English. Reminder identity, feed records and schedules still use their original identifiers and timestamps. Stella Montis and Riven Tides are shown as proper names. Sources: bundled `live-events.json`, the published `live-events-data` branch, and [Embark's map conditions page](https://arcraiders.com/map-conditions).

The shared map view now owns its five-language selector, status, marker descriptions, attribution labels and correction-email draft instead of letting global FR/ES replacements overwrite the view. Map IDs, coordinates, source URLs and illustration images are unchanged. Map-specific overlays and labels printed into images are separate surfaces and are not claimed as complete.

Dam Battlegrounds and Buried City now localize the layer controls in Italian instead of falling back to German. Dam's untranslated extraction names and descriptive ARC locations use editorial equivalents; Italian also has the existing Buried City station, hatch and marker notes. These are presentation changes only. Coordinates, source metadata, IDs and verification status are unchanged.

### Follow-up: live item card language
The description and recycling hint now use the selected UI language instead of the older German/English search engine toggle. When the source has descriptive text but no translation for the selected language, the card explicitly says the translation is unavailable; an item with no description still shows none. Structured recycling data and explicit non-recyclability are kept distinct. No source records, IDs, recipes, quantities or saved progress are rewritten.

Open: matching missing live item names against the existing verified catalog snapshot, without guessing names or losing the ability to search by the original form. Community content and remaining map text are separate checks.

The item search now requests a names-only view of the existing validated catalog snapshot when a search in a non-English locale encounters missing item-name translations. The active catalog name wins. Snapshot text is eligible only for the same ID and the same normalized source English name; values, recipes, progress and catalog status do not change. Both source and accepted translated names remain searchable. If no matching translation is available, the original is explicitly marked rather than presented as translated. This does not certify the snapshot's wording as official or complete.

When snapshot names arrive while a recipe or amplified-use panel is open, the search refresh keeps that panel open. The test covers a response that completes after the reader has opened a recipe. Story screens now call out an original-language-only story in the chosen UI language and translate editorial notes separately from the author's text. No new translation of an authored work is included.

The find-locations regression now serves a controlled catalog snapshot and checks the Italian name while retaining the English search query. The previously copied Frozen Trail English placeholders no longer masquerade as translated names or descriptions for the affected records. Pendola's overlay and landmark list use localized editorial labels and its marker detail and accessibility text use translated descriptions; no map position, evidence record, recipe or saved identity was changed.

# I-1 reviewer note: fallback item-search coverage

**Scope.** Replayed the catalog transformations from integrated test commit 54d5e49. Input: RFT's actual catalog-data branch snapshot (588 unique records, generated 2026-10-31) plus versioned manual Soul's Offering supplement. Executed production catalog-update, Frozen Trail and cosmetic extension functions in a clean VM. Output: 661 item-search records. Compared with the ARC Tracker API payload generated 2026-12-08 (1005 records), first by exact ID, then by normalised English name and stencil suffix. This is a comparison of the fallback route, not all live users or the game client.

| Original group | Recheck |
|---|---|
| 8 blueprints | Eight item rows absent (Advanced Camera, Banjo, Bantam, Stiletto, Grappling Hook, Tether Launcher, Yank Grenade, Emperor Gateway Conduit), all eight present in dedicated 91-entry tracker. |
| 7 keys | Four Pendola Pass keys (Observatory, Old Town, Railyard, Train Station), Emperor Gateway Conduit, Storm Hut Override Code, Expired Override Code absent as search items. |
| 15 Research records | All absent from item search; these are research entries in comparator taxonomy, not necessarily stash items. Some covered in dedicated planner/Outpost data. |
| 5 modules and 3 Couplers | All absent as item rows. Five module IDs also appear as ingredients/references in weapon-planner data. |
| Three special records | Emperor Beacon, Ruined Emperor Beacon and Frigate Diagnostic Node all absent. |
| Stencils | 14 current names match despite differing IDs/cosmetic suffix; seven names absent: Exuvia, Fulgurite, Golden Olive, Malocchio, Sundog, Taurus, Tiger Iron. Comparator predates patch 2.10's Remnant set. |
| 4 trinkets | Arcade Duck, Frosty Duck, MRI Duck and Bronze Statuette all absent. |

Raw ID-only difference: 362. Exact match + normalised names: 358. Fourteen stencil names then align on removing the artificial “Stencil” suffix. Furniture/design/room variants (209 rows), research, and weapon configurations do not share one classification between these sources. The external audit cites an unprovided original detailed list for the remainder of “64 core items”, so the exact aggregate is not verified. **52 explicitly enumerated records and groups are absent from fallback item search; 8 have tracker coverage, 15 are a different record type, and at least 5 are referenced as planner ingredients.** The numbers are not interchangeable with 52 missing gameplay items.

Sources: [RFT snapshot](https://raw.githubusercontent.com/RamasFieldTool/Arc-companion/catalog-data/items-full-snapshot.json), [ARC Tracker comparator](https://arctracker.io/api/items), [Embark Frozen Trail 2.0](https://arcraiders.com/news/frozen-trail-2-0-update), [Embark 2.9.0](https://arcraiders.com/news/live-update-2-9-0), [wiki key index](https://arcraiders.wiki/wiki/Keys), [wiki stencil index](https://arcraiders.wiki/wiki/Stencils), [wiki amplification](https://arcraiders.wiki/wiki/Amplified_Weapons) and [wiki coupler](https://arcraiders.wiki/wiki/ARC_Conductive_Coupler). Community references corroborate names where noted but are not in-game verification or a grant to reuse descriptions, assets, or bulk datasets.

## Narrow follow-up patch

The patch adds 11 corroborated ordinary item records: all seven keys and all four named trinkets above. Each item has an explicit wiki source URL, canonical ARC Tracker ID/English display name, and category; remaining properties are absent by design. No descriptions, stat tables, images or placement claims are imported. Coverage runs across the selected catalog paths, adds only absent rows, respects exact existing IDs and same-category equivalent names, and cannot overwrite saved progress or richer upstream records. Blueprint items remain in the tracker; ambiguous taxonomy, marketplace/event stencil sourcing, and research/project/weapon rows remain out of this patch. This does not close the unnamed remainder of I-1.

## V16 response

A narrow supplement provides eleven known ordinary items: four Pendola Pass keys, the two Override Codes, Emperor Gateway Conduit and four trinkets. Only stable IDs, English names, type and provenance are provided; translated names, values, recipes, recycling and assets were not inferred. Where no translation has been confirmed the UI uses the English source label. Existing data wins and equivalent names are deduplicated. The remaining names and mixed source domains above are not represented as resolved.

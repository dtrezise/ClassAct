# Import and Export Formats

**Status: WORKING**

## Public matter export

- UTF-8 JSON.
- One array of matter objects conforming to `schemas/matter.schema.json`.
- Stable `CA-MAT-*` IDs and lower-kebab-case slugs.
- ISO 8601 full dates where exact dates are known; human display dates may remain separate.
- HTTPS source links with retrieval dates.
- No confidential identifiers or relationships.

## Controlled vocabularies

`data/vocabularies.json` is the seed registry. Future imports must reject unknown values or place them in a review queue; they must not silently invent public statuses.

## Future archive package

An export package should contain:

1. `manifest.json` with export ID, schema versions, generated time, generator version, record counts, and checksums.
2. `matters.json`, `sources.json`, `events.json`, and `corrections.json` as normalized records.
3. A human-readable methodology and license/provenance statement.
4. No confidential or restricted tables.

## Import safety

Imports are quarantined, scanned, parsed without active content, validated, deduplicated, provenance-labeled, and reviewed before publication. Importing a record never grants it “documented” status automatically.

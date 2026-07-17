# Private Data Boundary

**Status: WORKING**

## Public repository rule

This repository may contain public records, public citations, public editorial metadata, schemas, and explicitly synthetic fixtures. It must not contain real names tied to private submissions, contact details, potential-client facts, safe-contact preferences, conflicts results, engagement status, whistleblower identity, privileged content, sealed content, unredacted evidence, donor identity, or payment data.

## Boundary design

- Public matter service receives only an allowlisted export.
- Confidential intake service uses separate storage, keys, access policy, logs, backups, and retention.
- Counsel-review systems reference confidential payloads through opaque IDs, not copied text.
- Search, analytics, error reporting, support, and test environments receive privacy-filtered data.
- A public export requires a review event and records the schema version and source revision.

## Repository directories

- `data/`: public seed/export data only.
- `schemas/`: contracts without real records.
- `fixtures/private/`: synthetic fixtures marked as such.
- Paths ignored by git (`data/private`, `evidence/private`, `submissions`, `.secrets`) are not approved storage; they are guardrails against accidental commits.

No local folder substitutes for an approved confidential system.

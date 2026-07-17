# Data Architecture

**Status: WORKING**

## Principles

Permanent IDs, normalized relations, controlled vocabularies, explicit privacy classification, source provenance, immutable event history, review attribution, validation at boundaries, and allowlisted public exports.

## Core entities

- Matter, filed case, court, agency, docket, filing, party, official, government entity, defendant capacity.
- Counsel, firm, legal theory, claim, relief, defense, immunity, standing basis, exhaustion requirement, notice event, limitation period.
- Class definition, certification event, eligibility criterion, potential participant, confidential intake, conflicts check, engagement status.
- Source, citation, evidence item, procedural event, deadline, review event, correction, audit entry.
- Future funding campaign, pledge, donation, refund, use-of-funds entry, payment event, consent, communication, expert.

## Trust-zone partition

| Zone | Example records | Storage rule |
|---|---|---|
| Public | Published matters, public sources, corrections | Build-safe allowlisted export |
| Internal | Research leads, unpublished drafts | Authenticated separate store |
| Restricted | Conflicts, legal analysis, deadlines | Counsel-controlled least privilege |
| Confidential | Identity, contact, submission payload | Separate encrypted infrastructure |

Public and confidential records may share opaque IDs only through a controlled service; public bundles never contain confidential foreign keys or payloads.

## Current implementation

`data/matters.json` is the public seed dataset. `schemas/matter.schema.json` defines its public contract. `schemas/private-intake.schema.json` defines only a future opaque confidential envelope; the repository fixture contains no person or submission.

## Future migration approach

Add append-only migrations, schema versions, export manifests, checksums, tested rollback/restore procedures, and a reviewable public-export transform before adding persistence.

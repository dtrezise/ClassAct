# Case Status Vocabulary

**Status: WORKING**

Machine values live in `data/vocabularies.json`. Public labels must map to one controlled value and may not imply certification, merits, or participation not present in the record.

## Intake and research

`tip_received`, `preliminary_research`, `awaiting_legal_review`, `counsel_reviewing`, `conflicts_check_pending`, `investigation`, `monitoring_only`.

## Pre-filing gates

`administrative_notice_required`, `exhaustion_pending`, `pre_filing`.

## Litigation

`filed`, `awaiting_service`, `motion_to_dismiss_pending`, `motion_to_dismiss_decided`, `discovery`, `summary_judgment`, `trial`, `judgment_entered`, `appeal`.

## Class procedure

`proposed_class_only`, `class_certification_requested`, `class_certified`, `certification_denied`.

## Resolution

`settlement_proposed`, `settlement_approval_pending`, `settlement_approved`, `dismissed_with_prejudice`, `dismissed_without_prejudice`, `withdrawn`, `closed`.

## Copy rules

- `filed` does not mean allegations were proven.
- `motion_to_dismiss_decided` must identify whether claims survived, were dismissed, and on what grounds.
- `class_certification_requested` is not `class_certified`.
- `settlement_proposed` is not final until required approval.
- `closed` must include the disposition and appeal posture.

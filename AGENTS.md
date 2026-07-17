# Class Act agent instructions

## Project posture

- Status remains **WORKING** until Dan explicitly approves another status.
- This repository is Class Act's canonical implementation workspace.
- Treat Class Act as independent in branding, datasets, assumptions, and political conclusions.
- Follow global model-routing governance from `~/.codex/AGENTS.md`; this repo currently has no `MODEL_ROUTING.md` or `.ai-routing.local.yaml`.

## Non-negotiable boundaries

- Do not accept money, evidence, whistleblower material, potential-client data, or privileged information.
- Do not imply an attorney-client relationship, legal eligibility, standing, class certification, filing, recovery, endorsement, or representation.
- Keep public data, internal research, attorney-review data, and confidential intake in separate trust zones.
- Never store real confidential intake in this repository, fixtures, logs, screenshots, tests, or public bundles.
- Label complaints as allegations and distinguish findings, holdings, procedural dismissals, settlements, disputes, and corrections.
- Use the controlled Act vocabulary for public engagement; never use “join the lawsuit” as a generic action, and never imply that choosing an Act confers legal status.
- Do not contact lawyers, experts, witnesses, participants, or donors without explicit authorization.
- Do not deploy or publish without explicit authorization.

## Implementation rules

- Public matters use permanent `CA-MAT-*` IDs and source provenance.
- Controlled terms live in `data/vocabularies.json`.
- Public case data must pass `pnpm validate:data`.
- Run `pnpm test` after material site or data changes.
- Preserve accessibility: semantic landmarks, labeled controls, keyboard operation, visible focus, sufficient contrast, and reduced-motion support.
- Add `DAN NEEDED` only when Dan must decide, approve, authenticate, pay, form an entity, select counsel, or authorize outreach/publication.

## Review authority

Software and editorial prototypes may encode review gates, but only qualified counsel in the applicable jurisdiction can approve individualized legal pathways, participation language, or funding structures.

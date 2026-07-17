# Product Requirements

**Status: WORKING**

## Users

- Public reader seeking a reliable explanation.
- Directly affected person exploring a future screening path.
- Source or witness seeking a future protected information channel.
- Editor verifying sources and procedural status.
- Licensed counsel evaluating jurisdiction, claims, conflicts, remedies, and language.
- Auditor reviewing corrections, approvals, and future use of funds.

## MVP requirements

| Area | Requirement | Current state |
|---|---|---|
| Public archive | Search and filter source-linked Case Files | Implemented with demonstrations |
| Case File | Stable ID, status, legal path, timeline, sources, barriers | Implemented |
| Act system | Separate Follow, Share, Inform, Seek Review, Stand, and Support concepts | Disabled six-Act prototype |
| Review | Counsel/editorial queue and approval concepts | Synthetic prototype |
| Corrections | Public method and revision-history model | Documented; no persistence |
| Data | Normalized public records, vocabularies, schemas | Implemented |
| Quality | Data, security-pattern, build, render, accessibility checks | Implemented baseline |
| Funding | No live payments | Enforced by product and hosting state |

## Acceptance criteria

- No page suggests automatic client, plaintiff, claimant, or class membership.
- Every Act states its effect, non-effect, availability, and required approval gate.
- Demonstration matters link to official records and state that participation is closed.
- Search, filtering, tabs, and review selection operate by keyboard.
- The build server-renders a deep-linked Case File.
- Public data contains no confidential-intake fields.
- No hosted project ID, payment dependency, upload endpoint, or external form action exists.

## Future gates

Real features require named owners, jurisdiction-specific counsel approval, threat-model update, privacy impact assessment, data-retention decision, accessibility review, incident-response plan, and production security testing.

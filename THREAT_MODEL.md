# Threat Model

**Status: WORKING**

## Protected assets

Potential-client identity, whistleblower identity, safe contact preferences, evidence and metadata, counsel work, conflict information, deadlines, donor identity, credentials, audit history, corrections history, and public-record integrity.

## Adversaries

Hostile officials or institutions, retaliating employers, harassers, doxxers, partisan manipulation campaigns, fraudulent submitters, compromised insiders, credential thieves, opportunistic litigants, scrapers, and attackers seeking to poison or deanonymize the record.

## Priority scenarios

| Scenario | Impact | Baseline mitigation |
|---|---|---|
| Confidential data enters public build | Critical | Separate infrastructure, allowlisted export, tests |
| False evidence drives publication | High | Quarantine, provenance, human review, corroboration |
| Account takeover of reviewer | Critical | MFA, least privilege, session controls, alerting |
| Metadata identifies a source | Critical | Safe preview, metadata review, redaction workflow |
| Strategic submission creates conflict | High | Conflicts gate before substantive review |
| Automated update publishes allegation | High | Automation creates review tasks only |
| Doxxing through search or logs | Critical | Data minimization, restricted logs, no public identifiers |
| Deadline silently changes | High | dual-source verification, assigned owner, audit event |
| Payment misuse or donor control | High | no-money MVP; counsel and accounting gates |

## Current risk reduction

The prototype has no real accounts, uploads, intake endpoint, durable application database, payments, or deployment. This reduces exposure but does not constitute a production security review.

## Production exit criteria

Architecture review, privacy impact assessment, abuse testing, secure code review, dependency review, incident exercise, backup/restore exercise, penetration test, counsel approval, and named operational owners.

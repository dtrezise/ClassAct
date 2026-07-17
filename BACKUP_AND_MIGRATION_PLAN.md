# Backup and Migration Plan

**Status: WORKING — production design only**

## Current state

The MVP has no application database. Source control preserves public code and seed records; it is not an approved backup for confidential data.

## Production requirements

- Separate backup policies for public, internal, restricted, and confidential zones.
- Encrypted backups with independent access control and key rotation.
- Defined recovery point and recovery time objectives.
- Retention schedules aligned with legal hold, client, privacy, and deletion obligations.
- Tested restore into isolated environments using nonproduction credentials.
- Tamper-evident backup and restore audit events.
- Geographic and provider risk assessment.

## Migration protocol

1. Version schemas and write forward migration plus tested rollback/compensating plan.
2. Snapshot and verify backups.
3. Run migration against synthetic and sanitized fixtures.
4. Compare record counts, constraints, checksums, and public-export output.
5. Obtain owner approval for high-risk confidential or privilege-bound changes.
6. Deploy with monitoring and a defined abort threshold.
7. Record migration ID, operator, timestamps, versions, and outcome.

## DAN NEEDED

Approve providers, budgets, retention policy, recovery objectives, and legal-hold authority before persistent production data exists.

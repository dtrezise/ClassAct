# Privacy, Security, and Whistleblower Protection

**Status: WORKING — real intake prohibited**

## Threat posture

Assume retaliation, doxxing, credential theft, impersonation, malicious submissions, fraudulent evidence, metadata leakage, legal process, preservation demands, insider misuse, and attempts to connect public matter IDs with confidential identities.

## Trust zones

1. **Public:** published Case Files, sources, status, corrections.
2. **Internal:** nonprivileged research queues and draft editorial work.
3. **Restricted:** conflicts, counsel work, deadline analysis, sealed-material references.
4. **Confidential:** potential-client identity, contact preferences, submissions, whistleblower data.

No confidential payload may be copied into a public record or public analytics event. Public exports use explicit allowlists, not “hide these fields” blocklists.

## Production controls required

Encryption in transit and at rest, strong role-based access, MFA, malware scanning, content-type validation, metadata review, tamper-evident audit history, rate limits, abuse prevention, secure backups, deletion and retention schedules, legal holds, incident response, redaction, consent versioning, safe contact preferences, and separate keys and infrastructure for confidential data.

## Intake warning

Future intake must warn users not to submit classified material, unlawfully obtained records, privileged communications, material under seal, or information they are prohibited from disclosing. False Claims Act and similar material may require seal and confidentiality protections and must never create a public page automatically.

## Current enforcement

There is no upload endpoint, personal-data form, authentication, durable store, notification service, or hosted project binding in the MVP.

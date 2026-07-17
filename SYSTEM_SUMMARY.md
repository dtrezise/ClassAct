# System Summary

**Status:** WORKING
**Updated:** 2026-07-16

## Purpose

Class Act is a no-money, attorney-review-ready civic accountability prototype. The system organizes public records and procedural context, demonstrates a precise six-Act engagement vocabulary, and exposes the review gates required before any live matter could accept information, screening requests, representative interest, or support.

## Implemented surfaces

1. Public landing page and searchable Case File directory.
2. Static Case Files generated from normalized public JSON.
3. Public methodology and corrections explanation.
4. Disabled “Act” workflow that stores and transmits nothing.
5. Synthetic review-queue interface with no authentication or persistence.

## Architecture

- Next-compatible React app built through vinext/Vite for Cloudflare Worker-compatible output.
- Public seed records in `data/matters.json`.
- Controlled vocabularies in `data/vocabularies.json`.
- Public and private-envelope JSON Schemas under `schemas/`.
- A synthetic, non-sensitive intake envelope fixture under `fixtures/private/`.
- Validation, credential-pattern scanning, build, and server-render tests.

## Explicitly absent

Authentication, durable data, real intake, uploads, conflicts checks, attorney work product, notifications, payments, matching, donor records, live docket monitoring, external messaging, and deployment.

## Readiness

Locally runnable and testable. Not legally reviewed, security audited, brand cleared, or approved for public use.

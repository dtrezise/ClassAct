# Class Act

**Status: WORKING — not approved for public launch**

Class Act is an attorney-review-ready civic-information and action prototype. It helps people understand credible challenges involving public institutions, follow source-linked procedural records, and choose a status-appropriate Act without implying representation, eligibility, class membership, or recovery.

> PUBLIC POWER REQUIRES PUBLIC ACCOUNTABILITY.

## Current local prototype

- Public landing page and searchable Case File directory.
- Two closed historical demonstration matters based on official records.
- Deep-linked Case Files with source, status, standing, barrier, and correction sections.
- Disabled “Act” prototype with six defined paths: Follow, Share, Inform, Seek Review, Stand, and Support.
- Synthetic counsel/editorial review queue.
- Normalized JSON fixtures, controlled vocabularies, schemas, validation, render checks, and a credential scan.
- No live intake, authentication, payments, matching, or notifications.
- Temporary public review build deployed through GitHub Pages; the project remains `WORKING` and is not approved as a production service.

## Run locally

Use the repository's pinned pnpm runtime:

```bash
pnpm install
pnpm dev
```

Then open `http://localhost:3000/`.

Validate the handoff:

```bash
pnpm test
```

## Trust boundaries

- `data/` contains public demonstration records only.
- `fixtures/private/` contains synthetic contract fixtures only; real private data is forbidden.
- Future confidential intake must use separate encrypted infrastructure and must never enter this repository or the public site bundle.
- `.openai/hosting.json` has no project binding. The temporary Pages release is a static public prototype with no server-side services.

## Demonstration sources

- [Brown v. Board of Education](https://www.archives.gov/milestone-documents/brown-v-board-of-education), National Archives.
- [City of Los Angeles v. Lyons](https://www.govinfo.gov/app/details/USREPORTS-461/USREPORTS-461-95/context), U.S. Government Publishing Office.

## DAN NEEDED

- Select initial launch jurisdiction and licensed counsel.
- Decide organizational form and governance.
- Approve any real intake, notification, authentication, outreach, domain, public deployment, or funding work.
- Commission formal brand clearance for “Class Act.”

See [SYSTEM_SUMMARY.md](SYSTEM_SUMMARY.md), [ROADMAP.md](ROADMAP.md), and [LEGAL_REVIEW_LOG.md](LEGAL_REVIEW_LOG.md) for the current handoff state.

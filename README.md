# Builder Trials

A public, database-backed app-builder comparison. Specifications and app records are stored in D1, rather than edited in a deployed JSON file. The owner can manage them at `/admin.html`; public visitors can read the comparison.

## Architecture

- `worker/server.js`: read API, owner-authorized mutations, validation, revision conflict handling and audit writes.
- `public/`: comparison table, detail pages and owner editor.
- `drizzle/`: immutable schema migrations applied by Sites before deployment.
- `seed/`: one-time inventory import. It contains no accepted QA results or previous QA project links. Later deployments never re-seed or overwrite data.
- `scripts/build.mjs`: bundles assets and one-time seed into a single Worker ES module. `dist/` is generated output.

## Data and editing

Specifications own prompts and the shared journey list. Apps reference a specification and builder, with deployment URL/version, status, notes and an optional QA project link. Linking a QA project does not import or accept its results.

The owner signs in using Sites' ChatGPT authentication. Every mutation checks the platform-verified owner identity on the server and requires a same-origin JSON request. Anonymous/public visitors cannot write. Database writes use revision checks so stale edits cannot overwrite newer changes. Audit entries track who changed which record and when. No deletion endpoint is exposed.

The deployment owner is configured as `bhackett@replay.io` in the server authorization check. This is an identity allowlist, not a secret or browser authorization decision. The app relies on Sites to verify and supply identity headers.

The initial catalog must be imported once through the owner's Initialize catalog button. After that, app/specification edits and accepted evaluations persist in D1 and are immediately available without builds or deployments.

## Evaluation imports

No QA runs are launched automatically. The owner can download an evaluation template for an app, run QA separately against the shared journeys, and import the results. The API requires:

- Current specification revision and recorded app deployment version.
- Every shared journey exactly once, including pending, blocked or incomplete cases.
- Evidence URLs for completed journeys.
- Findings with unique IDs and a known shared journey ID.

Scores use accepted cases, not arbitrary old project runs. Changing a specification revision hides old scores; changing an app's spec/deployment clears its accepted evaluation. Pending results are null, never zero bugs. Prior QA links and results remain excluded from the initial inventory.

## Validation and build

Node 22.12+ is required for SQLite-backed server tests; the production Worker has no Node or package dependencies.

```sh
npm test
npm run check
npm run build
```

Tests use SQLite and exercise authorization, foreign keys, persistence, audit records, optimistic concurrency, unsafe URLs, and strict evaluation imports. No builder trial apps are tested or modified by this repository.

## Hosting

`.openai/hosting.json` preserves the existing public Site identity and declares the D1 binding `DB`. Sites provides authentication and database provisioning. Deploy the source and Worker package through the Sites workflow. Keep migrations immutable after deployment. A rollback must preserve the database binding and schema compatibility.

## API

- `GET /api/catalog`: public database records.
- `GET /api/me`: current visitor's editor capability.
- `POST /api/admin/initialize`: owner-only one-time import.
- `PUT /api/admin/specifications/:id`: create (`revision: 0`) or update a spec.
- `PUT /api/admin/apps/:id`: create or update an app.
- `PUT /api/admin/apps/:id/evaluation`: validate/import an evaluation.

All writes require owner sign-in, `Content-Type: application/json`, same-origin `Origin`, and expected record `revision`. No API key or QA service credential is exposed to the browser.

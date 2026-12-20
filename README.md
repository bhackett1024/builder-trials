# Builder Trials

Public comparison of app builders against shared specifications and automated QA journeys.

## Run and verify

Requires Node 20+ and Python 3; there are no package dependencies.

```sh
npm test
npm run check
npm start
```

Open http://localhost:4173. Static deploy output is `dist/`.

## Data model

`dist/data/catalog.json` is the public, versioned source of truth:

- **Specification**: stable ID, title, source document, original prompt text file, and one shared list of intended test journeys.
- **App**: stable ID, specification ID, builder, deployed URL, builder URL, baseline notes and optional QA snapshot.
- **QA snapshot**: project URL, timestamp, findings, authored journeys and all run attempts. Never include secrets or private account information.

A score has two separate dimensions: reported bugs found and distinct shared journeys completed. Completion uses the latest recorded run for each specified case, not retry count and not merely an authored journey. `completed` status is not a claim of bug-free execution. Untested results remain null.

The initial dataset is the December 18, 2026 QA snapshot: 21 planned instances, six deployments, three QA projects, 109 authored journeys, 133 run attempts, and 111 findings. Initial prompts and the 50 CRM cases are preserved. Docs/Issues shared journeys have not yet been authored; do not fabricate historical tests.

Historical intervention and coverage limitations are visible on the site. Both Base44 apps were restored and published December 20, preserving login access. Existing CRM results predate rollback; neither restored deployment has a new QA result. Deployed app URLs may serve versions newer than the recorded results.

## Updating

Edit the JSON and prompt files, keeping IDs stable. Preserve the existing snapshot in version control before updating results. Run tests and update expected snapshot counts when intentionally importing a newer dataset. Never replace unknown results with zero. Changes to specification journeys should have an explicit version boundary before comparing old results with new denominators.

The site runs entirely in the browser. It does not call private QA APIs, alter builder apps, or launch tests. QA links/recordings can require separate authentication. Filters are shareable in the URL hash; a filtered CSV can be exported from the comparison table.

## Hosting

The `.openai/hosting.json` manifest identifies the hosted Site. Publish the unchanged `dist/` assets to any static host, or use the Sites source/deploy workflow. No database or runtime secrets are needed.

# Builder Trials

Public comparison of app builders against shared specifications and automated QA journeys.

## Run and verify

Requires Node 20+ and Python 3; no package dependencies.

```sh
npm test
npm run check
npm start
```

Open http://localhost:4173. Static deploy output is `dist/`.

## Model

`dist/data/catalog.json` contains specifications (original prompts and shared journey lists) and apps (specification instances tagged with a builder, deployment and QA project links).

`qaProject` is separate from `qa`: a project can exist without any accepted comparison result. `qa: null` means no comparable results. The comparison shows no bug count or completion score for those entries.

All previous QA results were removed from the current dataset because they were not based on the shared journey list. Findings, runs, recordings, coverage and builder self-test results are not published in the current index. No new QA was launched as part of this removal. Existing QA services and Git history have not been deleted or rewritten.

The inventory retains 21 planned instances, six deployed apps and three QA project references. Original build prompts and the assistant-authored 50-case CRM journey list are retained. Docs and Issues shared journey lists are not yet defined.

Future accepted QA results must come from the shared specification journey list and identify the evaluated deployment/version. Count distinct completed cases, not retries. Unknown results must never be represented as zero. Do not feed evaluator-found product defects back into the baseline build; record login-enablement changes separately.

## Hosting

The `.openai/hosting.json` manifest identifies the hosted Site. The website is static and does not call private QA APIs or initiate tests. QA project links can require separate authentication. Filters are shareable in the URL hash; the current filtered table can be exported as CSV.

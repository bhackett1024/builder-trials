# Shared journey revisions

`crm-journeys-v2.json` is the 50-case CRM rewrite saved through the owner editor to the live database as specification revision 2 on 2026-12-20. Each case contains setup, user actions, observable checks, and its original CRM/shared requirement reference. IDs are retained. The builder prompt content is unchanged.

The live database is authoritative. This file is a reviewable content snapshot, not a second runtime data source; changing it alone does not change the site. Original initialization data remains in `seed/`.

These scenarios were derived from `seed/crm-prompt.txt`, not findings from previous trial evaluations. They have not been run as part of this edit.

`crm-journeys-v3.json` supersedes v2 in the live database as revision 3. Each of the 50 cases now tests one focused behavior, using concise actions and expected results. The shorter cases narrow coverage rather than claiming the former combined checks were executed.

`crm-journeys-v4.json` is live revision 4. It prioritizes basic CRM creation, editing, everyday workflows and persisted agent actions. Each case retains one focused objective. No QA was run for this content update.

`crm-journeys-v5.json` is live revision 5. Removed specification-reference suffixes and clarified standalone calculations, simulated send behavior and campaign fixtures. QA receives the cases independently from the build specification.

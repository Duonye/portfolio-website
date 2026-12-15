# Live project integration

Reviewed 15 December 2026; live pages inspected 14 December 2026. Daniel explicitly confirmed both applications are live.

## Billing Feed Reconciler

Public main reviewed: 4d111c44480aed9cfac0ce98afc9077f7ec21404. Release/configuration evidence identifies commit 2977a64d750ff26ee76c8842b3374b452dde8a66 and CI https://github.com/Duonye/billing-feed-reconciler/actions/runs/49371179815 . Latest inspected main CI https://github.com/Duonye/billing-feed-reconciler/actions/runs/49374648331 is successful.

Repository verification records 34 tests, including actual SQL Server integration, live HTTPS recovery and six concurrent retries preserving four payments/CAD 255.00; audit growth is expected. Restart evidence and a separate-database SQL CHECKSUM/DBCC CHECKDB restore drill are recorded. These are sourced deployment records, not newly executed tests in this portfolio update.

The public HTTPS interface was independently observed. It requires a private key and shows a 401 without one; no authenticated browser import/review/rerun was performed. The preview captures this access-controlled interface. Do not publish the access key or imply the API is open.

Limits: synthetic data, single VPS, shared key, synchronous bounded imports, serialized ledger writes, no FX/refunds/partial-payment matching, unverified sustained capacity and full host recovery. Scheduled offsite backup automation remains pending in the reviewed record.

## Draw Off

Public main reviewed: f226bab1026aa5d33da64672d49ff34612a38e36. CI https://github.com/Duonye/draw-off/actions/runs/49374866992 is successful. The public landing page at https://drawoff.duckdns.org/ showed Server Connected on 14 December.

The join handler registers socket membership before creating the public snapshot and acknowledging. CI covers build, frontend lint, workspace tests, compiled-runtime smoke and deployment preflight. Manual device/gameplay, history authorization and operational checks remain dated reports with their existing scope. Active rooms do not survive server restart. No load capacity or dedicated old-fail/new-pass two-client clip is asserted.

## Portfolio release checklist

- Review this integration and reconcile any later source/evidence changes.
- Confirm home, work, three case-study routes, About, Contact and not-found behavior at desktop and mobile sizes.
- Check screenshot loading, responsive layout, keyboard access, external links and the billing access-key note.
- Keep portrait hidden and retired resume absent; preserve correct program dates.
- Choose hosting, SPA fallback, domain and HTTPS. Do not provision paid resources without the required cost decision.
- Deploy only the reviewed build; verify public routes, assets and demo links afterward.

The earlier wait for Daniel's confirmation that both projects are public is satisfied. Hosting and portfolio publication are the next step, not completed by this change. Code Innovators is unchanged.

## Portfolio validation on 15 December 2026

TypeScript application compilation, Vite production build and full client ESLint passed. Server-side rendering checked seven actual routes, lead catalogue content, correct education dates, the absent portrait, image assets, preview-before-link ordering, the billing access note and absence of stale planned/private copy. These are static/render checks, not browser interaction or responsive-layout acceptance. The local browser could not connect to the preview server; desktop/mobile interactive checks remain on the release checklist.

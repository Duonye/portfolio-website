# Portfolio editorial scope and evidence

Reviewed 10 December 2026. The portfolio itself is individually built, class Personal.

## Direction

Light editorial case studies: warm off-white, charcoal text, muted green, serif headlines, clear narrative and source links. Use problem, contribution, verification and limits as the case-study sequence. Diagrams illustrate implementation; they are not screenshots of runtime behavior.

This follows the project specification guidance in Drive in Skill Building > Execution, including AGENTS.md and How_to_Construct_Project_Specifications: connect intent and user needs to implementation and verification, avoid invented measurements, and distinguish source inspection, automated tests and manually reported observations.

## Evidence boundaries

Draw Off is class Collective; that label alone does not establish a team. Source inspection confirms registerSocketMembership precedes getPublicRoom, acknowledgement and room:updated. Reviewed commit: 3672cbbef2ea5eea848f82dda12d1b5e5dc95643. Successful CI run: 48435901523. Build, lint, workspace tests, compiled smoke and deployment preflight were checked. Hosted observations remain manually reported. Active rooms are in memory and do not survive restart. The dedicated old-ordering-fails / new-ordering-passes two-client demonstration and clip remain planned. Do not claim general production readiness based on CI alone.

ITAssetManager is a nine-person team coursework project. Public evidence:

- Warranty report query: https://github.com/Salal226/Code-Innovators-/commit/b8540065755a0d9c174da11a562e54add846f91b
- Authored merged PR: https://github.com/Salal226/Code-Innovators-/pull/1
- SQL backup service: https://github.com/Salal226/Code-Innovators-/commit/f11d8c5f08d80244b9e8ebc92ad5bea7465b7895

These establish implementation and attribution, not new runtime tests, production impact or ownership of the whole application.

Billing Feed Reconciler now has a public implementation at https://github.com/Duonye/billing-feed-reconciler. Its documentation records SQL Server integration and container HTTP recovery/rerun evidence. It is an Industry use case with an individual portfolio-development origin. Hosted deployment remains unverified; the portfolio teaser and case study must be reconciled before release, after Daniel's confirmation.

## Verification and release state

TypeScript project compilation, Vite production build and full client ESLint passed. Browser access to the local preview failed in this environment; desktop/mobile visual and interactive checks remain outstanding. No replacement deployment has been made. Check navigation, narrow-screen overflow, keyboard focus, case-study links and the project thumbnail and Try the game link before release.

The previous source and resume were backed up outside the repository before the overhaul. Unrelated local files were preserved. The removed PDF must not be restored without a fresh provenance review.


## Public game address

On 10 December 2026 Daniel supplied https://drawoff.duckdns.org/ for the Try the game action. The URL is configured; independent availability and hosted gameplay verification are separate from this content update.

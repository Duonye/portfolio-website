# Portfolio Website

A personal React portfolio with home, about, projects, and contact pages and reusable profile/project widgets.

Personal project; no verified coursework Materials mapping.

## Technology and repository scope

React 19 / TypeScript / Vite (rolldown-vite alias) / Tailwind CSS.

The repository contains the application source.

## Setup

Install dependencies and run the client from the repository root:

```powershell
npm --prefix client ci
npm --prefix client run dev
```

Use the URL printed by Vite.

```powershell
npm --prefix client run build
npm --prefix client run lint
```

The build script runs TypeScript project builds before Vite. Project entries live in `client/src/data/projects.ts`; profile and project widgets live under `client/src/components/widgets/`.

## Verification

No test script was found. Build and lint are the existing checks. Manually verify navigation, project filters, contact links, responsive layout, and public asset links.

## Project materials and status

See [the materials reconciliation](docs/materials.md) for requirement/source mappings, provenance, and known discrepancies. This is a coursework/personal-project archive under review; no passing build, complete rubric compliance, live deployment, or performance result is asserted by this documentation update.

## Contributing and attribution

See [CONTRIBUTING.md](CONTRIBUTING.md). Preserve existing author, course-support, framework, and third-party notices. No repository-wide LICENSE file was found during this review; dependency metadata alone does not establish licensing terms for all repository content.

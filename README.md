# Daniel Allison's portfolio

Individually built personal project. Project class: **Personal**. This website is not coursework.

A React, TypeScript and Vite portfolio with light editorial case studies focused on backend behavior and traceable contributions.

## Run locally

From `client`, run `npm ci`, then `npm run dev`. Use `npm run build` for the production bundle and `npm run lint` for static checks. Deployable assets are written to `client/dist`. A static host must route unknown application paths to `index.html` for client-side routes.

## Content

- Draw Off: connection-state ordering, recovery boundaries and reviewed private CI evidence.
- ITAssetManager: attributed contributions to the nine-person coursework team, with public source links.
- Billing Feed Reconciler: a planned project using synthetic data, explicitly separate from completed work.

The Try the game action links to https://drawoff.duckdns.org/, supplied by the owner on 10 December 2026. Update `drawOffDemoUrl` in `client/src/data/projects.ts` if the address changes. Supplying a URL does not establish production reliability.

The stale resume PDF and previous project widgets were retired. Add a new resume only after checking its claims and provenance. Older catalogue records in `docs/public-projects.md` are historical review context, not the current selected-work list.

The Vercel project was removed on 10 December 2026; the connected project listing returned no matching project after deletion. This rebuild has not been published to replacement hosting.

See [editorial scope and evidence](docs/portfolio-overhaul.md) before changing claims.


## Portrait and project previews

The About-page standing portrait is reserved but hidden while `portrait.src` in `client/src/data/profile.ts` is null. Supply a real image under `client/public`, set its path (for example `/daniel-standing.webp`) and update the alt text to describe that photograph. The 2:3 portrait appears beside the introduction on desktop and below it on mobile; no blank frame is rendered before a photo is supplied.

Each case study can define `demo.href`, `demo.label` and an optional `demo.preview` with `src`, `alt` and `caption`. The thumbnail appears immediately before the try link. Draw Off uses an actual landing-page capture from 10 December 2026. A thumbnail is illustrative of that captured page, not an uptime indicator. Refresh it when the interface changes. Projects without a demo omit the entire demo block.

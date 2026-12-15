# Daniel Allison's portfolio

A Personal-use-case website for professional self-presentation, individually built with React, TypeScript and Vite. It is not coursework.

## Local development

From client: npm ci, npm run dev. Production checks: npm run build and npm run lint. Static assets are generated in client/dist. Configure an SPA fallback to index.html on the selected host.

## Selected work

1. Billing Feed Reconciler: Industry use case, independent implementation, synthetic billing/payment reconciliation using ASP.NET Core and SQL Server. Live access-controlled demo: https://vps-61a02ffb.vps.ovh.ca/ .
2. Draw Off: Collective multiplayer use case, TypeScript/Node.js/Socket.IO and PostgreSQL. Live game: https://drawoff.duckdns.org/ .
3. ITAssetManager: Industry use case, attributed contributions to nine-person team coursework. The shared upstream is not maintained by this portfolio.

Project links, bounded claims, evidence and preview metadata live in client/src/data/projects.ts. Screenshots show captured interfaces, not uptime or complete browser acceptance. Billing demo access requires a private key; never put that key into this repository or the portfolio. Contact is the access-request route.

## Photo and resume

The portrait remains hidden while portrait.src in client/src/data/profile.ts is null. Photography is deferred. The retired resume PDF must not be restored without checking its claims and provenance.

Education: Fanshawe College, Computer Programming & Analysis, September 2022–December 2025.

## Release state

On 14 December 2026 Daniel confirmed Draw Off and Billing Feed Reconciler are live and authorized their portfolio and LinkedIn integration. That satisfies the earlier waiting condition for project availability; it does not deploy this website. Portfolio hosting/publication is the next step after reviewing this integration and completing release checks. No hosting was provisioned and no portfolio deployment was performed by this update. Vercel remains removed.

See docs/live-project-integration.md for the reviewed source/evidence boundaries and release checklist.

export interface CaseStudy {
  slug: string
  number: string
  name: string
  kind: string
  title: string
  summary: string
  stack: string[]
  focus: string
  source: string
  problemTitle: string
  contributionTitle: string
  steps: string[]
  flowLabel: string
  problem: string
  contribution: string
  verification: string
  boundary: string
  demo?: { href: string; label: string; note?: string; preview?: { src: string; alt: string; caption: string } }
  evidence: { label: string; detail: string; href?: string }[]
}
export const caseStudies: CaseStudy[] = [
  {
    "slug": "billing-feed-reconciler",
    "number": "01",
    "name": "Billing Feed Reconciler",
    "kind": "Industry use case / Individual project",
    "title": "Retry the import. Keep the ledger unchanged.",
    "summary": "A deployed .NET reconciliation demo that explains disagreements between synthetic billing exports and a mock payment feed.",
    "stack": [
      "C#",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "Docker"
    ],
    "focus": "Data reconciliation & safe retries",
    "source": "Public individual project",
    "problemTitle": "Two sources disagree about payments.",
    "contributionTitle": "Make discrepancies visible. Make retries safe.",
    "steps": [
      "Validate CSV",
      "Fetch payment feed",
      "Reconcile in SQL",
      "Review findings"
    ],
    "flowLabel": "Validate the billing export, fetch payment pages, reconcile transactionally, then review results.",
    "problem": "A billing export and a payment feed may disagree about amounts, missing payments or duplicates. Retrying a failed import must not duplicate financial records or obscure what happened.",
    "contribution": "I built CSV validation, a paginated mock API client, explicit reconciliation rules and persistent batch/attempt history. Transaction-owned SQL application locks serialize ledger writers, while immutable payment identities enforce uniqueness. The demo uses synthetic data only; it does not process real payments.",
    "verification": "The 14 December release record reports 34 passing tests, including actual SQL Server integration. Recorded live HTTPS recovery, six concurrent retries and an app restart preserved four payments totaling CAD 255.00 while audit history increased. A backup restored into a separate database passed DBCC CHECKDB. The public interface loads; import/review browser interaction has not been independently exercised in this review.",
    "boundary": "The live demo requires a private access key; request access through Contact. It uses synchronous bounded imports, serialized ledger writes, a shared key and one VPS. Partial-payment matching, FX and refunds are outside the MVP. Sustained capacity, scheduled offsite backups and full host recovery remain unverified.",
    "demo": {
      "href": "https://vps-61a02ffb.vps.ovh.ca/",
      "label": "Try the demo",
      "note": "Access key required. Contact me for demo access.",
      "preview": {
        "src": "/billing-feed-dashboard.png",
        "alt": "Billing Feed Reconciler interface showing the access-key and CSV import fields beside the payment ledger and batch history",
        "caption": "Dashboard redesign / local preview with synthetic data"
      }
    },
    "evidence": [
      {
        "label": "Public implementation",
        "detail": "Inspect the import rules, SQL persistence and implementation decisions.",
        "href": "https://github.com/Duonye/billing-feed-reconciler"
      },
      {
        "label": "Release CI",
        "detail": "Release verification run 49371179815, including actual SQL Server integration and container checks.",
        "href": "https://github.com/Duonye/billing-feed-reconciler/actions/runs/49371179815"
      },
      {
        "label": "Deployed recovery evidence",
        "detail": "Dated live-demo, concurrent-retry, restart and separate-database restore results; each has a recorded scope.",
        "href": "https://github.com/Duonye/billing-feed-reconciler/blob/main/docs/verification.md"
      }
    ]
  },
  {
    "slug": "draw-off",
    "number": "02",
    "name": "Draw Off!",
    "kind": "Collective use case",
    "title": "When the server is up, but the state is wrong.",
    "summary": "A live multiplayer drawing game, with a closer look at connection state, recovery and verification.",
    "stack": [
      "TypeScript",
      "Node.js",
      "Socket.IO",
      "PostgreSQL",
      "Prisma"
    ],
    "focus": "Real-time state & reliability",
    "source": "Public repository",
    "problemTitle": "A connection is not the whole state.",
    "contributionTitle": "Register first. Snapshot second.",
    "steps": [
      "Join request",
      "Register socket",
      "Build snapshot",
      "Acknowledge & emit"
    ],
    "flowLabel": "Join request, register socket membership, build the room snapshot, then acknowledge and broadcast.",
    "problem": "A newly joined guest could briefly appear as reconnecting. The connection existed, but the room snapshot was built before socket membership was registered.",
    "contribution": "I put socket registration ahead of the public room snapshot and acknowledgement. The project also handles reconnect identity, completed-game history and a disk spool for pending archive writes. Collective describes the shared multiplayer use case; it does not establish a development team.",
    "verification": "The join handler was inspected directly. The reviewed main commit has successful GitHub CI covering build, frontend lint, workspace tests, compiled-runtime smoke and deployment preflight. The public landing page showed Server Connected on 14 December. Repository records separately identify manually reported PC/phone gameplay, history authorization, restart persistence and backup/recovery checks.",
    "boundary": "CI and a connected landing page do not establish exhaustive hosted gameplay or production capacity. Active games remain in memory and do not survive a server restart. Completed-game recovery is a separate feature. Full VPS recovery and broader acceptance remain open; the dedicated old-ordering-fails / fixed-ordering-passes two-client demonstration and clip are not claimed.",
    "demo": {
      "href": "https://drawoff.duckdns.org/",
      "label": "Try the game",
      "preview": {
        "src": "/draw-off-room.png",
        "alt": "Draw Off landing page with Create Room and Join Room controls",
        "caption": "Light theme / local room entry preview"
      }
    },
    "evidence": [
      {
        "label": "Public source",
        "detail": "Inspect the real-time app and documented product rules.",
        "href": "https://github.com/Duonye/draw-off"
      },
      {
        "label": "Reviewed main CI",
        "detail": "Successful run 49374866992 for commit f226bab. These checks do not replace hosted browser or load testing.",
        "href": "https://github.com/Duonye/draw-off/actions/runs/49374866992"
      },
      {
        "label": "Verification record",
        "detail": "Dated source, CI, database, manual device and operational evidence with explicit limits.",
        "href": "https://github.com/Duonye/draw-off/blob/main/docs/verification.md"
      }
    ]
  },
  {
    "slug": "itassetmanager",
    "number": "03",
    "name": "ITAssetManager",
    "kind": "Industry use case / Team coursework contribution",
    "title": "Replace an empty report with useful data.",
    "summary": "Specific, traceable contributions to a nine-person ASP.NET Core asset-management project.",
    "stack": [
      "C#",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "Razor"
    ],
    "focus": ".NET reporting & contribution",
    "source": "Shared public upstream",
    "problemTitle": "The report had no real query.",
    "contributionTitle": "Query the assets that matter.",
    "steps": [
      "Assets",
      "Filter expiry",
      "Sort results",
      "Return report"
    ],
    "flowLabel": "Database assets, filter by warranty date, sort by expiry, then return report.",
    "problem": "The expiring-warranty report returned an empty placeholder list instead of retrieving assets from the database.",
    "contribution": "I injected the EF Core context and added an asynchronous query for warranties expiring in the next 30 days, ordered by expiry. My history also includes authentication and SQL-backup work.",
    "verification": "The public commit diff shows the report changing from a placeholder list to a filtered, ordered database query. A merged pull request and authored commits establish contribution history.",
    "boundary": "This is a team coursework project. I do not claim the entire application, measured production impact or a verified cloud deployment. The source diff establishes implementation, not a new runtime test.",
    "evidence": [
      {
        "label": "Report change",
        "detail": "Read the exact EF Core query and controller change.",
        "href": "https://github.com/Salal226/Code-Innovators-/commit/b8540065755a0d9c174da11a562e54add846f91b"
      },
      {
        "label": "Merged contribution",
        "detail": "Pull request #1, authored by Duonye and merged into the shared project.",
        "href": "https://github.com/Salal226/Code-Innovators-/pull/1"
      },
      {
        "label": "Backup service",
        "detail": "SQL Server backup-service implementation in the contribution history.",
        "href": "https://github.com/Salal226/Code-Innovators-/commit/f11d8c5f08d80244b9e8ebc92ad5bea7465b7895"
      }
    ]
  }
]

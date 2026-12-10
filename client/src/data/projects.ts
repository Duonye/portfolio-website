export interface CaseStudy {
  demo?: { href: string; label: string; preview?: { src: string; alt: string; caption: string } }
  slug: string
  number: string
  name: string
  kind: string
  title: string
  summary: string
  stack: string[]
  problem: string
  contribution: string
  verification: string
  boundary: string
  evidence: { label: string; detail: string; href?: string }[]
}

export const drawOffDemoUrl: string = 'https://drawoff.duckdns.org/'

export const caseStudies: CaseStudy[] = [
  {
    demo: { href: drawOffDemoUrl, label: 'Try the game', preview: { src: '/draw-off-preview.jpg', alt: 'Draw Off landing page with Create Room and Join Room controls', caption: 'Draw Off landing page / captured 10 December 2026' } },
    slug: 'draw-off', number: '01', name: 'Draw Off!', kind: 'Collective project',
    title: 'When the server is up, but the state is wrong.',
    summary: 'A real-time drawing game became a practical exercise in connection state, recovery and verification.',
    stack: ['TypeScript', 'Node.js', 'Socket.IO', 'PostgreSQL', 'Prisma'],
    problem: 'A newly joined guest could briefly appear as reconnecting. The connection existed, but the room snapshot was built before the socket membership was registered.',
    contribution: 'I put socket registration ahead of the public room snapshot and acknowledgement. The same project handles reconnect identity, completed-game history and a disk spool for pending archive writes.',
    verification: 'The join handler was inspected directly. GitHub-hosted checks passed for the reviewed source commit, covering build, lint, workspace tests, compiled-runtime smoke and deployment preflight. Selected hosted gameplay, authorization and history/restart checks are recorded as user-reported evidence.',
    boundary: 'A passing pipeline is not a complete production audit. Active games remain in memory and do not survive a process restart. A dedicated old-ordering-fails / fixed-ordering-passes two-client demonstration and clip are still planned.',
    evidence: [
      { label: 'Implementation', detail: 'Socket membership is registered before getPublicRoom, acknowledgement and room:updated.' },
      { label: 'Hosted CI', detail: 'Successful run 48435901523, reviewed 10 December 2026. Source commit 3672cbb. Repository and run are private.' },
      { label: 'Recovery checks', detail: 'Repository records distinguish simulated tests, local database checks and user-reported hosted observations.' }
    ]
  },
  {
    slug: 'itassetmanager', number: '02', name: 'ITAssetManager', kind: 'Coursework · team contribution',
    title: 'Replace an empty report with useful data.',
    summary: 'Specific, traceable contributions to a nine-person ASP.NET Core asset-management project.',
    stack: ['C#', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Razor'],
    problem: 'The expiring-warranty report returned an empty placeholder list instead of retrieving assets from the database.',
    contribution: 'I injected the EF Core context and added an asynchronous query for warranties expiring in the next 30 days, ordered by expiry. My history also includes authentication and SQL-backup work.',
    verification: 'The public commit diff shows the report changing from a placeholder list to a filtered, ordered database query. A merged pull request and authored commits establish contribution history.',
    boundary: 'This is a team coursework project. I do not claim the entire application, measured production impact or a verified cloud deployment. The source diff establishes implementation, not a new runtime test.',
    evidence: [
      { label: 'Report change', detail: 'Read the exact EF Core query and controller change.', href: 'https://github.com/Salal226/Code-Innovators-/commit/b8540065755a0d9c174da11a562e54add846f91b' },
      { label: 'Merged contribution', detail: 'Pull request #1, authored by Duonye and merged into the shared project.', href: 'https://github.com/Salal226/Code-Innovators-/pull/1' },
      { label: 'Backup service', detail: 'SQL Server backup-service implementation in the contribution history.', href: 'https://github.com/Salal226/Code-Innovators-/commit/f11d8c5f08d80244b9e8ebc92ad5bea7465b7895' }
    ]
  }
]


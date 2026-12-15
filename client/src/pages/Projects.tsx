import CaseCard from '../components/CaseCard'
import { caseStudies } from '../data/projects'

export default function Projects() {
  return <main className="shell page"><header className="page-header"><p className="eyebrow">Selected work / case studies</p><h1>Show the work.<br /><em>Explain the decisions.</em></h1><p className="lead">A deployed reconciliation tool, a live multiplayer game and a traceable .NET contribution. Each study separates what changed from what was verified.</p></header><div className="case-grid">{caseStudies.map(study => <CaseCard key={study.slug} study={study} />)}</div></main>
}

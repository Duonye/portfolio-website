import { Link, useParams } from 'react-router-dom'
import { caseStudies } from '../data/projects'
import ProjectDemo from '../components/ProjectDemo'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const study = caseStudies.find(s => s.slug === slug)
  if (!study) return <main className="shell page"><h1>Case study not found.</h1><Link to="/projects">Back to selected work</Link></main>
  return <main className="shell page"><Link className="back-link" to="/projects">← Selected work</Link><header className="case-header"><p className="eyebrow">{study.number} / {study.name} / {study.kind}</p><h1>{study.title}</h1><p className="lead">{study.summary}</p><ul className="tags">{study.stack.map(t => <li key={t}>{t}</li>)}</ul><ProjectDemo study={study} /></header>
    <div className="case-body"><aside className="case-sidebar"><p className="eyebrow">At a glance</p><dl><dt>Focus</dt><dd>{study.focus}</dd><dt>Source</dt><dd>{study.source}</dd><dt>Evidence reviewed</dt><dd>14 December 2026</dd></dl><a href="#evidence" className="text-link">Jump to evidence ↓</a></aside><div className="case-narrative"><section><span className="section-number">01 / Problem</span><h2>{study.problemTitle}</h2><p>{study.problem}</p></section><section><span className="section-number">02 / My contribution</span><h2>{study.contributionTitle}</h2><p>{study.contribution}</p><div className="sequence-diagram" role="img" aria-label={study.flowLabel}>{study.steps.map((s,i) => <div key={s}><span>0{i+1}</span>{s}</div>)}</div></section><section id="evidence"><span className="section-number">03 / Evidence</span><h2>What supports the story.</h2><p>{study.verification}</p><div className="evidence-list">{study.evidence.map(e => <article key={e.label}><h3>{e.label}</h3><p>{e.detail}</p>{e.href && <a className="text-link" href={e.href} target="_blank" rel="noreferrer">View source evidence ↗</a>}</article>)}</div></section><section className="boundaries"><span className="section-number">04 / Limits & next check</span><h2>What this does—and doesn’t—establish.</h2><p>{study.boundary}</p></section><Link className="text-link" to="/contact">Discuss this work ↗</Link></div></div>
  </main>
}

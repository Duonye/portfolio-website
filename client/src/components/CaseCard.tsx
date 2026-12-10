import { Link } from 'react-router-dom'
import type { CaseStudy } from '../data/projects'

export default function CaseCard({ study }: { study: CaseStudy }) {
  return <article className={'case-card case-' + study.slug}>
    <div className="card-visual" aria-hidden="true">{study.slug === 'draw-off' ? <div className="join-visual"><span className="visual-label">ROOM / JOIN STATE</span><div className="state-row"><span className="state-dot before" />Guest joined<span className="state-value before-text">reconnecting</span></div><div className="sequence-rule">register socket <span>→</span> build snapshot</div><div className="state-row"><span className="state-dot after" />Guest joined<span className="state-value after-text">connected</span></div><span className="visual-caption">A small ordering change. A visible difference.</span></div> : <div className="query-visual"><span className="visual-label">WARRANTY / EXPIRY REPORT</span><div className="query-placeholder">return new List&lt;Asset&gt;();</div><div className="query-arrow">↓</div><div className="query-code">Assets<br /><span>.Where</span>(expiresWithin30Days)<br /><span>.OrderBy</span>(warrantyExpiry)<br /><span>.ToListAsync</span>()</div><span className="visual-caption">Illustration of the documented query change.</span></div>}</div>
    <div className="card-content"><div className="card-meta"><span>{study.number} / {study.name}</span><span>{study.kind}</span></div><h3><Link to={'/work/' + study.slug}>{study.title}</Link></h3><p>{study.summary}</p><ul className="tags" aria-label="Technologies">{study.stack.slice(0,4).map(t => <li key={t}>{t}</li>)}</ul><Link className="text-link" to={'/work/' + study.slug}>Read the case study <span aria-hidden="true">↗</span></Link></div>
  </article>
}

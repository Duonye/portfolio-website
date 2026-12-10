import { Link } from 'react-router-dom'
import CaseCard from '../components/CaseCard'
import NextBuild from '../components/NextBuild'
import { caseStudies } from '../data/projects'

export default function Home() {
  return <main className="shell">
    <section className="hero"><div className="hero-main"><p className="eyebrow"><span className="small-dot" /> Backend developer / London, Ontario</p><h1>Good software<br />gets the <em>details right.</em></h1><p className="hero-intro">I’m Daniel Allison. I work on the places where data, application state and user expectations need to agree.</p><div className="hero-actions"><a className="button" href="#selected-work">Explore selected work <span aria-hidden="true">↓</span></a><Link className="text-link" to="/contact">Let’s talk ↗</Link></div></div><aside className="hero-aside"><span className="folio-label">Engineering notes / 01</span><div className="hero-note"><span className="note-index">The approach</span><p>Find the failure.<br />Explain the cause.<br /><em>Show the evidence.</em></p></div><p className="aside-caption">C# & .NET · TypeScript & Node.js<br />Data, APIs and real-time state.</p></aside></section>
    <section id="selected-work" className="work-section"><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Two problems.<br />A closer look.</h2></div><p>Implementation, contribution and verification—<br className="desktop-break" />with clear boundaries around each claim.</p></div><div className="case-grid">{caseStudies.map(study => <CaseCard key={study.slug} study={study} />)}</div></section>
    <NextBuild />
    <section className="approach-section"><p className="eyebrow">How I work</p><div className="approach-grid"><h2>Start with the problem.<br /><em>Follow through to proof.</em></h2><div><p>I connect user needs to concrete behavior, inspect the implementation, and check the result. A useful case study should make that chain easy to follow.</p><Link className="text-link" to="/about">More about my approach ↗</Link></div></div></section>
    <section className="contact-strip"><p>Working on an integration or a tricky application issue?</p><Link to="/contact">Let’s compare notes. <span aria-hidden="true">↗</span></Link></section>
  </main>
}
